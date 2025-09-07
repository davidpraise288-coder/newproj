'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  InformationCircleIcon,
  ChartBarIcon,
  ClockIcon
} from '@heroicons/react/24/outline'
import { useAccount } from 'wagmi'
import { ConnectButton } from '@rainbow-me/rainbowkit'

const STAKING_POOLS = [
  {
    id: 'flexible',
    name: 'Flexible Staking',
    apy: '12.5%',
    lockPeriod: 'No lock',
    minStake: '10 DPT',
    description: 'Stake and unstake anytime with no lock period',
    risk: 'Low',
    riskColor: 'text-green-600',
  },
  {
    id: '30day',
    name: '30-Day Lock',
    apy: '18.2%',
    lockPeriod: '30 days',
    minStake: '100 DPT',
    description: 'Higher rewards with 30-day commitment',
    risk: 'Low',
    riskColor: 'text-green-600',
  },
  {
    id: '90day',
    name: '90-Day Lock',
    apy: '25.8%',
    lockPeriod: '90 days',
    minStake: '500 DPT',
    description: 'Maximum rewards with 90-day commitment',
    risk: 'Medium',
    riskColor: 'text-yellow-600',
  },
]

export function StakingInterface() {
  const [selectedPool, setSelectedPool] = useState(STAKING_POOLS[0])
  const [amount, setAmount] = useState('')
  const [isStaking, setIsStaking] = useState(false)
  const { isConnected } = useAccount()

  const handleStake = async () => {
    if (!amount || !isConnected) return
    
    setIsStaking(true)
    // Simulate staking transaction
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsStaking(false)
    setAmount('')
  }

  return (
    <div className="glass rounded-2xl p-8 border border-white/20 backdrop-blur-xl">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-secondary-900 dark:text-white">
          Stake Tokens
        </h2>
        <div className="flex items-center space-x-2 text-sm text-secondary-600 dark:text-secondary-400">
          <InformationCircleIcon className="h-4 w-4" />
          <span>Rewards are distributed daily</span>
        </div>
      </div>

      {/* Pool Selection */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-4">
          Select Staking Pool
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {STAKING_POOLS.map((pool) => (
            <motion.button
              key={pool.id}
              onClick={() => setSelectedPool(pool)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`p-4 rounded-xl border-2 transition-all text-left ${
                selectedPool.id === pool.id
                  ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                  : 'border-secondary-200 dark:border-secondary-700 hover:border-primary-300'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold text-secondary-900 dark:text-white">
                  {pool.name}
                </span>
                <span className={`text-xs px-2 py-1 rounded-full ${pool.riskColor} bg-opacity-10`}>
                  {pool.risk}
                </span>
              </div>
              <div className="text-2xl font-bold text-primary-600 mb-1">
                {pool.apy}
              </div>
              <div className="text-sm text-secondary-600 dark:text-secondary-400 mb-2">
                APY
              </div>
              <div className="flex items-center text-xs text-secondary-500 dark:text-secondary-400 space-x-4">
                <div className="flex items-center">
                  <ClockIcon className="h-3 w-3 mr-1" />
                  {pool.lockPeriod}
                </div>
                <div>Min: {pool.minStake}</div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Selected Pool Details */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedPool.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="mb-8 p-6 bg-secondary-50 dark:bg-secondary-800/50 rounded-xl"
        >
          <h4 className="font-semibold text-secondary-900 dark:text-white mb-2">
            {selectedPool.name} Details
          </h4>
          <p className="text-sm text-secondary-600 dark:text-secondary-400 mb-4">
            {selectedPool.description}
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-secondary-500 dark:text-secondary-400">APY</span>
              <div className="font-semibold text-primary-600">{selectedPool.apy}</div>
            </div>
            <div>
              <span className="text-secondary-500 dark:text-secondary-400">Lock Period</span>
              <div className="font-semibold text-secondary-900 dark:text-white">{selectedPool.lockPeriod}</div>
            </div>
            <div>
              <span className="text-secondary-500 dark:text-secondary-400">Min Stake</span>
              <div className="font-semibold text-secondary-900 dark:text-white">{selectedPool.minStake}</div>
            </div>
            <div>
              <span className="text-secondary-500 dark:text-secondary-400">Risk Level</span>
              <div className={`font-semibold ${selectedPool.riskColor}`}>{selectedPool.risk}</div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Staking Form */}
      <div className="space-y-6">
        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
            Amount to Stake
          </label>
          <div className="relative">
            <input
              type="number"
              id="amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="block w-full rounded-lg border-secondary-300 dark:border-secondary-600 bg-white dark:bg-secondary-800 px-4 py-3 text-lg font-medium text-secondary-900 dark:text-white placeholder-secondary-400 focus:border-primary-500 focus:ring-primary-500"
            />
            <div className="absolute inset-y-0 right-0 flex items-center pr-4">
              <span className="text-sm font-medium text-secondary-500 dark:text-secondary-400">DPT</span>
            </div>
          </div>
          <div className="mt-2 flex items-center justify-between text-sm">
            <span className="text-secondary-500 dark:text-secondary-400">
              Balance: 1,250.00 DPT
            </span>
            <button 
              onClick={() => setAmount('1250')}
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              Max
            </button>
          </div>
        </div>

        {/* Rewards Preview */}
        {amount && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg"
          >
            <div className="flex items-center space-x-2 mb-3">
              <ChartBarIcon className="h-5 w-5 text-primary-600" />
              <span className="font-medium text-secondary-900 dark:text-white">
                Estimated Rewards
              </span>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-secondary-600 dark:text-secondary-400">Daily</span>
                <div className="font-semibold text-secondary-900 dark:text-white">
                  {(parseFloat(amount) * parseFloat(selectedPool.apy.replace('%', '')) / 100 / 365).toFixed(4)} DPT
                </div>
              </div>
              <div>
                <span className="text-secondary-600 dark:text-secondary-400">Monthly</span>
                <div className="font-semibold text-secondary-900 dark:text-white">
                  {(parseFloat(amount) * parseFloat(selectedPool.apy.replace('%', '')) / 100 / 12).toFixed(2)} DPT
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Action Button */}
        {!isConnected ? (
          <ConnectButton.Custom>
            {({ openConnectModal }) => (
              <button
                onClick={openConnectModal}
                className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                Connect Wallet to Stake
              </button>
            )}
          </ConnectButton.Custom>
        ) : (
          <button
            onClick={handleStake}
            disabled={!amount || isStaking || parseFloat(amount) < parseFloat(selectedPool.minStake.split(' ')[0])}
            className="w-full bg-primary-600 hover:bg-primary-700 disabled:bg-secondary-400 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center"
          >
            {isStaking ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Staking...
              </>
            ) : (
              `Stake ${amount || '0'} DPT`
            )}
          </button>
        )}

        {/* Disclaimer */}
        <div className="text-xs text-secondary-500 dark:text-secondary-400 text-center">
          By staking, you agree to the terms and conditions. 
          {selectedPool.lockPeriod !== 'No lock' && ` Tokens will be locked for ${selectedPool.lockPeriod}.`}
        </div>
      </div>
    </div>
  )
}