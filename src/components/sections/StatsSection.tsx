'use client'

import { motion } from 'framer-motion'
import { Users, ShoppingBag, Star, Globe } from 'lucide-react'

const stats = [
  {
    icon: Users,
    value: '10,000+',
    label: 'Clientes Satisfechos',
    color: 'text-blue-600'
  },
  {
    icon: ShoppingBag,
    value: '50,000+',
    label: 'Productos Vendidos',
    color: 'text-green-600'
  },
  {
    icon: Star,
    value: '4.9/5',
    label: 'Calificación Promedio',
    color: 'text-yellow-600'
  },
  {
    icon: Globe,
    value: '15+',
    label: 'Países Atendidos',
    color: 'text-purple-600'
  }
]

export function StatsSection() {
  return (
    <section className="py-16 bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Números que Hablan por Nosotros
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            La confianza de miles de clientes nos respalda
          </p>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="bg-white/10 backdrop-blur-sm rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className={`h-8 w-8 ${stat.color}`} />
                </div>
                <div className="text-3xl font-bold mb-2 text-gradient">
                  {stat.value}
                </div>
                <div className="text-gray-300">{stat.label}</div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
