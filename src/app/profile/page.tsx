'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  User, 
  MapPin, 
  Heart, 
  ShoppingBag, 
  Settings, 
  Bell,
  CreditCard,
  Shield,
  Eye,
  EyeOff,
  Edit,
  Trash2,
  Plus,
  History
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuthStore } from '@/store/authStore'
import { useWishlistStore } from '@/store/wishlistStore'
import { useCartStore } from '@/store/cartStore'
import { useBrowsingHistoryStore } from '@/store/browsingHistoryStore'
import { Badge } from '@/components/ui/Badge'

const tabs = [
  { id: 'profile', name: 'Perfil', icon: User },
  { id: 'addresses', name: 'Direcciones', icon: MapPin },
  { id: 'history', name: 'Historial', icon: History },
  { id: 'wishlist', name: 'Favoritos', icon: Heart },
  { id: 'orders', name: 'Pedidos', icon: ShoppingBag },
  { id: 'settings', name: 'Configuración', icon: Settings }
]

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState('profile')
  const [editingProfile, setEditingProfile] = useState(false)
  const [editingAddress, setEditingAddress] = useState<string | null>(null)
  const [showAddAddress, setShowAddAddress] = useState(false)
  
  const { user, updateProfile, addAddress, updateAddress, deleteAddress, setDefaultAddress } = useAuthStore()
  const { items: wishlistItems, removeFromWishlist } = useWishlistStore()
  const { addItem } = useCartStore()
  const { history, clearHistory, removeFromHistory } = useBrowsingHistoryStore()

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card>
          <CardContent className="p-6">
            <p className="text-center">Debes iniciar sesión para ver tu perfil.</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  const ProfileTab = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Información Personal</CardTitle>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setEditingProfile(!editingProfile)}
          >
            <Edit className="h-4 w-4 mr-2" />
            {editingProfile ? 'Cancelar' : 'Editar'}
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h3 className="text-xl font-semibold">{user.name}</h3>
              <p className="text-gray-600">{user.email}</p>
              <Badge variant="success">
                {user.role === 'admin' ? 'Administrador' : 'Usuario'}
              </Badge>
            </div>
          </div>

          {editingProfile && (
            <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Nombre</label>
                <input
                  type="text"
                  defaultValue={user.name}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  onChange={(e) => updateProfile({ name: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                  type="email"
                  defaultValue={user.email}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  onChange={(e) => updateProfile({ email: e.target.value })}
                />
              </div>
            </form>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Estadísticas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">12</div>
              <div className="text-sm text-gray-600">Pedidos Realizados</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">{wishlistItems.length}</div>
              <div className="text-sm text-gray-600">Productos Favoritos</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">{history.length}</div>
              <div className="text-sm text-gray-600">Productos Vistos</div>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <div className="text-2xl font-bold text-orange-600">S/ 2,450</div>
              <div className="text-sm text-gray-600">Total Gastado</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )

  const AddressesTab = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Mis Direcciones</h2>
        <Button onClick={() => setShowAddAddress(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Agregar Dirección
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {user.addresses.map((address) => (
          <Card key={address.id} className={address.isDefault ? 'ring-2 ring-blue-500' : ''}>
            <CardContent className="p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold">{address.name}</h3>
                {address.isDefault && (
                  <Badge variant="success">Por Defecto</Badge>
                )}
              </div>
              <p className="text-sm text-gray-600">
                {address.street}<br />
                {address.city}, {address.zipCode}<br />
                {address.country}
              </p>
              <div className="flex space-x-2 mt-4">
                {!address.isDefault && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setDefaultAddress(address.id)}
                  >
                    Hacer por defecto
                  </Button>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setEditingAddress(address.id)}
                >
                  <Edit className="h-3 w-3" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => deleteAddress(address.id)}
                  className="text-red-600 hover:text-red-700"
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </motion.div>
  )

  const HistoryTab = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Historial de Navegación ({history.length})</h2>
        {history.length > 0 && (
          <Button
            variant="outline"
            onClick={clearHistory}
            className="text-red-600 hover:text-red-700"
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Limpiar Historial
          </Button>
        )}
      </div>
      
      {history.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center">
            <History className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No has visitado ningún producto aún.</p>
            <p className="text-sm text-gray-500 mt-2">
              Tu historial de navegación aparecerá aquí conforme explores productos.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {history.map((item) => (
            <Card key={`${item.product.id}-${item.viewedAt}`}>
              <CardContent className="p-4">
                <img 
                  src={item.product.image} 
                  alt={item.product.name}
                  className="w-full h-32 object-cover rounded-lg mb-3"
                />
                <h3 className="font-semibold text-sm mb-2">{item.product.name}</h3>
                <p className="text-blue-600 font-bold mb-2">S/ {item.product.price.toLocaleString()}</p>
                <p className="text-xs text-gray-500 mb-3">
                  Visto {new Date(item.viewedAt).toLocaleDateString('es-PE', {
                    day: 'numeric',
                    month: 'short',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
                <div className="flex space-x-2">
                  <Button
                    size="sm"
                    onClick={() => addItem(item.product)}
                    className="flex-1"
                  >
                    <ShoppingBag className="h-3 w-3 mr-1" />
                    Al Carrito
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => removeFromHistory(item.product.id)}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </motion.div>
  )

  const WishlistTab = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <h2 className="text-xl font-semibold">Mis Favoritos ({wishlistItems.length})</h2>
      
      {wishlistItems.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center">
            <Heart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No tienes productos favoritos aún.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {wishlistItems.map((item) => (
            <Card key={item.id}>
              <CardContent className="p-4">
                <img 
                  src={item.product.image} 
                  alt={item.product.name}
                  className="w-full h-32 object-cover rounded-lg mb-3"
                />
                <h3 className="font-semibold text-sm mb-2">{item.product.name}</h3>
                <p className="text-blue-600 font-bold mb-3">S/ {item.product.price.toLocaleString()}</p>
                <div className="flex space-x-2">
                  <Button
                    size="sm"
                    onClick={() => {
                      addItem(item.product)
                      removeFromWishlist(item.product.id)
                    }}
                    className="flex-1"
                  >
                    <ShoppingBag className="h-3 w-3 mr-1" />
                    Al Carrito
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => removeFromWishlist(item.product.id)}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </motion.div>
  )

  const OrdersTab = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <h2 className="text-xl font-semibold">Mis Pedidos</h2>
      
      {/* Mock orders */}
      <div className="space-y-4">
        {[1, 2, 3].map((order) => (
          <Card key={order}>
            <CardContent className="p-4">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-semibold">Pedido #ORD-{String(order).padStart(6, '0')}</h3>
                  <p className="text-sm text-gray-600">Realizado el 15 de Agosto, 2024</p>
                </div>
                <Badge variant={order === 1 ? 'success' : order === 2 ? 'warning' : 'default'}>
                  {order === 1 ? 'Entregado' : order === 2 ? 'En tránsito' : 'Procesando'}
                </Badge>
              </div>
              <div className="flex justify-between items-center">
                <p className="text-lg font-bold">S/ {(order * 580).toLocaleString()}</p>
                <Button variant="outline" size="sm">
                  Ver Detalles
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </motion.div>
  )

  const SettingsTab = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <h2 className="text-xl font-semibold">Configuración</h2>
      
      <Card>
        <CardHeader>
          <CardTitle>Preferencias</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Tema</label>
            <select 
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              value={user.preferences.theme}
              onChange={(e) => updateProfile({ 
                preferences: { 
                  ...user.preferences, 
                  theme: e.target.value as 'light' | 'dark' 
                }
              })}
            >
              <option value="light">Claro</option>
              <option value="dark">Oscuro</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Moneda</label>
            <select 
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              value={user.preferences.currency}
              onChange={(e) => updateProfile({ 
                preferences: { 
                  ...user.preferences, 
                  currency: e.target.value as 'PEN' | 'USD' 
                }
              })}
            >
              <option value="PEN">Sol Peruano (S/)</option>
              <option value="USD">Dólar ($)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Idioma</label>
            <select 
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              value={user.preferences.language}
              onChange={(e) => updateProfile({ 
                preferences: { 
                  ...user.preferences, 
                  language: e.target.value as 'es' | 'en' 
                }
              })}
            >
              <option value="es">Español</option>
              <option value="en">English</option>
            </select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notificaciones</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Ofertas y promociones</p>
              <p className="text-sm text-gray-600">Recibe notificaciones sobre descuentos</p>
            </div>
            <input type="checkbox" defaultChecked className="toggle" />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Actualizaciones de pedidos</p>
              <p className="text-sm text-gray-600">Estado de tus envíos</p>
            </div>
            <input type="checkbox" defaultChecked className="toggle" />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )

  const renderContent = () => {
    switch (activeTab) {
      case 'profile': return <ProfileTab />
      case 'addresses': return <AddressesTab />
      case 'history': return <HistoryTab />
      case 'wishlist': return <WishlistTab />
      case 'orders': return <OrdersTab />
      case 'settings': return <SettingsTab />
      default: return <ProfileTab />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900">Mi Cuenta</h1>
          <p className="text-gray-600">Gestiona tu perfil y preferencias</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-0">
                <nav className="space-y-1">
                  {tabs.map((tab) => {
                    const Icon = tab.icon
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`w-full flex items-center px-4 py-3 text-left text-sm font-medium rounded-none first:rounded-t-lg last:rounded-b-lg transition-colors ${
                          activeTab === tab.id
                            ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                        }`}
                      >
                        <Icon className="h-5 w-5 mr-3" />
                        {tab.name}
                        {tab.id === 'wishlist' && wishlistItems.length > 0 && (
                          <Badge variant="secondary" className="ml-auto">
                            {wishlistItems.length}
                          </Badge>
                        )}
                        {tab.id === 'history' && history.length > 0 && (
                          <Badge variant="secondary" className="ml-auto">
                            {history.length}
                          </Badge>
                        )}
                      </button>
                    )
                  })}
                </nav>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  )
}
