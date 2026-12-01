## Project Overview

This environmental monitoring system is an autonomous **IoT device** that continuously measures **temperature**, **humidity**, and **air quality**, then sends the measurements in real time to a monitoring interface.

The goal was to create a compact, low-power device capable of running for several weeks on battery power.

## Main Features

- Temperature and humidity measurement with a DHT22 sensor
- Air-quality measurement with an MQ-135 sensor
- Data transmission over Wi-Fi to a dashboard
- Deep-sleep mode to save battery power
- Automatic alerts when a threshold is exceeded

## Components Used

| Component | Role |
|---|---|
| ESP32 | Microcontroller and Wi-Fi |
| DHT22 | Temperature and humidity |
| MQ-135 | Air quality |
| Li-ion battery | Autonomous power supply |

## ESP32 / C++ Code Sample

The main loop reads the sensors and sends the measurements:

```cpp
#include <WiFi.h>
#include <DHT.h>

#define DHTPIN  4
#define DHTTYPE DHT22

DHT dht(DHTPIN, DHTTYPE);

void setup() {
    Serial.begin(115200);
    dht.begin();
    WiFi.begin("MyNetwork", "MyPassword");
}

void loop() {
    float temperature = dht.readTemperature();
    float humidity = dht.readHumidity();

    if (isnan(temperature) || isnan(humidity)) {
        Serial.println("Sensor reading error!");
        return;
    }

    Serial.printf("Temp: %.1f°C | Humidity: %.1f%%
", temperature, humidity);
    sendData(temperature, humidity);

    // Deep sleep for five minutes to save battery power
    esp_deep_sleep(5 * 60 * 1000000ULL);
}
```

## Result

The device operates reliably and transmits measurements every five minutes. The measured battery life is approximately **three weeks** on a single charge.

> Next step: add a solar panel for unlimited autonomy.
