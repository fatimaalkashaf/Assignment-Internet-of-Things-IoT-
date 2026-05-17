import { MQTT_BROKER_URL, SENSOR_TOPIC } from './config.js'
import { addDataPoint } from './chart.js'
import { initializeLedControls } from './led.js'
import mqtt from 'mqtt'

/**
 * Handles the incoming MQTT sensor messages and updates the chart.
 *
 * @param {Chart} chart - The chart instance.
 * @param {Buffer} message - The raw MQTT message.
 */
const onSensorMessage = (chart, message) => {
  const data = JSON.parse(message.toString())
  addDataPoint(chart, new Date().toISOString(), data.value)
}

/**
 * Initializes the MQTT client, subscribes to the sensor topic and sets up LED controls.
 *
 * @param {Chart} chart - The chart instance.
 */
export const initializeMqttClient = (chart) => {
  const client = mqtt.connect(MQTT_BROKER_URL)

  client.on('connect', () => {
    console.log('Connected to MQTT broker')
    client.subscribe(SENSOR_TOPIC)
  })

  client.on('message', (topic, message) => {
    if (topic === SENSOR_TOPIC) {
      onSensorMessage(chart, message)
    }
  })

  client.on('error', (error) => {
    console.error('MQTT error:', error.message)
  })

  initializeLedControls(client)
}