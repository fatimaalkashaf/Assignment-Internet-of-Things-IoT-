import mongoose from 'mongoose'

/**
 * Connects to MongoDB by using the connection string from the environment variables.
 * Exits the process if the connection fails.
 */
export const connectToDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('Connected to MongoDB')
  } catch (error) {
    console.error('Failed to connect to MongoDB:', error.message)
    process.exit(1)
  }
}