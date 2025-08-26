import Link from 'next/link'
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-white text-lg font-semibold">TechStore</h3>
            <p className="text-sm">
              Tu destino para la tecnología más avanzada. Productos de calidad
              con los mejores precios y servicio al cliente excepcional.
            </p>
            <div className="flex space-x-4">
              <Link 
                href="#" 
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </Link>
              <Link 
                href="#" 
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </Link>
              <Link 
                href="#" 
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-white text-lg font-semibold">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <Link 
                  href="/products" 
                  className="text-sm hover:text-white transition-colors"
                >
                  Productos
                </Link>
              </li>
              <li>
                <Link 
                  href="/categories" 
                  className="text-sm hover:text-white transition-colors"
                >
                  Categorías
                </Link>
              </li>
              <li>
                <Link 
                  href="/about" 
                  className="text-sm hover:text-white transition-colors"
                >
                  Nosotros
                </Link>
              </li>
              <li>
                <Link 
                  href="/contact" 
                  className="text-sm hover:text-white transition-colors"
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="space-y-4">
            <h3 className="text-white text-lg font-semibold">Atención al Cliente</h3>
            <ul className="space-y-2">
              <li>
                <Link 
                  href="/help" 
                  className="text-sm hover:text-white transition-colors"
                >
                  Centro de Ayuda
                </Link>
              </li>
              <li>
                <Link 
                  href="/shipping" 
                  className="text-sm hover:text-white transition-colors"
                >
                  Envíos y Devoluciones
                </Link>
              </li>
              <li>
                <Link 
                  href="/warranty" 
                  className="text-sm hover:text-white transition-colors"
                >
                  Garantías
                </Link>
              </li>
              <li>
                <Link 
                  href="/faq" 
                  className="text-sm hover:text-white transition-colors"
                >
                  Preguntas Frecuentes
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-white text-lg font-semibold">Contacto</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-gray-400" />
                <span className="text-sm">info@techstore.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-gray-400" />
                <span className="text-sm">+51 999 888 777</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-gray-400" />
                <span className="text-sm">
                  Lima, Perú
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <div className="text-sm">
              © {currentYear} TechStore. Todos los derechos reservados.
            </div>
            <div className="flex space-x-6 text-sm">
              <Link 
                href="/privacy" 
                className="hover:text-white transition-colors"
              >
                Política de Privacidad
              </Link>
              <Link 
                href="/terms" 
                className="hover:text-white transition-colors"
              >
                Términos y Condiciones
              </Link>
              <Link 
                href="/cookies" 
                className="hover:text-white transition-colors"
              >
                Política de Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
