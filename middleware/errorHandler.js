// Global error handling middleware
export const errorHandler = (err, req, res, next) => {
  console.error('Error:', err)
  
  // Prisma errors
  if (err.code === 'P2002') {
    return res.status(409).json({
      success: false,
      message: 'Resource already exists'
    })
  }
  
  if (err.code === 'P2025') {
    return res.status(404).json({
      success: false,
      message: 'Resource not found'
    })
  }
  
  // Default error response
  res.status(500).json({
    success: false,
    message: 'Internal server error'
  })
}

// 404 handler for undefined routes
export const notFound = (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`
  })
} 