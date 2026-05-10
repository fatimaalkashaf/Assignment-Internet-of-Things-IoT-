import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { connectToDatabase } from './config/database.js'
import { initializeMqttClient } from './mqtt/mqttClient.js'
import sensorRoutes from './routes/sensorRoutes.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

// Middleware
app.use(cors())
app.use(express.json())

// Routes
app.use('/api', sensorRoutes)

/**
 * Starts the server by connecting to the database, initializing the MQTT client
 * and listening on the configured port.
 */
const startServer = async () => {
  await connectToDatabase()
  initializeMqttClient()

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
  })
}

startServer()