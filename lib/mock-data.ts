export const mockPortfolio = {
  totalBalance: 24580.5,
  totalInvested: 22000,
  totalGainLoss: 2580.5,
  totalGainLossPercent: 11.75,
  holdings: [
    {
      symbol: 'AAPL',
      name: 'Apple Inc',
      quantity: 50,
      currentPrice: 228.5,
      purchasePrice: 195,
      totalValue: 11425,
      allocation: 46,
    },
    {
      symbol: 'GOOGL',
      name: 'Alphabet Inc',
      quantity: 30,
      currentPrice: 141.2,
      purchasePrice: 128,
      totalValue: 4236,
      allocation: 17,
    },
    {
      symbol: 'TSLA',
      name: 'Tesla Inc',
      quantity: 20,
      currentPrice: 245.75,
      purchasePrice: 210,
      totalValue: 4915,
      allocation: 20,
    },
    {
      symbol: 'MSFT',
      name: 'Microsoft Corp',
      quantity: 15,
      currentPrice: 378.85,
      purchasePrice: 355,
      totalValue: 5682.75,
      allocation: 23,
    },
  ],
}

export const mockMarkets = [
  { symbol: 'BTC/USD', name: 'Bitcoin', price: 45230, change: 1250, changePercent: 2.84, volume: '28.5B' },
  { symbol: 'ETH/USD', name: 'Ethereum', price: 2680, change: 85, changePercent: 3.27, volume: '15.2B' },
  { symbol: 'AAPL', name: 'Apple Inc', price: 228.5, change: 5.2, changePercent: 2.33, volume: '52.1M' },
  { symbol: 'GOOGL', name: 'Alphabet Inc', price: 141.2, change: 2.8, changePercent: 2.02, volume: '24.3M' },
  { symbol: 'TSLA', name: 'Tesla Inc', price: 245.75, change: -8.5, changePercent: -3.35, volume: '142.5M' },
  { symbol: 'NVDA', name: 'NVIDIA Corp', price: 875.4, change: 42.1, changePercent: 5.05, volume: '38.7M' },
]

export const mockTopTraders = [
  {
    name: 'Alex ',
    badge: 'Elite Trader',
    followers: 12450,
    returnRate: 28.5,
    trades: 342,
    isVerified: true,
  },
  {
    name: 'Williams',
    badge: 'Tech Specialist',
    followers: 8920,
    returnRate: 22.3,
    trades: 256,
    isVerified: true,
  },
  {
    name: 'Marcus Johnson',
    badge: 'Crypto Expert',
    followers: 15680,
    returnRate: 35.8,
    trades: 421,
    isVerified: true,
  },
]

export const mockTransactions = [
  { id: 1, type: 'BUY', symbol: 'AAPL', quantity: 10, price: 225.5, total: 2255, date: '2024-11-13', status: 'Completed' },
  { id: 2, type: 'SELL', symbol: 'GOOGL', quantity: 5, price: 140.2, total: 701, date: '2024-11-12', status: 'Completed' },
  { id: 3, type: 'BUY', symbol: 'TSLA', quantity: 3, price: 245, total: 735, date: '2024-11-11', status: 'Completed' },
  { id: 4, type: 'DEPOSIT', symbol: 'USD', quantity: 5000, price: 1, total: 5000, date: '2024-11-10', status: 'Completed' },
]

export const mockSignals = [
  { id: 1, symbol: 'NVIDIA', signal: 'BUY', confidence: 92, reason: 'AI sector bullish', target: 920, date: '2 hours ago' },
  { id: 2, symbol: 'TSLA', signal: 'SELL', confidence: 78, reason: 'Overbought condition', target: 230, date: '4 hours ago' },
  { id: 3, symbol: 'MSFT', signal: 'HOLD', confidence: 85, reason: 'Consolidating', target: 385, date: '6 hours ago' },
]

export const mockInvestmentPlans = [
  {
    id: 1,
    name: 'Growth Fund',
    description: 'High growth potential portfolio',
    minInvestment: 1000,
    expectedReturn: '18-25%',
    duration: '12 months',
    riskLevel: 'High',
    investors: 3250,
  },
  {
    id: 2,
    name: 'Balanced Portfolio',
    description: 'Mix of stocks and bonds',
    minInvestment: 500,
    expectedReturn: '10-15%',
    duration: '12 months',
    riskLevel: 'Medium',
    investors: 5840,
  },
  {
    id: 3,
    name: 'Conservative Plan',
    description: 'Low risk, stable returns',
    minInvestment: 250,
    expectedReturn: '6-8%',
    duration: '12 months',
    riskLevel: 'Low',
    investors: 8120,
  },
]