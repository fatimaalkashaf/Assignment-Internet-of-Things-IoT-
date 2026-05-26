/**
 * The API and MQTT configuration constants for the IoT dashboard.
 */
export const API_URL = 'https://energetic-reverence-production.up.railway.app/api/data'
export const MQTT_BROKER_URL = 'wss://broker.emqx.io:8084/mqtt'
export const SENSOR_TOPIC = 'lnu/iot/fa223ns/sensor'
export const LED_TOPIC = 'lnu/iot/fa223ns/command/led'
export const MAX_DATA_POINTS = 60