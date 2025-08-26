'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { ArrowLeft, CreditCard, Truck, Shield, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useCartStore } from '@/store/cartStore'

interface FormData {
  email: string
  firstName: string
  lastName: string
  address: string
  city: string
  zipCode: string
  country: string
  cardNumber: string
  expiryDate: string
  cvv: string
  cardName: string
}

export default function CheckoutPage() {
  const router = useRouter()
  const { items, getTotalPrice, clearCart } = useCartStore()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState<FormData>({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    zipCode: '',
    country: 'Perú',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: ''
  })
  const [errors, setErrors] = useState<Partial<FormData>>({})
  const [isProcessing, setIsProcessing] = useState(false)

  // Si no hay items, redirigir al carrito
  if (items.length === 0) {
    router.push('/cart')
    return null
  }

  const subtotal = getTotalPrice()
  const shipping = subtotal > 400 ? 0 : 25 // Envío gratis sobre S/ 400
  const tax = subtotal * 0.18 // 18% IGV en Perú
  const total = subtotal + shipping + tax

  const validateStep = (stepNumber: number) => {
    const newErrors: Partial<FormData> = {}

    if (stepNumber === 1) {
      if (!formData.email) newErrors.email = 'Email requerido'
      if (!formData.firstName) newErrors.firstName = 'Nombre requerido'
      if (!formData.lastName) newErrors.lastName = 'Apellido requerido'
      if (!formData.address) newErrors.address = 'Dirección requerida'
      if (!formData.city) newErrors.city = 'Ciudad requerida'
      if (!formData.zipCode) newErrors.zipCode = 'Código postal requerido'
    }

    if (stepNumber === 2) {
      if (!formData.cardNumber) newErrors.cardNumber = 'Número de tarjeta requerido'
      if (!formData.expiryDate) newErrors.expiryDate = 'Fecha de vencimiento requerida'
      if (!formData.cvv) newErrors.cvv = 'CVV requerido'
      if (!formData.cardName) newErrors.cardName = 'Nombre en la tarjeta requerido'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  const handleNextStep = () => {
    if (validateStep(step)) {
      setStep(step + 1)
    }
  }

  const handleSubmit = async () => {
    if (!validateStep(2)) return

    setIsProcessing(true)
    
    // Simular procesamiento de pago
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    clearCart()
    setStep(3)
    setIsProcessing(false)
  }

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center mb-8">
      {[1, 2, 3].map((stepNumber) => (
        <div key={stepNumber} className="flex items-center">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
            step >= stepNumber 
              ? 'bg-blue-600 text-white' 
              : 'bg-gray-200 text-gray-600'
          }`}>
            {step > stepNumber ? (
              <CheckCircle className="h-4 w-4" />
            ) : (
              stepNumber
            )}
          </div>
          {stepNumber < 3 && (
            <div className={`w-16 h-0.5 mx-2 ${
              step > stepNumber ? 'bg-blue-600' : 'bg-gray-200'
            }`} />
          )}
        </div>
      ))}
    </div>
  )

  const renderShippingForm = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Truck className="h-5 w-5 mr-2" />
            Información de Envío
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.email ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="tu@email.com"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Nombre</label>
              <input
                type="text"
                value={formData.firstName}
                onChange={(e) => handleInputChange('firstName', e.target.value)}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  errors.firstName ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.firstName && (
                <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Apellido</label>
              <input
                type="text"
                value={formData.lastName}
                onChange={(e) => handleInputChange('lastName', e.target.value)}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  errors.lastName ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.lastName && (
                <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Dirección</label>
            <input
              type="text"
              value={formData.address}
              onChange={(e) => handleInputChange('address', e.target.value)}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.address ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Calle, número, piso..."
            />
            {errors.address && (
              <p className="text-red-500 text-sm mt-1">{errors.address}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Ciudad</label>
              <input
                type="text"
                value={formData.city}
                onChange={(e) => handleInputChange('city', e.target.value)}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  errors.city ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.city && (
                <p className="text-red-500 text-sm mt-1">{errors.city}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Código Postal</label>
              <input
                type="text"
                value={formData.zipCode}
                onChange={(e) => handleInputChange('zipCode', e.target.value)}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  errors.zipCode ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.zipCode && (
                <p className="text-red-500 text-sm mt-1">{errors.zipCode}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">País</label>
            <select
              value={formData.country}
              onChange={(e) => handleInputChange('country', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="Perú">Perú</option>
            </select>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )

  const renderPaymentForm = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <CreditCard className="h-5 w-5 mr-2" />
            Información de Pago
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Número de Tarjeta</label>
            <input
              type="text"
              value={formData.cardNumber}
              onChange={(e) => handleInputChange('cardNumber', e.target.value)}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.cardNumber ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="1234 5678 9012 3456"
              maxLength={19}
            />
            {errors.cardNumber && (
              <p className="text-red-500 text-sm mt-1">{errors.cardNumber}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Fecha de Vencimiento</label>
              <input
                type="text"
                value={formData.expiryDate}
                onChange={(e) => handleInputChange('expiryDate', e.target.value)}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  errors.expiryDate ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="MM/YY"
                maxLength={5}
              />
              {errors.expiryDate && (
                <p className="text-red-500 text-sm mt-1">{errors.expiryDate}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">CVV</label>
              <input
                type="text"
                value={formData.cvv}
                onChange={(e) => handleInputChange('cvv', e.target.value)}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  errors.cvv ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="123"
                maxLength={3}
              />
              {errors.cvv && (
                <p className="text-red-500 text-sm mt-1">{errors.cvv}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Nombre en la Tarjeta</label>
            <input
              type="text"
              value={formData.cardName}
              onChange={(e) => handleInputChange('cardName', e.target.value)}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.cardName ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Como aparece en la tarjeta"
            />
            {errors.cardName && (
              <p className="text-red-500 text-sm mt-1">{errors.cardName}</p>
            )}
          </div>

          <div className="bg-blue-50 p-4 rounded-lg flex items-start">
            <Shield className="h-5 w-5 text-blue-600 mr-2 mt-0.5" />
            <div className="text-sm text-blue-800">
              <p className="font-medium">Pago Seguro</p>
              <p>Tu información está protegida con encriptación SSL de 256 bits.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )

  const renderConfirmation = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center"
    >
      <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
        <CheckCircle className="h-8 w-8 text-green-600" />
      </div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">¡Pedido Confirmado!</h2>
      <p className="text-gray-600 mb-6">
        Hemos recibido tu pedido y comenzaremos a procesarlo pronto.
      </p>
      <div className="bg-gray-50 rounded-lg p-6 mb-6">
        <p className="text-sm text-gray-600 mb-2">Número de pedido</p>
        <p className="text-xl font-mono font-bold">#ORD-{Date.now().toString().slice(-6)}</p>
      </div>
      <div className="space-y-3">
        <Button onClick={() => router.push('/')} className="w-full">
          Continuar Comprando
        </Button>
        <Button variant="outline" onClick={() => router.push('/products')} className="w-full">
          Ver Más Productos
        </Button>
      </div>
    </motion.div>
  )

  const renderOrderSummary = () => (
    <Card className="sticky top-24">
      <CardHeader>
        <CardTitle>Resumen del Pedido</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {items.map((item) => (
          <div key={item.id} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
            <div className="flex-1">
              <p className="text-sm font-medium">{item.name}</p>
              <p className="text-xs text-gray-500">Cantidad: {item.quantity}</p>
            </div>
            <div className="text-sm font-medium">
              S/ {(item.price * item.quantity).toLocaleString()}
            </div>
          </div>
        ))}
        
        <div className="space-y-2 pt-4 border-t">
          <div className="flex justify-between text-sm">
            <span>Subtotal</span>
            <span>S/ {subtotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Envío</span>
            <span>{shipping === 0 ? 'Gratis' : `S/ ${shipping.toLocaleString()}`}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>IGV (18%)</span>
            <span>S/ {tax.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-lg font-bold pt-2 border-t">
            <span>Total</span>
            <span>S/ {total.toLocaleString()}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        {step < 3 && (
          <Button
            variant="ghost"
            onClick={() => step === 1 ? router.push('/cart') : setStep(step - 1)}
            className="mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            {step === 1 ? 'Volver al carrito' : 'Volver'}
          </Button>
        )}
        
        <h1 className="text-3xl md:text-4xl font-bold">
          {step === 3 ? 'Pedido Confirmado' : 'Finalizar Compra'}
        </h1>
      </motion.div>

      {step < 3 && renderStepIndicator()}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {step === 1 && renderShippingForm()}
          {step === 2 && renderPaymentForm()}
          {step === 3 && renderConfirmation()}
        </div>

        {/* Order Summary */}
        {step < 3 && (
          <div className="lg:col-span-1">
            {renderOrderSummary()}
          </div>
        )}
      </div>

      {/* Action Buttons */}
      {step < 3 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-8 flex justify-between"
        >
          <div></div>
          <div className="space-x-4">
            {step === 1 && (
              <Button onClick={handleNextStep} size="lg">
                Continuar al Pago
              </Button>
            )}
            {step === 2 && (
              <Button
                onClick={handleSubmit}
                disabled={isProcessing}
                size="lg"
                className="min-w-[160px]"
              >
                {isProcessing ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Procesando...
                  </div>
                ) : (
                  `Pagar S/ ${total.toLocaleString()}`
                )}
              </Button>
            )}
          </div>
        </motion.div>
      )}
    </div>
  )
}
