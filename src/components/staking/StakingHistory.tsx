'use client'

import { motion } from 'framer-motion'
import { 
  ArrowUpIcon,
  ArrowDownIcon,
  GiftIcon,
  ClockIcon
} from '@heroicons/react/24/outline'

const mockTransactions = [
  {
    id: 1,
    type: 'stake',
    amount: '1,450.00 DPT',
    pool: '30-Day Lock',
    timestamp: '2024-01-15 14:30:22',
    txHash: '0x1234...5678',
    status: 'completed',
  },
  {
    id: 2,
    type: 'reward',
    amount: '45.67 DPT',
    pool: 'Flexible Staking',
    timestamp: '2024-01-14 09:15:11',
    txHash: '0x9abc...def0',
    status: 'completed',
  },
  {
    id: 3,
    type: 'unstake',
    amount: '500.00 DPT',
    pool: 'Flexible Staking',
    timestamp: '2024-01-13 16:45:33',
    txHash: '0x2468...ace1',
    status: 'completed',
  },
  {
    id: 4,
    type: 'stake',
    amount: '1,000.00 DPT',
    pool: 'Flexible Staking',
    timestamp: '2024-01-12 11:20:44',
    txHash: '0x1357...bdf2',
    status: 'completed',
  },
  {
    id: 5,
    type: 'reward',
    amount: '23.45 DPT',
    pool: '30-Day Lock',
    timestamp: '2024-01-11 08:30:55',
    txHash: '0x8642...9753',
    status: 'completed',
  },
]

const getTransactionIcon = (type: string) => {
  switch (type) {
    case 'stake':
      return { icon: ArrowUpIcon, color: 'text-blue-600', bg: 'bg-blue-100' }
    case 'unstake':
      return { icon: ArrowDownIcon, color: 'text-orange-600', bg: 'bg-orange-100' }
    case 'reward':
      return { icon: GiftIcon, color: 'text-green-600', bg: 'bg-green-100' }
    default:
      return { icon: ClockIcon, color: 'text-gray-600', bg: 'bg-gray-100' }
  }
}

const getTransactionLabel = (type: string) => {
  switch (type) {
    case 'stake':
      return 'Staked'
    case 'unstake':
      return 'Unstaked'
    case 'reward':
      return 'Reward Claimed'
    default:
      return 'Transaction'
  }
}

export function StakingHistory() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="glass rounded-2xl p-8 border border-white/20 backdrop-blur-xl"
    >
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-secondary-900 dark:text-white">
          Transaction History
        </h2>
        <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
          Export CSV
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead>
            <tr className="border-b border-secondary-200 dark:border-secondary-700">
              <th className="px-4 py-3 text-left text-sm font-medium text-secondary-600 dark:text-secondary-400">
                Type
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-secondary-600 dark:text-secondary-400">
                Amount
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-secondary-600 dark:text-secondary-400">
                Pool
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-secondary-600 dark:text-secondary-400">
                Date
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-secondary-600 dark:text-secondary-400">
                Transaction
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-secondary-600 dark:text-secondary-400">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-secondary-200 dark:divide-secondary-700">
            {mockTransactions.map((tx, index) => {
              const { icon: Icon, color, bg } = getTransactionIcon(tx.type)
              
              return (
                <motion.tr
                  key={tx.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="hover:bg-secondary-50 dark:hover:bg-secondary-800/50 transition-colors"
                >
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className={`p-2 rounded-full ${bg} mr-3`}>
                        <Icon className={`h-4 w-4 ${color}`} />
                      </div>
                      <span className="text-sm font-medium text-secondary-900 dark:text-white">
                        {getTransactionLabel(tx.type)}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <span className="text-sm font-semibold text-secondary-900 dark:text-white">
                      {tx.amount}
                    </span>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <span className="text-sm text-secondary-600 dark:text-secondary-400">
                      {tx.pool}
                    </span>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <span className="text-sm text-secondary-600 dark:text-secondary-400">
                      {new Date(tx.timestamp).toLocaleDateString()}
                    </span>
                    <div className="text-xs text-secondary-500 dark:text-secondary-500">
                      {new Date(tx.timestamp).toLocaleTimeString()}
                    </div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <a
                      href={`https://etherscan.io/tx/${tx.txHash}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary-600 hover:text-primary-700 font-mono"
                    >
                      {tx.txHash}
                    </a>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-success-100 text-success-800">
                      {tx.status}
                    </span>
                  </td>
                </motion.tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <div className="text-sm text-secondary-600 dark:text-secondary-400">
          Showing 5 of 23 transactions
        </div>
        <div className="flex items-center space-x-2">
          <button className="px-3 py-1 text-sm border border-secondary-300 dark:border-secondary-600 rounded-md hover:bg-secondary-50 dark:hover:bg-secondary-800 transition-colors">
            Previous
          </button>
          <button className="px-3 py-1 text-sm border border-secondary-300 dark:border-secondary-600 rounded-md hover:bg-secondary-50 dark:hover:bg-secondary-800 transition-colors">
            Next
          </button>
        </div>
      </div>
    </motion.div>
  )
}