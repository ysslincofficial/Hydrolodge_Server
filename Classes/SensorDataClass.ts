/**
 * Represents sensor data for a monitoring unit.
 * This class stores and processes various sensor readings including water level,
 * temperature, humidity, pH level, and soil moisture.
 */
export class SensorData {
  // Unique identifier for the monitoring unit
  UnitID: number;

  // Water level sensor reading with status and value
    waterLevel: SensorReading;
  // Temperature sensor reading with status and value
    temperature: SensorReading;
  // Humidity sensor reading with status and value
    humidity: SensorReading;
  // pH level sensor reading with status and value
    phLevel: SensorReading;
  // Soil moisture sensor reading with status and value
    soilMoisture: SensorReading;

    constructor(waterLevel: number, temperature: number, humidity: number, phLevel: number, soilMoisture: number, UnitID: number) {

        this.UnitID = UnitID;

        var reading = '';

        if (waterLevel < 40) {
            reading = 'Thirsty';
        } else if (waterLevel >= 40 && waterLevel < 80) {
            reading = 'Moderate';
        } else {
            reading = 'High';
        }
        this.waterLevel = new SensorReading(reading, waterLevel);

        if (humidity < 40) {
            reading = 'Too Dry';
        } else if (humidity >= 40 && humidity < 90) {
            reading = 'Good';
        } else {
            reading = 'Too Humid';
        }
        this.humidity = new SensorReading(reading, humidity);

        if (phLevel < 5.4) {
            reading = 'Too Alkaline';
        } else if (phLevel >= 5.4 && phLevel < 7.2) {
            reading = 'Good';
        } else {
            reading = 'Too Acidic';
        }
        this.phLevel = new SensorReading(reading, phLevel);


        if (soilMoisture < 30) {
            reading = 'Too Dry';
        }   else if (soilMoisture >= 30 && soilMoisture < 70) {
            reading = 'Good';
        } else {
            reading = 'Too Wet';
        }
        this.soilMoisture = new SensorReading(reading, soilMoisture);

        if (temperature < 24) {
            reading = 'Too Cold';                   

        } else if (temperature >= 24 && temperature < 27) {
            reading = 'Good';
        } else {
            reading = 'Too Hot';
        }
        this.temperature = new SensorReading(reading, temperature);
    }

}

class SensorReading{
  sensorReading: string;
  sensorData: number

  constructor(sensorReading: string, sensorData: number) {
        this.sensorReading = sensorReading;
        this.sensorData = sensorData;
    }
}