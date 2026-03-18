'use client';

import { useEffect, useState } from 'react';
import { AUCTION_ITEMS } from '@/lib/constants';
import { Bid } from '@/lib/types';

interface BidRowProps {
  bid: Bid;
  isHighestBid: boolean;
}

function BidRow({ bid, isHighestBid }: BidRowProps) {
  const [flash, setFlash] = useState(false);
  const item = AUCTION_ITEMS.find((i) => i.id === bid.itemId);

  useEffect(() => {
    if (isHighestBid) {
      setFlash(true);
      const timer = setTimeout(() => setFlash(false), 600);
      return () => clearTimeout(timer);
    }
  }, [isHighestBid]);

  return (
    <div
      className={`flex justify-between items-center px-3 py-2 border-b border-terminal-border text-xs transition-colors duration-300 ${
        flash ? 'bg-terminal-success/20' : 'hover:bg-terminal-border/20'
      } ${isHighestBid ? 'font-bold text-terminal-success' : 'text-terminal-text'}`}
    >
      <span className="w-1/3 overflow-hidden overflow-ellipsis">{item?.name || 'Unknown'}</span>
      <span className="w-1/4">${bid.amount.toLocaleString()}</span>
      <span className="w-1/4 text-right">{bid.userName}</span>
      <span className="w-1/6 text-right text-xs opacity-70">
        {new Date(bid.timestamp).toLocaleTimeString()}
      </span>
    </div>
  );
}

interface LiveAuctionFeedProps {
  bids: Bid[];
  highestBidsByItem: Record<string, number>;
}

export function LiveAuctionFeed({ bids, highestBidsByItem }: LiveAuctionFeedProps) {
  return (
    <div className="border border-terminal-border rounded-lg overflow-hidden">
      {/* Header */}
      <div className="bg-terminal-border/50 px-3 py-2 flex justify-between items-center border-b border-terminal-border sticky top-0 z-10">
        <span className="w-1/3 text-xs font-semibold uppercase">Item</span>
        <span className="w-1/4 text-xs font-semibold uppercase">Amount</span>
        <span className="w-1/4 text-xs font-semibold uppercase text-right">Bidder</span>
        <span className="w-1/6 text-xs font-semibold uppercase text-right">Time</span>
      </div>

      {/* Bid Rows */}
      <div className="max-h-96 overflow-y-auto">
        {bids.length === 0 ? (
          <div className="px-3 py-8 text-center text-terminal-text opacity-50">
            Waiting for bids...
          </div>
        ) : (
          bids.map((bid) => (
            <BidRow
              key={bid.id}
              bid={bid}
              isHighestBid={highestBidsByItem[bid.itemId] === bid.amount}
            />
          ))
        )}
      </div>
    </div>
  );
}
