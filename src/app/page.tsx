'use client'

import { motion } from 'framer-motion'
import { 
  ChartBarIcon, 
  CurrencyDollarIcon, 
  UserGroupIcon,
  ArrowTrendingUpIcon,
  ShieldCheckIcon,
  GlobeAltIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline'
import Link from 'next/link'
import { StatsOverview } from '@/components/dashboard/StatsOverview'
import { ProtocolMetrics } from '@/components/dashboard/ProtocolMetrics'
import { RecentActivity } from '@/components/dashboard/RecentActivity'

const features = [
  {
    name: 'Secure Staking',
    description: 'Earn rewards by staking your tokens with institutional-grade security and competitive APY rates.',
    icon: ChartBarIcon,
    href: '/staking',
    color: 'from-blue-500 to-blue-600',
  },
  {
    name: 'Liquidity Provision',
    description: 'Provide liquidity to earn trading fees and liquidity mining rewards in our AMM pools.',
    icon: CurrencyDollarIcon,
    href: '/liquidity',
    color: 'from-green-500 to-green-600',
  },
  {
    name: 'DAO Governance',
    description: 'Participate in protocol governance and vote on important proposals that shape the future.',
    icon: UserGroupIcon,
    href: '/governance',
    color: 'from-purple-500 to-purple-600',
  },
]

const benefits = [
  {
    name: 'High Security',
    description: 'Audited smart contracts with multi-sig protection and emergency pause functionality.',
    icon: ShieldCheckIcon,
  },
  {
    name: 'Competitive Yields',
    description: 'Optimized yield farming strategies with compound rewards and minimal impermanent loss.',
    icon: ArrowTrendingUpIcon,
  },
  {
    name: 'Global Access',
    description: 'Permissionless protocol accessible to users worldwide with multi-chain support.',
    icon: GlobeAltIcon,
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

export default function Dashboard() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Professional{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-cyan-200">
                DeFi Protocol
              </span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-blue-100 max-w-3xl mx-auto">
              Experience institutional-grade decentralized finance with our secure, audited, and user-friendly platform. 
              Stake, provide liquidity, and participate in governance with confidence.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="/staking"
                className="rounded-lg bg-white px-6 py-3 text-base font-semibold text-primary-600 shadow-sm hover:bg-blue-50 transition-all duration-200 hover:scale-105"
              >
                Start Earning
              </Link>
              <Link
                href="/liquidity"
                className="rounded-lg border border-white/20 px-6 py-3 text-base font-semibold text-white hover:bg-white/10 transition-all duration-200"
              >
                Provide Liquidity
              </Link>
            </div>
          </motion.div>
        </div>
        
        {/* Floating elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-blue-400/20 rounded-full animate-float" />
        <div className="absolute top-40 right-20 w-16 h-16 bg-cyan-400/20 rounded-full animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-blue-300/20 rounded-full animate-float" style={{ animationDelay: '2s' }} />
      </section>

      {/* Stats Overview */}
      <section className="py-12 bg-white/50 dark:bg-secondary-900/50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <StatsOverview />
        </div>
      </section>

      {/* Main Features */}
      <section className="py-24 bg-gradient-to-br from-secondary-50 to-primary-50 dark:from-secondary-900 dark:to-primary-900">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2 variants={itemVariants} className="text-3xl font-bold tracking-tight text-secondary-900 dark:text-white sm:text-4xl">
              Powerful DeFi Features
            </motion.h2>
            <motion.p variants={itemVariants} className="mt-4 text-lg text-secondary-600 dark:text-secondary-300 max-w-2xl mx-auto">
              Access a complete suite of decentralized finance tools designed for both beginners and professionals.
            </motion.p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 gap-8 lg:grid-cols-3"
          >
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.name}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  className="group"
                >
                  <Link href={feature.href}>
                    <div className="relative overflow-hidden rounded-2xl bg-white dark:bg-secondary-800 p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-secondary-200/50 dark:border-secondary-700/50">
                      <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${feature.color} text-white mb-6`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="text-xl font-semibold text-secondary-900 dark:text-white mb-3">
                        {feature.name}
                      </h3>
                      <p className="text-secondary-600 dark:text-secondary-300 mb-4">
                        {feature.description}
                      </p>
                      <div className="flex items-center text-primary-600 font-medium group-hover:text-primary-700 transition-colors">
                        Learn more
                        <ArrowRightIcon className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Protocol Metrics */}
      <section className="py-24 bg-white dark:bg-secondary-900">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <ProtocolMetrics />
            </div>
            <div>
              <RecentActivity />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-primary-900/20 dark:to-secondary-900">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2 variants={itemVariants} className="text-3xl font-bold tracking-tight text-secondary-900 dark:text-white sm:text-4xl">
              Why Choose Our Protocol?
            </motion.h2>
            <motion.p variants={itemVariants} className="mt-4 text-lg text-secondary-600 dark:text-secondary-300 max-w-2xl mx-auto">
              Built with security, efficiency, and user experience as our top priorities.
            </motion.p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 gap-8 md:grid-cols-3"
          >
            {benefits.map((benefit) => {
              const Icon = benefit.icon
              return (
                <motion.div
                  key={benefit.name}
                  variants={itemVariants}
                  className="text-center"
                >
                  <div className="inline-flex p-4 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 mb-6">
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-secondary-900 dark:text-white mb-3">
                    {benefit.name}
                  </h3>
                  <p className="text-secondary-600 dark:text-secondary-300">
                    {benefit.description}
                  </p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>
    </div>
  )
}