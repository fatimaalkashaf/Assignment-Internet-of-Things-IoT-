import { MqttClient } from 'mqtt'
import { LED_TOPIC } from './config.js'

/**
 * Updates the LED status text in the UI.
 *
 * @param {boolean} isOn - Whether the LED is on or off.
 */
export const updateLedStatus = (isOn) => {
  const ledStatus = document.getElementById('ledStatus')
  ledStatus.textContent = isOn ? 'LED is ON' : 'LED is OFF'
  ledStatus.className = isOn
    ? 'led-control__status led-control__status--on'
    : 'led-control__status'
}

/**
 * Publishes an LED command to the MQTT broker.
 *
 * @param {object} mqttClient - The MQTT client instance.
 * @param {boolean} state - The wanted LED state.
 */
const publishLedCommand = (mqttClient, state) => {
  const payload = JSON.stringify({ state })
  mqttClient.publish(LED_TOPIC, payload)
  updateLedStatus(state)
}

/**
 * Sets up the LED control buttons with their click event listeners.
 *
 * @param {object} mqttClient - The MQTT client instance.
 */
export const initializeLedControls = (mqttClient) => {
  document.getElementById('ledOnButton').addEventListener('click', () => {
    publishLedCommand(mqttClient, true)
  })

  document.getElementById('ledOffButton').addEventListener('click', () => {
    publishLedCommand(mqttClient, false)
  })
}