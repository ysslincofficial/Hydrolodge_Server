export class SensorData {
  UnitID: number;

  waterLevel: number;

  temperature: number;

  humidity: number;

  phLevel: number;

  VWC: number;
  

    constructor(waterLevel: number, temperature: number, humidity: number, phLevel: number, VWC: number, UnitID: number) {
        this.waterLevel = waterLevel;
        this.temperature = temperature;
        this.humidity = humidity;
        this.phLevel = phLevel;
        this.VWC = VWC;
        this.UnitID = UnitID;
    }

}