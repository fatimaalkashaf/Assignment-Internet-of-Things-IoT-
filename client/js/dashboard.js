import { API_URL } from './config.js'
import { initializeChart, loadHistoricalData } from './chart.js'
import { initializeMqttClient } from './mqtt.js'

/**
 * The main entry point that initializes the chart, loads historical data,
 * and sets up the MQTT client.
 */
const init = async () => {
  const chart = initializeChart()
  await loadHistoricalData(chart, API_URL)
  initializeMqttClient(chart)
}

init()