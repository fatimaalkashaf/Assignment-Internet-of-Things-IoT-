#include <WiFi.h>
#include <PubSubClient.h>
#include <DHT.h>

// Pin definitions
#define DHT_PIN 15
#define LED_PIN 2
#define DHT_TYPE DHT22

// WiFi credentials (Wokwi simulated network)
const char* WIFI_SSID = "Wokwi-GUEST";
const char* WIFI_PASSWORD = "";

// MQTT broker settings
const char* MQTT_BROKER = "broker.emqx.io";
const int MQTT_PORT = 1883;
const char* MQTT_SENSOR_TOPIC = "lnu/iot/fa223ns/sensor";
const char* MQTT_LED_TOPIC = "lnu/iot/fa223ns/command/led";

// Publish interval (2 seconds)
const long PUBLISH_INTERVAL = 2000;

DHT dht(DHT_PIN, DHT_TYPE);
WiFiClient wifiClient;
PubSubClient mqttClient(wifiClient);

unsigned long lastPublishTime = 0;

void connectToWifi() {
  Serial.print("Connecting to WiFi");
  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println(" Connected!");
}

void onMqttMessage(char* topic, byte* payload, unsigned int length) {
  String message = "";
  for (int i = 0; i < length; i++) {
    message += (char)payload[i];
  }

  Serial.print("Message received on topic: ");
  Serial.println(topic);

  if (String(topic) == MQTT_LED_TOPIC) {
    if (message.indexOf("true") != -1) {
      digitalWrite(LED_PIN, HIGH);
    } else {
      digitalWrite(LED_PIN, LOW);
    }
  }
}

void connectToMqtt() {
  while (!mqttClient.connected()) {
    Serial.print("Connecting to MQTT...");
    if (mqttClient.connect("fa223ns-esp32")) {
      Serial.println(" Connected!");
      mqttClient.subscribe(MQTT_LED_TOPIC);
    } else {
      Serial.print(" Failed, rc=");
      Serial.println(mqttClient.state());
      delay(2000);
    }
  }
}

void publishSensorData() {
  float temperature = dht.readTemperature();

  if (isnan(temperature)) {
    Serial.println("Failed to read from DHT sensor!");
    return;
  }

  String payload = "{\"value\":" + String(temperature, 1) + ",\"timestamp\":" + String(millis() / 1000) + "}";

  mqttClient.publish(MQTT_SENSOR_TOPIC, payload.c_str());
  Serial.print("Published: ");
  Serial.println(payload);
}

void setup() {
  Serial.begin(115200);
  pinMode(LED_PIN, OUTPUT);
  dht.begin();

  connectToWifi();

  mqttClient.setServer(MQTT_BROKER, MQTT_PORT);
  mqttClient.setCallback(onMqttMessage);

  connectToMqtt();
}

void loop() {
  if (!mqttClient.connected()) {
    connectToMqtt();
  }
  mqttClient.loop();

  unsigned long currentTime = millis();
  if (currentTime - lastPublishTime >= PUBLISH_INTERVAL) {
    lastPublishTime = currentTime;
    publishSensorData();
  }
}
