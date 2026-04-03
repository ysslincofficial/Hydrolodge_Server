const SensorDataMethods = {
    GenerateSensorData
};

module.exports = { SensorDataMethods };

async function GenerateSensorData(sensorData, UnitID) {
    console.log("Generating sensor data for UnitID:", UnitID);
    console.log("Existing SensorData:", sensorData);

    if (sensorData == null && UnitID != null) {
        console.log("No existing sensor data, generating new data for UnitID:", UnitID);

        const waterLevel = Math.round(Math.random() * (32 - 19 + 1) + 19);
        const temperature = Math.round(Math.random() * (27 - 24 + 1) + 24);
        const humidity = Math.round(Math.random() * (90 - 40 + 1) + 40);
        const phLevel = (Math.random() * (7 - 5) + 5).toFixed(1);
        const soilMoisture = Math.round(Math.random() * (40 - 35 + 1) + 35);

        return new SensorData(
            waterLevel,
            temperature,
            humidity,
            phLevel,
            soilMoisture,
            UnitID
        );
    }

    if (sensorData != null && UnitID != null) {
        console.log("Existing sensor data found, adjusting values for UnitID:", UnitID);

        const waterLevel = adjustByPercent(sensorData.waterLevel.sensorData).toFixed(0);
        const temperature = adjustByPercent(sensorData.temperature.sensorData).toFixed(0);
        const humidity = adjustByPercent(sensorData.humidity.sensorData).toFixed(0);
        const phLevel = adjustByPercent(sensorData.phLevel.sensorData).toFixed(1);
        const soilMoisture = adjustByPercent(sensorData.soilMoisture.sensorData).toFixed(0);

        console.log("Adjusted Sensor Data:", {
            waterLevel,
            temperature,
            humidity,
            phLevel,
            soilMoisture
        });

        return new SensorData(
            waterLevel,
            temperature,
            humidity,
            phLevel,
            soilMoisture,
            UnitID
        );
    }

    if (UnitID == null) {
        throw new Error("UnitID is required to generate sensor data.");
    }

    throw new Error("Invalid sensor data provided.");
}

function adjustByPercent(value) {
    return value * (1 + (Math.random() < 0.5 ? -1 : 1) * (Math.random() * 4 + 1) / 100);
}
/**
 * Represents sensor data for a monitoring unit.
 * This class stores and processes various sensor readings including water level,
 * temperature, humidity, pH level, and soil moisture.
 */
class SensorData {
    constructor(waterLevel, temperature, humidity, phLevel, soilMoisture, UnitID) {
        this.UnitID = UnitID;

        let reading = '';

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
        } else if (soilMoisture >= 30 && soilMoisture < 70) {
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

class SensorReading {
    constructor(sensorReading, sensorData) {
        this.sensorReading = sensorReading;
        this.sensorData = sensorData;
    }
}

//need sds after first generation ig, so add in commentr form for now - DONE
//Probably doing rand 0.1-0.5 for all since changes will be minute (could theoretically do less, need to double check on meeting tuesday.)
//add limiters, through whiles lol, and just update array - DONE
//not doing nighttime temps in mock data


//method for generating random numbers
// function rng(){
//    let x = Math.random() * (0.5 - (-0.5)) + (-0.5);
//    return Math.round(x * 10) / 10;
// }



// // Written by Nick, was used for getting the ranges correct
// async function sensorDataGenerate(firstRun: boolean){

//     let outArray = [0,0,0,0,0];
    
//     if(firstRun){
//         outArray[0] = Math.round(Math.random() * (32 - 19 + 1) + 19); //Water Level
//         outArray[1] = Math.round(Math.random() * (27 - 24 + 1) + 24); // Temp
//         outArray[2] = Math.round(Math.random() * (90 - 40 + 1) + 40); // Humidity
//         outArray[3] = Math.round(Math.random() * (7 - 5 + 1) + 5); // pH
//         outArray[4] = Math.round(Math.random() * (40 - 35 + 1) + 35); //% VWC
//     }
//     else{ //beyond scuffed but works :3
//         outArray[0] += rng();
//         while(outArray[0] > 35 || outArray[0] < 5){
//             outArray[0] += rng();
//         }
//         outArray[1] += rng();
//         while(outArray[1] > 29 || outArray[1] < 23){
//             outArray[1] += rng();
//         }
//         outArray[2] += rng();
//         while(outArray[2] > 90 || outArray[2] < 40){
//             outArray[2] += rng();
//         }
//         outArray[3] += rng();
//         while(outArray[3] > 7.2 || outArray[3] < 5.4){
//             outArray[3] += rng();
//         }
//         outArray[4] += rng();
//         while(outArray[4] > 60 || outArray[4] < 30){
//             outArray[4] += rng();
//         }
//     }
    
//     return outArray
    
// }


// function getOutArray(){
//     sensorDataGenerate();
//     if(firstRun){
//         firstRun = false;
//     }
// }

// function TestingValues(){
//     //TESTING
//     //No values:
//     console.log("NO VALUES:");
//     console.log("WATER LEVEL: " + outArray[0]);
//     console.log("AIR TEMP: " + outArray[1]);
//     console.log("HUMIDITY: " + outArray[2]);
//     console.log("pH LEVEL: " + outArray[3]);
//     console.log("SOIL MOISTURE: " + outArray[4]);
//     console.log("******************************");
//     //first iteration:
//     getOutArray(true);
//     console.log("INITIAL GENERATION - FIRST ITERAION:");
//     console.log("WATER LEVEL: " + outArray[0]);
//     console.log("AIR TEMP: " + outArray[1]);
//     console.log("HUMIDITY: " + outArray[2]);
//     console.log("pH LEVEL: " + outArray[3]);
//     console.log("SOIL MOISTURE: " + outArray[4]);
//     console.log("******************************");
//     //second iteration:
//     getOutArray(false);
//     console.log("RNG GENERATION - SECOND ITERAION:");
//     console.log("WATER LEVEL: " + outArray[0]);
//     console.log("AIR TEMP: " + outArray[1]);
//     console.log("HUMIDITY: " + outArray[2]);
//     console.log("pH LEVEL: " + outArray[3]);
//     console.log("SOIL MOISTURE: " + outArray[4]);
//     console.log("******************************");
//     //third iteration:
//     getOutArray(false);
//     console.log("REPEAT GENERATION - THIRD ITERAION:");
//     console.log("WATER LEVEL: " + outArray[0]);
//     console.log("AIR TEMP: " + outArray[1]);
//     console.log("HUMIDITY: " + outArray[2]);
//     console.log("pH LEVEL: " + outArray[3]);
//     console.log("SOIL MOISTURE: " + outArray[4]);
//     console.log("******************************");
//     //fourth iteration:
//     getOutArray(false);
//     console.log("REPEAT GENERATION - FOURTH ITERAION:");
//     console.log("WATER LEVEL: " + outArray[0]);
//     console.log("AIR TEMP: " + outArray[1]);
//     console.log("HUMIDITY: " + outArray[2]);
//     console.log("pH LEVEL: " + outArray[3]);
//     console.log("SOIL MOISTURE: " + outArray[4]);
//     console.log("******************************");
// }


