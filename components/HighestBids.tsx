'use client';

import { AUCTION_ITEMS } from '@/lib/constants';

interface HighestBidsProps {
  highestBidsByItem: Record<string, number>;
}

export function HighestBids({ highestBidsByItem }: HighestBidsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
      {AUCTION_ITEMS.map((item) => {
        const highestBid = highestBidsByItem[item.id] || item.currentHighestBid;
        return (
          <div
            key={item.id}
            className="border border-terminal-border rounded-lg p-3 bg-terminal-bg/50 hover:bg-terminal-border/20 transition-colors"
          >
            <h3 className="text-xs font-semibold uppercase text-terminal-text mb-1 truncate">
              {item.name}
            </h3>
            <p className="text-xs text-terminal-text/70 mb-2 line-clamp-2">
              {item.description}
            </p>
            <div className="text-lg font-bold text-terminal-success">
              ${highestBid.toLocaleString()}
            </div>
          </div>
        );
      })}
    </div>
  );
}
