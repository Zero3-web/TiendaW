'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import Image from 'next/image'
import { Card } from '@/components/ui/card'

const testimonials = [
  {
    name: 'María González',
    role: 'Diseñadora UX',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b1f7?w=100&h=100&fit=crop&crop=face',
    text: 'Increíble calidad y servicio. Mi MacBook llegó perfectamente empacado y funcionando al 100%. Definitivamente volveré a comprar.',
    rating: 5
  },
  {
    name: 'Carlos Ruiz',
    role: 'Desarrollador Full Stack',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    text: 'El proceso de compra fue súper fácil y el envío fue muy rápido. El iPhone llegó en perfectas condiciones. Muy recomendado.',
    rating: 5
  },
  {
    name: 'Ana Martín',
    role: 'Content Creator',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    text: 'Los AirPods Pro que compré tienen una calidad de sonido excepcional. La atención al cliente también es excelente.',
    rating: 5
  }
]

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent">
            Lo que Dicen Nuestros Clientes
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Miles de clientes satisfechos avalan la calidad de nuestros productos y servicios
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="h-full"
            >
              <Card className="h-full p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-0 bg-white relative overflow-hidden">
                <div className="absolute top-4 right-4 text-blue-100">
                  <Quote className="h-8 w-8" />
                </div>
                
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                
                <p className="text-gray-700 mb-6 italic leading-relaxed">
                  &quot;{testimonial.text}&quot;
                </p>
                
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200 relative">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
