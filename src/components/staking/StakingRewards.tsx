'use client'

import { motion } from 'framer-motion'
import { 
  GiftIcon,
  ArrowDownIcon,
  ClockIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline'
import { useAccount } from 'wagmi'

const mockUserData = {
  totalStaked: '2,450.00',
  totalRewards: '156.78',
  pendingRewards: '12.34',
  nextReward: '2h 15m',
  stakingPositions: [
    {
      pool: 'Flexible Staking',
      amount: '1,000.00',
      rewards: '45.67',
      apy: '12.5%',
      duration: '45 days',
    },
    {
      pool: '30-Day Lock',
      amount: '1,450.00',
      rewards: '111.11',
      apy: '18.2%',
      duration: '12 days remaining',
    },
  ]
}

export function StakingRewards() {
  const { isConnected } = useAccount()

  if (!isConnected) {
    return (
      <div className="glass rounded-2xl p-8 border border-white/20 backdrop-blur-xl text-center">
        <GiftIcon className="h-12 w-12 text-secondary-400 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-2">
          Connect to View Rewards
        </h3>
        <p className="text-secondary-600 dark:text-secondary-400">
          Connect your wallet to see your staking rewards and positions.
        </p>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-6"
    >
      {/* Rewards Summary */}
      <div className="glass rounded-2xl p-6 border border-white/20 backdrop-blur-xl">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
            Your Rewards
          </h3>
          <GiftIcon className="h-6 w-6 text-primary-600" />
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-secondary-600 dark:text-secondary-400">Total Earned</span>
            <span className="font-semibold text-secondary-900 dark:text-white">
              {mockUserData.totalRewards} DPT
            </span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-secondary-600 dark:text-secondary-400">Pending Rewards</span>
            <span className="font-semibold text-success-600">
              {mockUserData.pendingRewards} DPT
            </span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-secondary-600 dark:text-secondary-400 flex items-center">
              <ClockIcon className="h-4 w-4 mr-1" />
              Next Reward
            </span>
            <span className="font-semibold text-secondary-900 dark:text-white">
              {mockUserData.nextReward}
            </span>
          </div>
        </div>

        <button className="w-full mt-6 bg-success-600 hover:bg-success-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center">
          <ArrowDownIcon className="h-4 w-4 mr-2" />
          Claim {mockUserData.pendingRewards} DPT
        </button>
      </div>

      {/* Staking Positions */}
      <div className="glass rounded-2xl p-6 border border-white/20 backdrop-blur-xl">
        <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-6">
          Your Positions
        </h3>

        <div className="space-y-4">
          {mockUserData.stakingPositions.map((position, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 bg-secondary-50 dark:bg-secondary-800/50 rounded-lg"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-secondary-900 dark:text-white">
                  {position.pool}
                </span>
                <span className="text-sm text-primary-600 font-semibold">
                  {position.apy}
                </span>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-secondary-600 dark:text-secondary-400">Staked</span>
                  <div className="font-semibold text-secondary-900 dark:text-white">
                    {position.amount} DPT
                  </div>
                </div>
                <div>
                  <span className="text-secondary-600 dark:text-secondary-400">Earned</span>
                  <div className="font-semibold text-success-600">
                    {position.rewards} DPT
                  </div>
                </div>
              </div>
              
              <div className="mt-2 text-xs text-secondary-500 dark:text-secondary-400">
                {position.duration}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-warning-50 dark:bg-warning-900/20 rounded-lg">
          <div className="flex items-start space-x-2">
            <InformationCircleIcon className="h-5 w-5 text-warning-600 mt-0.5" />
            <div className="text-sm">
              <p className="font-medium text-warning-800 dark:text-warning-300">
                Auto-compound enabled
              </p>
              <p className="text-warning-700 dark:text-warning-400 mt-1">
                Your rewards are automatically restaked to maximize returns.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="glass rounded-2xl p-6 border border-white/20 backdrop-blur-xl">
        <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-4">
          Portfolio Overview
        </h3>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
            <div className="text-2xl font-bold text-primary-600">
              {mockUserData.totalStaked}
            </div>
            <div className="text-sm text-secondary-600 dark:text-secondary-400">
              Total Staked
            </div>
          </div>
          
          <div className="text-center p-4 bg-success-50 dark:bg-success-900/20 rounded-lg">
            <div className="text-2xl font-bold text-success-600">
              15.8%
            </div>
            <div className="text-sm text-secondary-600 dark:text-secondary-400">
              Avg APY
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}