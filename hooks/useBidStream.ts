'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { Bid, BidFeedState } from '@/lib/types';
import { AUCTION_ITEMS, USER_ID, USER_NAMES } from '@/lib/constants';

export function useBidStream(throttleMs: number = 500) {
  const [state, setState] = useState<BidFeedState>({
    bids: [],
    highestBidsByItem: {},
    lastUpdate: 0,
  });

  // Store accumulated bids without triggering re-render
  const accumulatedBidsRef = useRef<Bid[]>([]);
  const highestBidsRef = useRef<Record<string, number>>({});
  const updateIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const generateIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const channelRef = useRef<BroadcastChannel | null>(null);

  // Initialize BroadcastChannel for multi-tab sync
  useEffect(() => {
    try {
      channelRef.current = new BroadcastChannel('auction_sync');
      
      channelRef.current.onmessage = (event) => {
        const newBid: Bid = event.data;
        accumulatedBidsRef.current.unshift(newBid);
        
        // Update highest bid for item if necessary
        if (
          !highestBidsRef.current[newBid.itemId] ||
          newBid.amount > highestBidsRef.current[newBid.itemId]
        ) {
          highestBidsRef.current[newBid.itemId] = newBid.amount;
        }
      };

      return () => {
        if (channelRef.current) {
          channelRef.current.close();
        }
      };
    } catch (error) {
      console.warn('BroadcastChannel not supported');
    }
  }, []);

  // Generate mock bids at high frequency
  useEffect(() => {
    generateIntervalRef.current = setInterval(() => {
      const randomItem = AUCTION_ITEMS[Math.floor(Math.random() * AUCTION_ITEMS.length)];
      const randomUser = USER_NAMES[Math.floor(Math.random() * USER_NAMES.length)];
      const currentHighest = highestBidsRef.current[randomItem.id] || randomItem.currentHighestBid;
      
      const newBid: Bid = {
        id: 'bid-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9),
        itemId: randomItem.id,
        amount: currentHighest + Math.floor(Math.random() * 100) + 10,
        timestamp: Date.now(),
        userId: randomUser === 'You' ? USER_ID : 'user-' + Math.random().toString(36).substr(2, 9),
        userName: randomUser,
      };

      accumulatedBidsRef.current.unshift(newBid);

      // Update highest bid
      if (
        !highestBidsRef.current[randomItem.id] ||
        newBid.amount > highestBidsRef.current[randomItem.id]
      ) {
        highestBidsRef.current[randomItem.id] = newBid.amount;
      }

      // Keep only last 500 bids in memory
      if (accumulatedBidsRef.current.length > 500) {
        accumulatedBidsRef.current = accumulatedBidsRef.current.slice(0, 500);
      }
    }, 50 + Math.random() * 50); // 50-100ms interval

    return () => {
      if (generateIntervalRef.current) {
        clearInterval(generateIntervalRef.current);
      }
    };
  }, []);

  // Update state at throttled interval
  useEffect(() => {
    updateIntervalRef.current = setInterval(() => {
      setState({
        bids: accumulatedBidsRef.current.slice(0, 100), // Show only last 100 bids in UI
        highestBidsByItem: { ...highestBidsRef.current },
        lastUpdate: Date.now(),
      });
    }, throttleMs);

    return () => {
      if (updateIntervalRef.current) {
        clearInterval(updateIntervalRef.current);
      }
    };
  }, [throttleMs]);

  const addBid = useCallback((bid: Bid) => {
    // Add to accumulated bids
    accumulatedBidsRef.current.unshift(bid);

    // Update highest bid
    if (
      !highestBidsRef.current[bid.itemId] ||
      bid.amount > highestBidsRef.current[bid.itemId]
    ) {
      highestBidsRef.current[bid.itemId] = bid.amount;
    }

    // Broadcast to other tabs
    if (channelRef.current) {
      channelRef.current.postMessage(bid);
    }

    // Immediately update state
    setState({
      bids: accumulatedBidsRef.current.slice(0, 100),
      highestBidsByItem: { ...highestBidsRef.current },
      lastUpdate: Date.now(),
    });
  }, []);

  const removeBid = useCallback((bidId: string) => {
    accumulatedBidsRef.current = accumulatedBidsRef.current.filter((b) => b.id !== bidId);
    setState({
      bids: accumulatedBidsRef.current.slice(0, 100),
      highestBidsByItem: { ...highestBidsRef.current },
      lastUpdate: Date.now(),
    });
  }, []);

  return { state, addBid, removeBid };
}
