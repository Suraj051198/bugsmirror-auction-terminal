'use server';

import { Bid } from '@/lib/types';

export async function submitBid(bid: Omit<Bid, 'id'>): Promise<Bid> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Simulate 20% failure rate
  if (Math.random() < 0.2) {
    throw new Error('Server temporarily unavailable. Please try again.');
  }

  // Return the bid with ID
  return {
    ...bid,
    id: 'bid-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9),
  };
}
