'use client'

import { motion } from 'framer-motion'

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

export default function LiquidityPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h1 className="text-4xl font-bold tracking-tight text-secondary-900 dark:text-white sm:text-5xl">
              Liquidity Pools
            </h1>
            <p className="mt-4 text-lg text-secondary-600 dark:text-secondary-300 max-w-2xl mx-auto">
              Provide liquidity to earn trading fees and liquidity mining rewards. 
              Join our AMM pools with competitive returns.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="glass rounded-2xl p-8 border border-white/20 backdrop-blur-xl text-center">
            <h2 className="text-2xl font-semibold text-secondary-900 dark:text-white mb-4">
              Coming Soon
            </h2>
            <p className="text-secondary-600 dark:text-secondary-400 mb-8">
              Our liquidity pools feature is currently under development. 
              Stay tuned for automated market making with competitive yields.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
                <h3 className="font-semibold text-primary-600 mb-2">Low Fees</h3>
                <p className="text-sm text-secondary-600 dark:text-secondary-400">
                  Optimized trading fees for maximum returns
                </p>
              </div>
              <div className="p-4 bg-success-50 dark:bg-success-900/20 rounded-lg">
                <h3 className="font-semibold text-success-600 mb-2">High Yields</h3>
                <p className="text-sm text-secondary-600 dark:text-secondary-400">
                  Earn from trading fees and liquidity rewards
                </p>
              </div>
              <div className="p-4 bg-warning-50 dark:bg-warning-900/20 rounded-lg">
                <h3 className="font-semibold text-warning-600 mb-2">Secure</h3>
                <p className="text-sm text-secondary-600 dark:text-secondary-400">
                  Audited smart contracts with proven security
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}