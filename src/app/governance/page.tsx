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

export default function GovernancePage() {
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
              DAO Governance
            </h1>
            <p className="mt-4 text-lg text-secondary-600 dark:text-secondary-300 max-w-2xl mx-auto">
              Participate in protocol governance and vote on proposals that shape the future of our DeFi platform.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="glass rounded-2xl p-8 border border-white/20 backdrop-blur-xl text-center">
            <h2 className="text-2xl font-semibold text-secondary-900 dark:text-white mb-4">
              Governance Coming Soon
            </h2>
            <p className="text-secondary-600 dark:text-secondary-400 mb-8">
              Our DAO governance system is being finalized. 
              Soon you&apos;ll be able to propose and vote on protocol changes.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <h3 className="font-semibold text-purple-600 mb-2">Propose</h3>
                <p className="text-sm text-secondary-600 dark:text-secondary-400">
                  Submit proposals for protocol improvements
                </p>
              </div>
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <h3 className="font-semibold text-blue-600 mb-2">Vote</h3>
                <p className="text-sm text-secondary-600 dark:text-secondary-400">
                  Use your tokens to vote on active proposals
                </p>
              </div>
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <h3 className="font-semibold text-green-600 mb-2">Execute</h3>
                <p className="text-sm text-secondary-600 dark:text-secondary-400">
                  Implement approved changes automatically
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}