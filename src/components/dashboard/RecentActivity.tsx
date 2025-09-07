'use client'

import { motion } from 'framer-motion'
import { 
  ArrowUpIcon,
  ArrowDownIcon,
  CurrencyDollarIcon,
  ChartBarIcon,
  UserGroupIcon
} from '@heroicons/react/24/outline'

const activities = [
  {
    id: 1,
    type: 'stake',
    user: '0x1234...5678',
    amount: '1,250 DPT',
    value: '$2,450',
    timestamp: '2 minutes ago',
    icon: ChartBarIcon,
    iconColor: 'text-blue-600',
    iconBg: 'bg-blue-100',
  },
  {
    id: 2,
    type: 'liquidity_add',
    user: '0x9abc...def0',
    amount: '500 DPT / 2.5 ETH',
    value: '$4,850',
    timestamp: '5 minutes ago',
    icon: CurrencyDollarIcon,
    iconColor: 'text-green-600',
    iconBg: 'bg-green-100',
  },
  {
    id: 3,
    type: 'unstake',
    user: '0x2468...ace1',
    amount: '750 DPT',
    value: '$1,470',
    timestamp: '12 minutes ago',
    icon: ArrowDownIcon,
    iconColor: 'text-orange-600',
    iconBg: 'bg-orange-100',
  },
  {
    id: 4,
    type: 'governance_vote',
    user: '0x1357...bdf2',
    amount: 'Proposal #12',
    value: '10,000 votes',
    timestamp: '18 minutes ago',
    icon: UserGroupIcon,
    iconColor: 'text-purple-600',
    iconBg: 'bg-purple-100',
  },
  {
    id: 5,
    type: 'liquidity_remove',
    user: '0x8642...9753',
    amount: '200 DPT / 1.1 ETH',
    value: '$1,950',
    timestamp: '25 minutes ago',
    icon: ArrowUpIcon,
    iconColor: 'text-red-600',
    iconBg: 'bg-red-100',
  },
]

const typeLabels = {
  stake: 'Staked',
  unstake: 'Unstaked',
  liquidity_add: 'Added Liquidity',
  liquidity_remove: 'Removed Liquidity',
  governance_vote: 'Voted on',
}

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
  hidden: { opacity: 0, x: 20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.3,
    },
  },
}

export function RecentActivity() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="glass rounded-xl p-6 border border-white/20 backdrop-blur-xl"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
          Recent Activity
        </h3>
        <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
          View all
        </button>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-4"
      >
        {activities.map((activity) => {
          const Icon = activity.icon
          return (
            <motion.div
              key={activity.id}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              className="flex items-center space-x-4 p-3 rounded-lg hover:bg-secondary-50 dark:hover:bg-secondary-800/50 transition-colors cursor-pointer"
            >
              <div className={`p-2 rounded-full ${activity.iconBg}`}>
                <Icon className={`h-4 w-4 ${activity.iconColor}`} />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-secondary-900 dark:text-white truncate">
                    {typeLabels[activity.type as keyof typeof typeLabels]} {activity.amount}
                  </p>
                  <p className="text-sm text-secondary-500 dark:text-secondary-400">
                    {activity.value}
                  </p>
                </div>
                <div className="flex items-center justify-between mt-1">
                  <p className="text-xs text-secondary-500 dark:text-secondary-400 truncate">
                    {activity.user}
                  </p>
                  <p className="text-xs text-secondary-400 dark:text-secondary-500">
                    {activity.timestamp}
                  </p>
                </div>
              </div>
            </motion.div>
          )
        })}
      </motion.div>

      <div className="mt-6 pt-4 border-t border-secondary-200 dark:border-secondary-700">
        <div className="flex items-center justify-between text-sm">
          <span className="text-secondary-600 dark:text-secondary-400">
            Total transactions today
          </span>
          <span className="font-semibold text-secondary-900 dark:text-white">
            1,247
          </span>
        </div>
        <div className="flex items-center justify-between text-sm mt-2">
          <span className="text-secondary-600 dark:text-secondary-400">
            Total volume (24h)
          </span>
          <span className="font-semibold text-secondary-900 dark:text-white">
            $12.4M
          </span>
        </div>
      </div>
    </motion.div>
  )
}