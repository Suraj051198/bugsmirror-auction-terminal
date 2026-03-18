'use client';

import { useState } from 'react';
import { Bid } from '@/lib/types';
import { AUCTION_ITEMS, USER_ID } from '@/lib/constants';
import { submitBid } from '@/actions/bids';
import { Toast } from './Toast';

interface ToastMessage {
  id: string;
  message: string;
  type: 'error' | 'success' | 'info';
}

interface BidFormProps {
  onBidSubmitted: (bid: Bid) => void;
}

export function BidForm({ onBidSubmitted }: BidFormProps) {
  const [pendingBids, setPendingBids] = useState<Bid[]>([]);

  const [selectedItemId, setSelectedItemId] = useState<string>(AUCTION_ITEMS[0].id);
  const [bidAmount, setBidAmount] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const selectedItem = AUCTION_ITEMS.find((item) => item.id === selectedItemId);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!bidAmount || isNaN(Number(bidAmount)) || Number(bidAmount) <= 0) {
      setToast({
        id: 'error-' + Date.now(),
        message: 'Please enter a valid bid amount',
        type: 'error',
      });
      return;
    }

    const amount = Number(bidAmount);

    if (selectedItem && amount <= selectedItem.currentHighestBid) {
      setToast({
        id: 'error-' + Date.now(),
        message: `Bid must be higher than current highest bid ($${selectedItem.currentHighestBid})`,
        type: 'error',
      });
      return;
    }

    const newBid: Bid = {
      id: 'bid-temp-' + Date.now(),
      itemId: selectedItemId,
      amount,
      timestamp: Date.now(),
      userId: USER_ID,
      userName: 'You',
    };

    setIsSubmitting(true);

    // Add optimistic bid
    setPendingBids((prev) => [...prev, newBid]);

    try {
      const result = await submitBid({
        itemId: selectedItemId,
        amount,
        timestamp: Date.now(),
        userId: USER_ID,
      });

      // Update the item's current highest bid
      if (selectedItem) {
        selectedItem.currentHighestBid = amount;
      }

      onBidSubmitted(result);
      setBidAmount('');
      setPendingBids([]);

      setToast({
        id: 'success-' + Date.now(),
        message: 'Bid submitted successfully!',
        type: 'success',
      });
    } catch (error) {
      setPendingBids([]);
      setToast({
        id: 'error-' + Date.now(),
        message:
          error instanceof Error ? error.message : 'Failed to submit bid. Please try again.',
        type: 'error',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Item Selection */}
        <div>
          <label className="block text-xs font-semibold uppercase text-terminal-text mb-2">
            Select Item
          </label>
          <select
            value={selectedItemId}
            onChange={(e) => setSelectedItemId(e.target.value)}
            disabled={isSubmitting}
            className="w-full px-3 py-2 bg-terminal-bg border border-terminal-border rounded text-terminal-text text-sm focus:outline-none focus:border-terminal-text disabled:opacity-50"
          >
            {AUCTION_ITEMS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name} - Current: ${item.currentHighestBid}
              </option>
            ))}
          </select>
        </div>

        {/* Bid Amount */}
        <div>
          <label className="block text-xs font-semibold uppercase text-terminal-text mb-2">
            Bid Amount
          </label>
          <input
            type="number"
            value={bidAmount}
            onChange={(e) => setBidAmount(e.target.value)}
            placeholder="Enter your bid"
            disabled={isSubmitting}
            className="w-full px-3 py-2 bg-terminal-bg border border-terminal-border rounded text-terminal-text text-sm focus:outline-none focus:border-terminal-text disabled:opacity-50"
          />
          {selectedItem && (
            <p className="text-xs text-terminal-text/70 mt-1">
              Minimum bid: ${selectedItem.currentHighestBid + 1}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full px-4 py-2 bg-terminal-success text-terminal-bg font-semibold uppercase rounded hover:bg-terminal-success/80 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isSubmitting ? 'Submitting...' : 'Place Bid'}
        </button>
      </form>

      {/* Optimistic Bids Display */}
      {pendingBids.length > 0 && (
        <div className="mt-4 p-3 bg-terminal-border/20 rounded border border-terminal-border border-dashed">
          <p className="text-xs font-semibold uppercase text-terminal-text mb-2">Pending Bids</p>
          <div className="space-y-1">
            {pendingBids.map((bid) => (
              <div key={bid.id} className="text-xs text-terminal-text/70">
                Bid of ${bid.amount} on {AUCTION_ITEMS.find((i) => i.id === bid.itemId)?.name}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
