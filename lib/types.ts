export interface Bid {
  id: string;
  itemId: string;
  amount: number;
  timestamp: number;
  userId: string;
  userName?: string;
}

export interface AuctionItem {
  id: string;
  name: string;
  description: string;
  currentHighestBid: number;
}

export interface BidFeedState {
  bids: Bid[];
  highestBidsByItem: Record<string, number>;
  lastUpdate: number;
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'error' | 'success' | 'info';
  timestamp: number;
}
