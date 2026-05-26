import { API_URL, MAX_DATA_POINTS } from './config.js'

/**
 * Formats a timestamp into a readable time string.
 *
 * @param {string} timestamp - The ISO timestamp string.
 * @returns {string} - The formatted time string (HH:MM:SS).
 */
const formatTime  = (timestamp) => {
  return new Date(timestamp).toLocaleTimeString()
}

/**
 * Initializes the Chart.js temperature chart.
 *
 * @returns {Chart} - The created chart instance.
 */
export const initializeChart = () => {
  const ctx = document.getElementById('temperatureChart').getContext('2d')

  return new Chart(ctx, {
    type: 'line',
    data: {
      labels: [],
      datasets: [{
        label: 'Temperature (°C)',
        data: [],
        borderColor: '#e74c3c',
        backgroundColor: 'rgba(231, 76, 60, 0.1)',
        borderWidth: 2,
        tension: 0.3,
        fill: true
      }]
    },
    options: {
      responsive: true,
      scales: {
        x: {
          ticks: {
            maxTicksLimit: 10
          }
        },
        y: {
          beginAtZero: false
        }
      }
    }
  })
}

/**
 * Adds a new data point to the chart.
 * Removes the oldest point if the maximum number of points is exceeded.
 *
 * @param {Chart} chart - The chart instance.
 * @param {string} timestamp - The timestamp for the data point.
 * @param {number} value - The temperature value.
 */
export const addDataPoint = (chart, timestamp, value) => {
  document.getElementById('noDataMessage').style.display = 'none'

  chart.data.labels.push(formatTime(timestamp))
  chart.data.datasets[0].data.push(value)

  // Removes the oldest data point if the limit is exceeded.
  if (chart.data.labels.length > MAX_DATA_POINTS) {
    chart.data.labels.shift()
    chart.data.datasets[0].data.shift()
  }

  chart.update()
}

/**
 * Fetches the historical sensor data from the REST API.
 * Populates the chart on page load.
 *
 * @param {Chart} chart - The chart instance.
 */
export const loadHistoricalData = async (chart) => {
  try {
    const response = await fetch(API_URL)
    const readings = await response.json()

    const noDataMessage = document.getElementById('noDataMessage')

    if (readings.length === 0) {
      noDataMessage.style.display = 'block'
    } else {
      noDataMessage.style.display = 'none'
      readings.forEach((reading) => {
        addDataPoint(chart, reading.serverTimestamp, reading.value)
      })
    }
  } catch (error) {
    console.error('Failed to load historical data:', error.message)
  }
}