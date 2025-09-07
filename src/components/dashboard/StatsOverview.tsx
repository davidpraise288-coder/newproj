'use client'

import { motion } from 'framer-motion'
import { 
  CurrencyDollarIcon,
  ChartBarIcon,
  UserGroupIcon,
  ArrowTrendingUpIcon
} from '@heroicons/react/24/outline'
import { useAccount } from 'wagmi'

const stats = [
  {
    name: 'Total Value Locked',
    value: '$2.4B',
    change: '+12.5%',
    changeType: 'positive' as const,
    icon: CurrencyDollarIcon,
  },
  {
    name: 'Total Staked',
    value: '$856M',
    change: '+8.2%',
    changeType: 'positive' as const,
    icon: ChartBarIcon,
  },
  {
    name: 'Active Users',
    value: '45.2K',
    change: '+15.3%',
    changeType: 'positive' as const,
    icon: UserGroupIcon,
  },
  {
    name: 'Average APY',
    value: '18.5%',
    change: '+2.1%',
    changeType: 'positive' as const,
    icon: ArrowTrendingUpIcon,
  },
]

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

export function StatsOverview() {
  const { isConnected } = useAccount()

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
    >
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <motion.div
            key={stat.name}
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            className="glass rounded-xl p-6 border border-white/20 backdrop-blur-xl"
          >
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="p-3 rounded-lg bg-primary-500/10">
                  <Icon className="h-6 w-6 text-primary-600" aria-hidden="true" />
                </div>
              </div>
              <div className="ml-4 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-secondary-600 dark:text-secondary-400 truncate">
                    {stat.name}
                  </dt>
                  <dd className="flex items-baseline">
                    <div className="text-2xl font-semibold text-secondary-900 dark:text-white">
                      {stat.value}
                    </div>
                    <div className={`ml-2 flex items-baseline text-sm font-semibold ${
                      stat.changeType === 'positive' 
                        ? 'text-success-600' 
                        : 'text-error-600'
                    }`}>
                      {stat.change}
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
          </motion.div>
        )
      })}
    </motion.div>
  )
}