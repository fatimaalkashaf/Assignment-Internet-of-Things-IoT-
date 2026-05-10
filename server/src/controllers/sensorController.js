import { SensorReading } from '../models/SensorReading.js'

const THIRTY_MINUTES_IN_MS = 30 * 60 * 1000

/**
 * Retrieves the sensor readings from the last 30 minutes.
 *
 * @param {import('express').Request} req - The Express request object.
 * @param {import('express').Response} res - The Express response object.
 */
export const getSensorReadings = async (req, res) => {
  try {
    const thirtyMinutesAgo = new Date(Date.now() - THIRTY_MINUTES_IN_MS)

    // Fetches readings from the last 30 minutes, sorted by timestamp ascending.
    const readings = await SensorReading.find({
      serverTimestamp: { $gte: thirtyMinutesAgo }
    }).sort({ serverTimestamp: 1 })

    res.json(readings)
  } catch (error) {
    console.error('Failed to fetch sensor readings:', error.message)
    res.status(500).json({ error: 'Failed to fetch sensor readings' })
  }
}