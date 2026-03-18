'use client';

import { useBidStream } from '@/hooks/useBidStream';
import { LiveAuctionFeed } from './LiveAuctionFeed';
import { BidForm } from './BidForm';
import { HighestBids } from './HighestBids';

export function AuctionDashboard() {
  const { state, addBid } = useBidStream(500); // Update UI every 500ms

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-terminal-success uppercase tracking-widest">
          ⚡ Live Auction Terminal
        </h1>
        <p className="text-xs text-terminal-text/50 uppercase">
          Real-time High-Frequency Bidding Platform
        </p>
      </div>

      {/* Highest Bids Overview */}
      <div>
        <h2 className="text-xs font-semibold uppercase text-terminal-text mb-3">
          Current Highest Bids
        </h2>
        <HighestBids highestBidsByItem={state.highestBidsByItem} />
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Live Feed - 2 columns */}
        <div className="lg:col-span-2 space-y-3">
          <h2 className="text-xs font-semibold uppercase text-terminal-text">
            Live Bid Feed
          </h2>
          <LiveAuctionFeed
            bids={state.bids}
            highestBidsByItem={state.highestBidsByItem}
          />
          <div className="text-xs text-terminal-text/50">
            Last updated: {new Date(state.lastUpdate).toLocaleTimeString()}
          </div>
        </div>

        {/* Bid Form - 1 column */}
        <div className="space-y-3">
          <h2 className="text-xs font-semibold uppercase text-terminal-text">
            Place Your Bid
          </h2>
          <div className="border border-terminal-border rounded-lg p-4 bg-terminal-bg/50">
            <BidForm onBidSubmitted={addBid} />
          </div>
        </div>
      </div>

      {/* Stats Footer */}
      <div className="flex justify-between text-xs text-terminal-text/50 pt-4 border-t border-terminal-border">
        <div>Total Bids: {state.bids.length}</div>
        <div>Refresh Rate: 500ms</div>
        <div>Multi-Tab Sync: Enabled</div>
      </div>
    </div>
  );
}
