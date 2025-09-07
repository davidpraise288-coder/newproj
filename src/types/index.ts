export interface Token {
  address: string
  symbol: string
  name: string
  decimals: number
  logoURI?: string
}

export interface StakingPool {
  id: string
  name: string
  apy: string
  lockPeriod: string
  minStake: string
  description: string
  risk: 'Low' | 'Medium' | 'High'
  totalStaked: string
  rewardsDistributed: string
}

export interface StakingPosition {
  id: string
  poolId: string
  amount: string
  rewards: string
  startTime: number
  lockEndTime?: number
  status: 'active' | 'unlocking' | 'unlocked'
}

export interface LiquidityPool {
  id: string
  tokenA: Token
  tokenB: Token
  reserveA: string
  reserveB: string
  totalShares: string
  swapFee: number
  apy: string
  volume24h: string
}

export interface LiquidityPosition {
  id: string
  poolId: string
  shares: string
  tokenAAmount: string
  tokenBAmount: string
  rewards: string
  startTime: number
}

export interface GovernanceProposal {
  id: string
  title: string
  description: string
  proposer: string
  status: 'pending' | 'active' | 'succeeded' | 'defeated' | 'executed'
  startTime: number
  endTime: number
  forVotes: string
  againstVotes: string
  abstainVotes: string
  quorum: string
  executionDelay?: number
}

export interface Vote {
  proposalId: string
  voter: string
  support: 'for' | 'against' | 'abstain'
  votes: string
  timestamp: number
  reason?: string
}

export interface Transaction {
  id: string
  hash: string
  type: 'stake' | 'unstake' | 'reward' | 'swap' | 'liquidity_add' | 'liquidity_remove' | 'vote'
  amount: string
  token?: string
  pool?: string
  timestamp: number
  status: 'pending' | 'completed' | 'failed'
  gasUsed?: string
  gasPrice?: string
}

export interface UserStats {
  totalStaked: string
  totalRewards: string
  totalLiquidity: string
  totalVotes: number
  portfolioValue: string
  apr: string
}

export interface ProtocolStats {
  tvl: string
  totalStaked: string
  totalLiquidity: string
  activeUsers: number
  totalRewardsDistributed: string
  averageApy: string
  volume24h: string
  fees24h: string
}

export interface PriceData {
  token: string
  price: number
  change24h: number
  volume24h: number
  marketCap: number
  timestamp: number
}

export interface ChartData {
  timestamp: number
  value: number
  volume?: number
}

export interface NetworkConfig {
  chainId: number
  name: string
  rpcUrl: string
  blockExplorer: string
  nativeCurrency: {
    name: string
    symbol: string
    decimals: number
  }
  contracts: {
    defiToken: string
    governanceToken: string
    stakingPool: string
    liquidityPool: string
  }
}

export interface ContractAddresses {
  [chainId: number]: {
    defiToken: string
    governanceToken: string
    stakingPool: string
    liquidityPool: string
  }
}