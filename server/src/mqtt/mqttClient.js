import mqtt from 'mqtt'
import { SensorReading } from '../models/SensorReading.js'

const MQTT_BROKER_URL = 'mqtt://broker.emqx.io:1883'
const SENSOR_TOPIC = 'lnu/iot/fa223ns/sensor'
const LED_TOPIC = 'lnu/iot/fa223ns/command/led'

/**
 * Parses an incoming MQTT message payload.
 *
 * @param {Buffer} payload - The raw message buffer.
 * @returns {object|null} - The parsed JSON object or null if invalid.
 */
const parsePayload = (payload) => {
  try {
    return JSON.parse(payload.toString())
  } catch {
    console.error('Failed to parse MQTT payload:', payload.toString())
    return null
  }
}

/**
 * Stores a sensor reading in the database.
 *
 * @param {object} data - The parsed sensor data.
 * @param {number} data.value - The temperature value.
 */
const storeSensorReading = async (data) => {
  try {
    const reading = new SensorReading({
      value: data.value,
      serverTimestamp: new Date()
    })

    await reading.save()
    console.log(`Stored sensor reading: ${data.value}°C`)
  } catch (error) {
    console.error('Failed to store sensor reading:', error.message)
  }
}

/**
 * Handles the incoming MQTT messages.
 *
 * @param {string} topic - The topic that the message was received on.
 * @param {Buffer} payload - The raw message buffer.
 * @returns {Promise<void>}
 */
const onMessage = async (topic, payload) => {
  const data = parsePayload(payload)

  // Ignores the invalid payloads.
  if (!data) return

  if (topic === SENSOR_TOPIC) {
    await storeSensorReading(data)
  }
}

/**
 * Initializes the MQTT client, connects to the broker, and subscribes to the sensor topic.
 *
 * @returns {mqtt.MqttClient} - The connected MQTT client instance.
 */
export const initializeMqttClient = () => {
  const client = mqtt.connect(MQTT_BROKER_URL)

  client.on('connect', () => {
    console.log('Connected to MQTT broker')

    // Subscribes to the sensor data topic.
    client.subscribe(SENSOR_TOPIC, (error) => {
      if (error) {
        console.error('Failed to subscribe to sensor topic:', error.message)
      } else {
        console.log(`Subscribed to topic: ${SENSOR_TOPIC}`)
      }
    })
  })

  client.on('message', onMessage)

  client.on('error', (error) => {
    console.log('MQTT client error:', error.message)
  })

  return client
}