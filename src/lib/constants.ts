import { Template, Invitation, Guest, GuestbookMessage } from './types';

export const TEMPLATES: Template[] = [
  {
    id: '1',
    name: 'Rose Garden Delight',
    category: ['Floral', 'Classic'],
    style: 'Floral',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuApbktEHNnwJ0SxWbLvOtfYb_TxB89TGn5IMdYXx0ecJAZdimpNDpaxilgqCcL6zRxUoTNnINanhUYRG97-FRE5a5qrMVTAuZYXo1AM16xVvgz-BrVBwCR1vDlmf-dVxrLNqObCzr9Dx2Kv0hwIsaA5NkEM4iZyIylt_XsrMkBGpG6u28V41X6tLvg6CDJrwbLDl3J8BdFIp5gR9cTW1jGcYmDIcORsgXKzkLTi_16cqw8ymgzX6SQ9sjSZGDQwUdwc4DJz_djgF-8',
    isNew: true
  },
  {
    id: '2',
    name: 'Midnight Serif',
    category: ['Minimalist'],
    style: 'Minimalist',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC1-ulISon76AYBexYjV8pUmHMWBguxpZSVFfNv_4nKMezbhhlP0qNXcF4nw7ihlQNIWyISSr2eDkD_Qgp-VPTJP2Wvm7MNZpLik3BQePN37AUnjkIy-KAe2qKcGgLwL0khcIcYRZz9rgJDAkWs0O6Sb1bw3S2xhbRHGoJfQ_TC7ROQoeeCRhPGOqkztNqtFUKiG2bfJ-fLdKgZtzcWzo2MUeCHnOdkRuxITrdDtdnrsn5YaLoDPbBZdRO6TyKv6iYURLzs_5l5E2w',
    isPro: true
  },
  {
    id: '3',
    name: 'Rustic Charm',
    category: ['Rustic', 'Vintage'],
    style: 'Rustic',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBM3Clnui0G4clERrcD-xUBQwJ8wV9Hn3IMaD61KFaN-3q8ku5g6oarD0Yc4EeDeDoVYfO3WcXyl6ULZ7lHk-hxyRUVvcJlmhlHT0q5G3WOSc3pYw_7oIYLLNFIEvcH-lb0afBRJ1AgxUUQrpWVBMKrBhBX3E63mXK9knjLYKVW7k5cwNkxr0nQ-iRyVAfRkvZ_doajEeQ0RkyLcZdYWPQ87dnmAGkL3z4VIUcE7h0-VvSX3S03-1IlmEMtjz9Lq9fFExiXWO3Y8eM'
  },
  {
    id: '4',
    name: 'Golden Hour',
    category: ['Modern', 'Luxury'],
    style: 'Luxury',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDb1daDaif5oG9DbiFiAY0qmxPEkf_UeNDBDraJtV9HGFR3NffSmXKfwU4-GvYQkdZcPHaMz_zKDPL96ysaTcAqCPQrtaTPnf0iYz8l_C1EGhO4kH7p--FRVwv5lY7PSZvoRbwWql6anEHQWkWvyb_lNTppzM3sLomW91YPFtOP1N1gRmqrYCEOuHxwHiYgfHl4Tr7uQqmOBCwO5QPWPcwEj9ON7jyw8z16rx1fcmKFMGgMHIUsDid63fxDjEWKUxQC7zJf3pDDIhI'
  }
];

export const MOCK_INVITATIONS: Invitation[] = [
  {
    id: '1',
    title: "Sarah & Michael's Wedding",
    date: 'June 15, 2024',
    views: 1240,
    rsvps: 85,
    status: 'published'
  }
];

export const MOCK_GUESTS: Guest[] = [
  { name: 'Olivia Rhye', email: 'olivia@example.com', status: 'Attending', party: '2 Adults', meal: 'Vegetarian', date: 'Oct 24, 2023' },
  { name: 'Phoenix Lane', email: 'phoenix@example.com', status: 'Attending', party: '1 Adult', meal: 'Standard', date: 'Oct 22, 2023' },
  { name: 'Lana Baker', email: 'lana.b@example.com', status: 'Pending', party: '-', meal: '-', date: 'Oct 20, 2023' },
  { name: 'Demi Snow', email: 'demi.snow@example.com', status: 'Declined', party: '-', meal: '-', date: 'Oct 19, 2023' },
];

export const MOCK_GUESTBOOK_MESSAGES: GuestbookMessage[] = [
  { name: 'Michael Brown', time: 'Just now', msg: "Congratulations on your wedding! I'm so sorry I won't be able to make it, but sending you both lots of love and best wishes for a happy future together.", status: 'pending' },
  { name: 'Sarah Jenkins', time: '2 hours ago', msg: "So happy for you two! Can't wait for the big day. The invitation looks absolutely stunning. 😍", status: 'approved' },
  { name: 'David Kim', time: 'Yesterday', msg: "Looking forward to celebrating with you! Do you have a registry link?", status: 'approved', reply: "Hi David! Yes, it's linked on the main page. Can't wait to see you!" },
];

export const PRICING_PLANS = [
  { 
    name: 'Free', 
    price: '0', 
    period: '/forever', 
    desc: 'Perfect for engagement parties or small gatherings.', 
    features: ['Digital RSVP', 'Basic Templates', 'Up to 50 guests'],
    btn: 'Get Started'
  },
  { 
    name: 'Pro', 
    price: '49', 
    period: '/event', 
    desc: 'Everything you need for the big day.', 
    features: ['Unlimited guests', 'Premium Templates', 'Remove Branding', 'Custom Web Link', 'Advanced RSVP Analytics'],
    btn: 'Select Pro',
    highlight: true
  },
  { 
    name: 'Premium', 
    price: '99', 
    period: '/event', 
    desc: 'For couples who want a custom domain and priority support.', 
    features: ['All Pro Features', 'Custom Domain (.com)', 'Priority Support', 'Designer Assistance'],
    btn: 'Select Premium'
  },
];
