'use client'

import { motion } from 'framer-motion'
import { Shield, Lock, Eye, UserCheck, Database, Globe } from 'lucide-react'

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-4">
            <Shield className="h-8 w-8 text-green-600 mr-3" />
            <h1 className="text-4xl font-bold text-gray-900">
              Política de Privacidad
            </h1>
          </div>
          <p className="text-xl text-gray-600">
            TechStore Perú - Protección de datos personales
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
              <Lock className="h-6 w-6 text-green-600 mr-2" />
              1. Compromiso con la Privacidad
            </h2>
            <p className="text-gray-700 leading-relaxed">
              En TechStore Perú, nos comprometemos a proteger la privacidad y seguridad de los datos personales 
              de nuestros usuarios, cumpliendo con la Ley de Protección de Datos Personales del Perú (Ley N° 29733) 
              y su reglamento.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <Database className="h-6 w-6 text-green-600 mr-2" />
              2. Información que Recopilamos
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Recopilamos la siguiente información personal:
            </p>
            
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Información de Registro:</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>Nombre completo</li>
                  <li>Correo electrónico</li>
                  <li>Número de teléfono</li>
                  <li>Dirección de entrega</li>
                </ul>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Información de Compra:</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>Historial de pedidos</li>
                  <li>Preferencias de productos</li>
                  <li>Información de pago (tokenizada)</li>
                  <li>Direcciones de facturación y envío</li>
                </ul>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Información Técnica:</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>Dirección IP</li>
                  <li>Tipo de navegador</li>
                  <li>Páginas visitadas</li>
                  <li>Tiempo de navegación</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <Eye className="h-6 w-6 text-green-600 mr-2" />
              3. Uso de la Información
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Utilizamos su información personal para:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
              <li>Procesar y entregar sus pedidos</li>
              <li>Comunicarnos sobre el estado de sus compras</li>
              <li>Proporcionar atención al cliente</li>
              <li>Personalizar su experiencia de compra</li>
              <li>Enviar ofertas y promociones (con su consentimiento)</li>
              <li>Cumplir con obligaciones legales y tributarias</li>
              <li>Prevenir fraudes y garantizar la seguridad</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <UserCheck className="h-6 w-6 text-green-600 mr-2" />
              4. Sus Derechos
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Según la legislación peruana, usted tiene derecho a:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="font-semibold text-green-900 mb-2">Derechos de Acceso:</h3>
                <ul className="text-green-800 space-y-1 text-sm">
                  <li>• Conocer qué datos tenemos</li>
                  <li>• Solicitar copias de su información</li>
                  <li>• Verificar el uso de sus datos</li>
                </ul>
              </div>
              
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-blue-900 mb-2">Derechos de Control:</h3>
                <ul className="text-blue-800 space-y-1 text-sm">
                  <li>• Actualizar información incorrecta</li>
                  <li>• Cancelar su cuenta</li>
                  <li>• Oponerse al procesamiento</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Seguridad de Datos</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Implementamos medidas de seguridad técnicas y organizativas para proteger sus datos:
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <Lock className="h-8 w-8 text-gray-600 mx-auto mb-2" />
                <h3 className="font-semibold text-gray-900">Cifrado SSL</h3>
                <p className="text-sm text-gray-600">Todas las comunicaciones encriptadas</p>
              </div>
              
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <Shield className="h-8 w-8 text-gray-600 mx-auto mb-2" />
                <h3 className="font-semibold text-gray-900">Acceso Limitado</h3>
                <p className="text-sm text-gray-600">Solo personal autorizado</p>
              </div>
              
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <Database className="h-8 w-8 text-gray-600 mx-auto mb-2" />
                <h3 className="font-semibold text-gray-900">Respaldos</h3>
                <p className="text-sm text-gray-600">Copias de seguridad regulares</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Cookies y Tecnologías Similares</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Utilizamos cookies para mejorar su experiencia:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
              <li><strong>Cookies esenciales:</strong> Necesarias para el funcionamiento del sitio</li>
              <li><strong>Cookies de preferencias:</strong> Recordar sus configuraciones</li>
              <li><strong>Cookies analíticas:</strong> Entender cómo usa nuestro sitio</li>
              <li><strong>Cookies de marketing:</strong> Personalizar anuncios (con su consentimiento)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <Globe className="h-6 w-6 text-green-600 mr-2" />
              7. Transferencias Internacionales
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Algunos de nuestros proveedores de servicios pueden estar ubicados fuera del Perú. 
              En estos casos, garantizamos que se mantengan niveles adecuados de protección de datos 
              mediante contratos específicos y cláusulas de protección.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Retención de Datos</h2>
            <p className="text-gray-700 leading-relaxed">
              Conservamos sus datos personales únicamente durante el tiempo necesario para los fines 
              establecidos en esta política o según lo requiera la legislación peruana:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mt-4">
              <li>Datos de cuenta: Hasta la cancelación de la cuenta</li>
              <li>Datos de transacciones: 10 años (requisito tributario)</li>
              <li>Datos de marketing: Hasta que retire su consentimiento</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Contacto y Ejercicio de Derechos</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Para ejercer sus derechos o hacer consultas sobre esta política:
            </p>
            <div className="bg-green-50 p-6 rounded-lg">
              <p className="text-gray-700 mb-2"><strong>Oficial de Protección de Datos:</strong></p>
              <p className="text-gray-700"><strong>Email:</strong> privacidad@techstore.pe</p>
              <p className="text-gray-700"><strong>Teléfono:</strong> +51 1 234-5678</p>
              <p className="text-gray-700"><strong>Dirección:</strong> Av. Tecnología 123, San Isidro, Lima, Perú</p>
              <p className="text-gray-700 mt-3 text-sm">
                <strong>Tiempo de respuesta:</strong> Máximo 10 días hábiles
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Cambios en esta Política</h2>
            <p className="text-gray-700 leading-relaxed">
              Podemos actualizar esta política ocasionalmente. Los cambios importantes serán 
              notificados por correo electrónico y en nuestro sitio web. Le recomendamos revisar 
              esta página periódicamente.
            </p>
          </section>

          <div className="border-t pt-6 mt-8">
            <p className="text-sm text-gray-500">
              Esta política es efectiva desde el 26 de Agosto, 2025 y cumple con la 
              Ley N° 29733 de Protección de Datos Personales del Perú.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
