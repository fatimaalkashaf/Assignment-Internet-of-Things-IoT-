import mongoose from 'mongoose'

/**
 * The schema for storing sensor reading from the IoT device.
 */
const sensorReadingSchema = new mongoose.Schema({
  // The temperature value received from the DHT22 sensor.
  value: {
    type: Number,
    required: true
  },

  // The timestamp when the reading was stored on the server.
  serverTimestamp: {
    type: Date,
    default: Date.now
  }
})

export const SensorReading = mongoose.model('SensorReading', sensorReadingSchema)