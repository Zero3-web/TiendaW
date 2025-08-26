'use client'

import { motion } from 'framer-motion'
import { Shield, FileText, Clock, Mail } from 'lucide-react'

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-4">
            <FileText className="h-8 w-8 text-blue-600 mr-3" />
            <h1 className="text-4xl font-bold text-gray-900">
              Términos y Condiciones
            </h1>
          </div>
          <p className="text-xl text-gray-600">
            TechStore Perú - Última actualización: 26 de Agosto, 2025
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-xl p-8 space-y-8"
        >
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <Shield className="h-6 w-6 text-blue-600 mr-2" />
              1. Aceptación de los Términos
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Al acceder y utilizar TechStore Perú, usted acepta estar sujeto a estos términos y condiciones de uso. 
              Si no está de acuerdo con alguna parte de estos términos, no debe utilizar nuestro servicio.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Descripción del Servicio</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              TechStore Perú es una plataforma de comercio electrónico especializada en productos tecnológicos 
              dirigida exclusivamente al mercado peruano. Ofrecemos:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
              <li>Venta de productos tecnológicos nuevos y originales</li>
              <li>Entrega a nivel nacional en territorio peruano</li>
              <li>Soporte técnico especializado</li>
              <li>Garantía en todos nuestros productos</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Registro de Usuario</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Para realizar compras en nuestra plataforma, debe crear una cuenta proporcionando información veraz y actualizada:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
              <li>Nombre completo</li>
              <li>Dirección de correo electrónico válida</li>
              <li>Número de teléfono peruano</li>
              <li>Dirección de entrega en Perú</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Precios y Pagos</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Todos los precios están expresados en Soles Peruanos (S/) e incluyen IGV (18%):
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
              <li>Los precios pueden cambiar sin previo aviso</li>
              <li>Aceptamos tarjetas de crédito, débito y transferencias bancarias</li>
              <li>El pago debe completarse antes del envío</li>
              <li>Emitimos factura electrónica según normativa SUNAT</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Envíos y Entregas</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Realizamos entregas únicamente en territorio peruano:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
              <li>Lima Metropolitana: 24-48 horas</li>
              <li>Provincias: 3-7 días hábiles</li>
              <li>Envío gratuito en compras mayores a S/ 500</li>
              <li>Seguro incluido en todos los envíos</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Garantías y Devoluciones</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Todos nuestros productos cuentan con garantía según el Código de Protección al Consumidor:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
              <li>7 días para devolución sin uso</li>
              <li>30 días de garantía comercial mínima</li>
              <li>Garantía del fabricante según corresponda</li>
              <li>Libro de reclamaciones disponible</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Limitaciones de Responsabilidad</h2>
            <p className="text-gray-700 leading-relaxed">
              TechStore Perú no será responsable por daños indirectos, incidentales o consecuentes 
              que puedan resultar del uso de nuestros productos o servicios, excepto donde la ley peruana 
              establezca lo contrario.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Ley Aplicable</h2>
            <p className="text-gray-700 leading-relaxed">
              Estos términos se rigen por las leyes de la República del Perú. Cualquier disputa será 
              resuelta en los tribunales competentes de Lima, Perú.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <Mail className="h-6 w-6 text-blue-600 mr-2" />
              9. Contacto
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Para consultas sobre estos términos y condiciones, contáctenos en:
            </p>
            <div className="mt-4 bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-700"><strong>Email:</strong> legal@techstore.pe</p>
              <p className="text-gray-700"><strong>Teléfono:</strong> +51 1 234-5678</p>
              <p className="text-gray-700"><strong>Dirección:</strong> Av. Tecnología 123, San Isidro, Lima, Perú</p>
            </div>
          </section>

          <div className="border-t pt-6 mt-8">
            <p className="text-sm text-gray-500 flex items-center">
              <Clock className="h-4 w-4 mr-2" />
              Última actualización: 26 de Agosto, 2025
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
