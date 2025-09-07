import { ContractAddresses } from '@/types'

export const CONTRACT_ADDRESSES: ContractAddresses = {
  1: { // Mainnet
    defiToken: process.env.NEXT_PUBLIC_DEFI_TOKEN_ADDRESS || '',
    governanceToken: process.env.NEXT_PUBLIC_GOVERNANCE_TOKEN_ADDRESS || '',
    stakingPool: process.env.NEXT_PUBLIC_STAKING_POOL_ADDRESS || '',
    liquidityPool: process.env.NEXT_PUBLIC_LIQUIDITY_POOL_ADDRESS || '',
  },
  11155111: { // Sepolia
    defiToken: process.env.NEXT_PUBLIC_DEFI_TOKEN_ADDRESS || '',
    governanceToken: process.env.NEXT_PUBLIC_GOVERNANCE_TOKEN_ADDRESS || '',
    stakingPool: process.env.NEXT_PUBLIC_STAKING_POOL_ADDRESS || '',
    liquidityPool: process.env.NEXT_PUBLIC_LIQUIDITY_POOL_ADDRESS || '',
  },
  1337: { // Hardhat Local
    defiToken: process.env.NEXT_PUBLIC_DEFI_TOKEN_ADDRESS || '',
    governanceToken: process.env.NEXT_PUBLIC_GOVERNANCE_TOKEN_ADDRESS || '',
    stakingPool: process.env.NEXT_PUBLIC_STAKING_POOL_ADDRESS || '',
    liquidityPool: process.env.NEXT_PUBLIC_LIQUIDITY_POOL_ADDRESS || '',
  },
}

export const SUPPORTED_CHAIN_IDS = [1, 11155111, 1337]

export const DEFAULT_CHAIN_ID = parseInt(process.env.NEXT_PUBLIC_CHAIN_ID || '1')

export const BLOCK_EXPLORER_URLS: Record<number, string> = {
  1: 'https://etherscan.io',
  11155111: 'https://sepolia.etherscan.io',
  1337: 'http://localhost:8545',
}

export const RPC_URLS: Record<number, string> = {
  1: process.env.NEXT_PUBLIC_MAINNET_RPC_URL || 'https://eth.llamarpc.com',
  11155111: process.env.NEXT_PUBLIC_SEPOLIA_RPC_URL || 'https://sepolia.infura.io/v3/9aa3d95b3bc440fa88ea12eaa4456161',
  1337: 'http://127.0.0.1:8545',
}

export const TOKEN_DECIMALS = 18
export const MAX_UINT256 = '115792089237316195423570985008687907853269984665640564039457584007913129639935'

export const STAKING_POOLS = [
  {
    id: 'flexible',
    name: 'Flexible Staking',
    apy: '12.5%',
    lockPeriod: 'No lock',
    minStake: '10 DPT',
    description: 'Stake and unstake anytime with no lock period',
    risk: 'Low' as const,
  },
  {
    id: '30day',
    name: '30-Day Lock',
    apy: '18.2%',
    lockPeriod: '30 days',
    minStake: '100 DPT',
    description: 'Higher rewards with 30-day commitment',
    risk: 'Low' as const,
  },
  {
    id: '90day',
    name: '90-Day Lock',
    apy: '25.8%',
    lockPeriod: '90 days',
    minStake: '500 DPT',
    description: 'Maximum rewards with 90-day commitment',
    risk: 'Medium' as const,
  },
]

export const TOAST_CONFIG = {
  duration: 4000,
  position: 'top-right' as const,
  style: {
    background: '#363636',
    color: '#fff',
  },
  success: {
    style: {
      background: '#10B981',
    },
  },
  error: {
    style: {
      background: '#EF4444',
    },
  },
}

export const ANIMATION_VARIANTS = {
  container: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  },
  item: {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  },
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  slideUp: {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  },
  slideDown: {
    hidden: { opacity: 0, y: -30 },
    visible: { opacity: 1, y: 0 },
  },
}