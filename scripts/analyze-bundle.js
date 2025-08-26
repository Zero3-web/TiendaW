#!/usr/bin/env node

// Script para analizar el bundle de Next.js
const { execSync } = require('child_process')
const path = require('path')

console.log('🔍 Analizando bundle de la aplicación...')

try {
  // Instalar webpack-bundle-analyzer si no está instalado
  console.log('📦 Verificando dependencias...')
  execSync('npm list webpack-bundle-analyzer', { stdio: 'ignore' })
} catch (error) {
  console.log('📦 Instalando webpack-bundle-analyzer...')
  execSync('npm install --save-dev webpack-bundle-analyzer', { stdio: 'inherit' })
}

// Configurar variables de entorno
process.env.ANALYZE = 'true'
process.env.NODE_ENV = 'production'

console.log('🏗️  Construyendo aplicación para análisis...')

try {
  // Ejecutar build con análisis
  execSync('npm run build', { stdio: 'inherit' })
  
  console.log('\n✅ Análisis completado!')
  console.log('📊 El reporte se abrirá automáticamente en tu navegador')
  console.log('🔗 Si no se abre, visita: http://localhost:3001')
  
} catch (error) {
  console.error('❌ Error durante el análisis:', error.message)
  process.exit(1)
}
