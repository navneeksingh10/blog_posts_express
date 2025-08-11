import 'dotenv/config'

export const databaseConfig = {
  url: process.env.DATABASE_URL,
  // Add other database configuration options here if needed
}

export const serverConfig = {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || 'development'
} 