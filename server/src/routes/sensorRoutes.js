import express from 'express'
import { getSensorReadings } from '../controllers/sensorController.js'

const router = express.Router()

/**
 * Retrieves the sensor reading from the last 30 minutes.
 * Returns an array of sensor readings with value and timestamp.
 */
router.get('/data', getSensorReadings)

export default router