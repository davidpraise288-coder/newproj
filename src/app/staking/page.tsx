'use client'

import { motion } from 'framer-motion'
import { StakingInterface } from '@/components/staking/StakingInterface'
import { StakingStats } from '@/components/staking/StakingStats'
import { StakingRewards } from '@/components/staking/StakingRewards'
import { StakingHistory } from '@/components/staking/StakingHistory'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
}

export default function StakingPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h1 className="text-4xl font-bold tracking-tight text-secondary-900 dark:text-white sm:text-5xl">
              Stake & Earn Rewards
            </h1>
            <p className="mt-4 text-lg text-secondary-600 dark:text-secondary-300 max-w-2xl mx-auto">
              Stake your DPT tokens to earn rewards and help secure the protocol. 
              Enjoy competitive APY rates with flexible staking options.
            </p>
          </motion.div>

          {/* Stats Overview */}
          <motion.div variants={itemVariants} className="mb-12">
            <StakingStats />
          </motion.div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Staking Interface */}
            <motion.div variants={itemVariants} className="lg:col-span-2">
              <StakingInterface />
            </motion.div>

            {/* Rewards Panel */}
            <motion.div variants={itemVariants}>
              <StakingRewards />
            </motion.div>
          </div>

          {/* Staking History */}
          <motion.div variants={itemVariants} className="mt-12">
            <StakingHistory />
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}