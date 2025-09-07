'use client'

import { motion } from 'framer-motion'
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts'

const tvlData = [
  { name: 'Jan', value: 1200 },
  { name: 'Feb', value: 1450 },
  { name: 'Mar', value: 1680 },
  { name: 'Apr', value: 1890 },
  { name: 'May', value: 2100 },
  { name: 'Jun', value: 2400 },
]

const stakingData = [
  { name: 'Jan', staked: 400, rewards: 45 },
  { name: 'Feb', staked: 520, rewards: 58 },
  { name: 'Mar', staked: 680, rewards: 72 },
  { name: 'Apr', staked: 750, rewards: 85 },
  { name: 'May', staked: 820, rewards: 98 },
  { name: 'Jun', staked: 856, rewards: 112 },
]

export function ProtocolMetrics() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-8"
    >
      <div>
        <h2 className="text-2xl font-bold text-secondary-900 dark:text-white mb-6">
          Protocol Analytics
        </h2>
      </div>

      {/* TVL Chart */}
      <div className="glass rounded-xl p-6 border border-white/20 backdrop-blur-xl">
        <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-4">
          Total Value Locked (TVL)
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={tvlData}>
              <defs>
                <linearGradient id="colorTVL" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis 
                dataKey="name" 
                stroke="#64748b"
                fontSize={12}
              />
              <YAxis 
                stroke="#64748b"
                fontSize={12}
                tickFormatter={(value) => `$${value}M`}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#f1f5f9'
                }}
                formatter={(value) => [`$${value}M`, 'TVL']}
              />
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke="#0ea5e9" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorTVL)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Staking Metrics */}
      <div className="glass rounded-xl p-6 border border-white/20 backdrop-blur-xl">
        <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-4">
          Staking & Rewards
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={stakingData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis 
                dataKey="name" 
                stroke="#64748b"
                fontSize={12}
              />
              <YAxis 
                stroke="#64748b"
                fontSize={12}
                tickFormatter={(value) => `$${value}M`}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#f1f5f9'
                }}
                formatter={(value, name) => [
                  `$${value}M`, 
                  name === 'staked' ? 'Total Staked' : 'Rewards Paid'
                ]}
              />
              <Line 
                type="monotone" 
                dataKey="staked" 
                stroke="#0ea5e9" 
                strokeWidth={2}
                dot={{ fill: '#0ea5e9', strokeWidth: 2, r: 4 }}
              />
              <Line 
                type="monotone" 
                dataKey="rewards" 
                stroke="#10b981" 
                strokeWidth={2}
                dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  )
}