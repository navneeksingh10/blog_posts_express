import 'dotenv/config'
import express from 'express'
import swaggerUi from 'swagger-ui-express'
import postRoutes from './routes/postRoutes.js'
import userRoutes from './routes/userRoutes.js'
import commentRoutes from './routes/commentRoutes.js'
import { errorHandler, notFound } from './middleware/errorHandler.js'
import { serverConfig } from './config/database.js'
import authRoutes from './routes/authRoutes.js'
import adminRoutes from './routes/adminRoutes.js'
import { specs } from './config/swagger.js'

const app = express()

// Middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Swagger Documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs, {
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'Blog API Documentation'
}))

// Routes
app.use('/posts', postRoutes)
app.use('/users', userRoutes)
app.use('/comments', commentRoutes)
app.use('/auth', authRoutes)
app.use('/admin', adminRoutes)

// Error handling middleware (must be last)
app.use(notFound)
app.use(errorHandler)

// Start server
const PORT = serverConfig.port
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
  console.log(`Database connected successfully!`)
  console.log(`Environment: ${serverConfig.nodeEnv}`)
}) 