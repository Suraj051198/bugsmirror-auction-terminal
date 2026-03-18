import { AuctionItem } from './types';

export const AUCTION_ITEMS: AuctionItem[] = [
  {
    id: 'item-1',
    name: 'Vintage Watch',
    description: 'Rare vintage mechanical watch from 1960s',
    currentHighestBid: 1500,
  },
  {
    id: 'item-2',
    name: 'Antique Painting',
    description: 'Oil painting by unknown European artist',
    currentHighestBid: 3200,
  },
  {
    id: 'item-3',
    name: 'Collectible Baseball Card',
    description: 'Signed baseball card from legendary player',
    currentHighestBid: 850,
  },
  {
    id: 'item-4',
    name: 'Limited Edition Sculpture',
    description: 'Modern sculpture by contemporary artist',
    currentHighestBid: 2100,
  },
  {
    id: 'item-5',
    name: 'Rare Book Collection',
    description: 'First edition books from classic literature',
    currentHighestBid: 1200,
  },
];

export const USER_ID = 'user-' + Math.random().toString(36).substr(2, 9);
export const USER_NAMES = [
  'Alice', 'Bob', 'Charlie', 'David', 'Emma', 'Frank',
  'Grace', 'Henry', 'Iris', 'Jack', 'Kelly', 'Leo',
];
