# Assignment: Internet of Things (IoT)

Hardware and sensors are increasingly integrated into everyday products. As a web developer, understanding how to communicate with connected devices using lightweight protocols is a valuable skill.

In this assignment, you will build an end-to-end IoT pipeline: simulate a device, publish sensor data through MQTT, store and process data in your backend, and present it in a real-time web dashboard that can also send commands back to the device.

## Learning Outcomes

By completing this assignment, you will:
- Collect and stream real-time sensor data using MQTT.
- Design a basic architecture for IoT data ingestion and visualization.
- Store time-series data in a suitable database.
- Build a bi-directional dashboard for monitoring and control.

## Assignment Description

You will simulate an IoT device in [Wokwi](https://wokwi.com/). The simulated device should:
- Read values from a sensor (or sensors).
- Publish sensor data to an MQTT broker on a recurring interval.
- Subscribe to command topics and react to incoming control messages (for example, toggling an LED).

You will also build a dashboard interface that:
- Subscribes to sensor updates in real time.
- Visualizes current and/or historical values.
- Publishes command messages back to the device.

You are expected to implement persistence and realtime data handling using one of these mandatory implementation paths:
- **Path A (Custom app stack):** custom backend + custom dashboard UI.
- **Path C (Node-RED stack):** Node-RED flow + Node-RED dashboard UI.

## Minimum Requirements (Mandatory / G)

Your solution must include:
- A working Wokwi simulation.
- A data-processing layer that ingests sensor data from MQTT (custom backend or Node-RED flow).
- MQTT publish and subscribe flows (device -> dashboard/backend and dashboard -> device).
- A deployed dashboard UI (custom frontend or Node-RED dashboard).
- Persistent data storage in a database of your choice.
- A historical data access layer for dashboard initialization (custom API or Node-RED data flow).
- A short report documenting your implementation.

Wokwi setup:
- Use a starter project that is provided in Moodle
- Or build your own equivalent setup (MCU + sensor + LED).

## Recommended MQTT Topics and Payloads

Use your own topic namespace to avoid collisions. Replace `[student_id]` with your own identifier.

### Sensor Data (published by Wokwi)
- **Topic:** `lnu/iot/[student_id]/sensor`
- **Payload (JSON):**

```json
{
  "value": 45,
  "timestamp": 1710063386
}
```

### Device Commands (published by dashboard, subscribed by Wokwi)
- **Topic:** `lnu/iot/[student_id]/command/led`
- **Payload (JSON):**

```json
{
  "state": true
}
```

If you use additional sensors or controls, document all related topics and payload schemas in your report.

## Submission Report Template

Include the following sections in your report:

### 1) Project Links
- **Live Dashboard URL:** [https://energetic-reverence-production.up.railway.app/]
- **Wokwi Simulation URL:** [https://wokwi.com/projects/464825216338266113]
- **Repository URL:** [https://gitlab.lnu.se/1dv027/student/fa223ns/assignment-iot]
- **Demo URL:** [https://youtu.be/2OZGpBw1XGc]

### 2) Project Overview
Briefly describe:
- My project is an end-to-end IoT pipeline that simulates a temperature sensor device and visualizes the data (last 30 minutes) in a real-time web dashboard.
- The simulated hardware that I used was an ESP32 microcontroller that is connected to a DHT22 temperature sensor and a red LED light. The device is built and run in Wokwi, and every two seconds, the device reads the temperature from the DHT22 sensor and publishes it as an JSON payload to the MQTT broker.
- So with other words, the dashboard allows the user to monitor the current and historical temperature over the last 30 minutes. Besides that it also allows the user to remotely toggle the LED on the simulated device by sending command messages back to the device through the broker.

### 3) Architecture and Data Flow
The data flows through the system in the following way:

First the Wokwi device publishes sensor readings to the MQTT broker every two seconds. The Node.js backend then subscribes to the same broker, receives each message, appends a server-side timestamp, and stores it in the MongoDB database that is also hosted on Railway. When the dashboard then loads, it fetches the last 30 minutes of temperature data from the backend through a REST API call and shows it as a line chart. The dashboard also connects directly to the MQTT broker over WebSocket so it can receive live updates and append them to the chart in real-time. When the user then clicks on the LED control buttons, the dashboard publishes a command message to the broker, that the Wokwi device receives and uses to toggle the LED light.

<img src="Architecture.png" alt="Architecture" width="600">

### 4) Database Strategy
Document:
- **Database chosen:** MongoDB
- **Data model:** It is a single collection that is called `sensorreadings`, with the following schema:
  - `value` (Number) - Shows the temperature reading in Celsius.
  - `serverTimestamp` (Date) - Shows the time that the server received and stored the reading.
- **Time-series considerations:** The data is retrieved by filtering on `serverTimestamp` for readings within the last 30 minutes, and sorted in ascending order.

### 5) MQTT Topics and Payload Documentation
#### Sensor Data
- **Topic:** `lnu/iot/fa223ns/sensor`
- **Direction:** Wokwi --> MQTT Broker --> Backend
- **Payload:**
```json
{
  "value": 24.0,
  "timestamp": 42
}
```
#### LED Command
- **Topic:** `lnu/iot/fa223ns/command/led`
- **Direction:** Dashboard --> MQTT Broker --> Wokwi
- **Payload:** `state: true` turns the LED on, `state: false` turns the LED off.
```json
{
  "state": true
}
```

### 6) Reflection
Answer the following:
1. Which frontend technologies did you choose, and why?
The frontend technologies that I chose was Vanilla HTML, CSS, and JavaScript without any framework because I didn't want to add any unnecessary complexity for myself, I just wanted to focus on completing all of the mandatory issues. For the chart I used Chart.js that I also used in the WT assignment, and which also integrates well with JavaScript. Then for the real-time MQTT communication I used mqtt.js over WebSocket, and that is loaded via CDN.
2. How does handling real-time MQTT data over WebSockets differ from a standard REST API workflow?
If I have understood it right, with a REST API the client sends a request and have to wait for a response, so with other words the communication is initiated by the client. With MQTT over WebSocket on the other hand, the connections is persistent and the broker pushes the messages to the client as they arrive. The dashboard does not need to check the server for new data, instead it reacts to the incoming messages instantly.
3. What was the most challenging integration step (hardware, broker, backend, database, frontend), and how did you solve it?
The most challenging part for me was getting started with the hardware simulation because concepts like microcontrollers, sensors, and circuit wiring were completely new to me. Besides that I think it was also challenging to understand how to wire the ESP32 to the DHT22 and the LED in Wokwi, and writing the Arduino code to connect to the MQTT broker took also some attempts. I solved this by going through the course material for this assignment again, reading other documentation about IoT/Wokwi, and also asking Claude a little bit.

## Hand-in Instructions

Submit your work by creating a Merge Request targeting the `lnu/submit-branch`.

If you used additional repositories or external services, include links to them in your submission report.

## Grade Levels

- **G:** Complete all mandatory requirements in this README.
- **VG:** Complete all mandatory requirements **and** at least one optional VG extension.

### Grading Policy Mapping

- **Mandatory (G) mapping:** Equivalent to completing Issue 1-7 in `ISSUES.md`.
- **Issue 4 path rule:** You must complete either Path A (custom API) or Path C (Node-RED historical access), and document your chosen approach.
- **Optional (VG) mapping:** Equivalent to completing at least one of VG-A, VG-B, or VG-C in `ISSUES.md`.

For any VG extension, include:
- Security considerations (secrets handling, credentials, access restrictions).
- Evidence (screenshots/video/logs) and short technical reflection.

