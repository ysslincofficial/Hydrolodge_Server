const SensorDataMethods = {
    TestingValues,
    ExportSensorData,
    GenerateSensorData
};

module.exports = { SensorDataMethods};


async function ExportSensorData() {
    let sensorData = await sensorDataGenerate();
    console.log(sensorData)



    return sensorData;
}

async function GenerateSensorData(sensorData, UnitId) {

    // if no data is passed in, generate new data
    if ((sensorData == null || sensorData == undefined) && (UnitId != null && UnitId != undefined)) {
        let generatedData = new SensorData();

        generatedData.unitId = UnitId;
        generatedData.waterLevel = Math.round(Math.random() * (32 - 19 + 1) + 19);
        generatedData.airTemp = Math.round(Math.random() * (27 - 24 + 1) + 24);
        generatedData.humidity = Math.round(Math.random() * (90 - 40 + 1) + 40);
        generatedData.pHLevel = Math.round(Math.random() * (7 - 5 + 1) + 5);
        generatedData.soilMoisture = Math.round(Math.random() * (40 - 35 + 1) + 35);

        return generatedData;

    } else if ((sensorData != null && sensorData != undefined) && (UnitId != null && UnitId != undefined)) {
        sensorData.unitId = UnitId;

        sensorData.waterLevel = adjustByPercent(sensorData.waterLevel);
        sensorData.airTemp = adjustByPercent(sensorData.airTemp);
        sensorData.humidity = adjustByPercent(sensorData.humidity);
        sensorData.pHLevel = adjustByPercent(sensorData.pHLevel);
        sensorData.soilMoisture = adjustByPercent(sensorData.soilMoisture);

        return sensorData;

    } else {
        if ((UnitId == null || UnitId == undefined) && (UnitId == null || UnitId == undefined)) {
            throw new Error("UnitId is required to generate sensor data.");
        } else {
            throw new Error("Invalid sensor data provided. Sensor data must be null or undefined to generate new data.");
        }
    }
}

    function adjustByPercent(value) {
        return Math.round(value * (1 + (Math.random() < 0.5 ? -1 : 1) * (Math.random() * 4 + 1) / 100));
    }

//method for generating random numbers
function rng(){
   let x = Math.random() * (0.5 - (-0.5)) + (-0.5);
   return Math.round(x * 10) / 10;
}


// Written by Nick, was used for getting the ranges correct
async function sensorDataGenerate(firstRun){

    let outArray = [0,0,0,0,0];
    
    if(firstRun){
        outArray[0] = Math.round(Math.random() * (32 - 19 + 1) + 19); //Water Level
        outArray[1] = Math.round(Math.random() * (27 - 24 + 1) + 24); // Temp
        outArray[2] = Math.round(Math.random() * (90 - 40 + 1) + 40); // Humidity
        outArray[3] = Math.round(Math.random() * (7 - 5 + 1) + 5); // pH
        outArray[4] = Math.round(Math.random() * (40 - 35 + 1) + 35); //% VWC
    }
    else{ //beyond scuffed but works :3
        outArray[0] += rng();
        while(outArray[0] > 35 || outArray[0] < 5){
            outArray[0] += rng();
        }
        outArray[1] += rng();
        while(outArray[1] > 29 || outArray[1] < 23){
            outArray[1] += rng();
        }
        outArray[2] += rng();
        while(outArray[2] > 90 || outArray[2] < 40){
            outArray[2] += rng();
        }
        outArray[3] += rng();
        while(outArray[3] > 7.2 || outArray[3] < 5.4){
            outArray[3] += rng();
        }
        outArray[4] += rng();
        while(outArray[4] > 60 || outArray[4] < 30){
            outArray[4] += rng();
        }
    }
    
    return outArray
    
}


function getOutArray(){
    sensorDataGenerate();
    if(firstRun){
        firstRun = false;
    }
}

function TestingValues(){
    //TESTING
    //No values:
    console.log("NO VALUES:");
    console.log("WATER LEVEL: " + outArray[0]);
    console.log("AIR TEMP: " + outArray[1]);
    console.log("HUMIDITY: " + outArray[2]);
    console.log("pH LEVEL: " + outArray[3]);
    console.log("SOIL MOISTURE: " + outArray[4]);
    console.log("******************************");
    //first iteration:
    getOutArray(true);
    console.log("INITIAL GENERATION - FIRST ITERAION:");
    console.log("WATER LEVEL: " + outArray[0]);
    console.log("AIR TEMP: " + outArray[1]);
    console.log("HUMIDITY: " + outArray[2]);
    console.log("pH LEVEL: " + outArray[3]);
    console.log("SOIL MOISTURE: " + outArray[4]);
    console.log("******************************");
    //second iteration:
    getOutArray(false);
    console.log("RNG GENERATION - SECOND ITERAION:");
    console.log("WATER LEVEL: " + outArray[0]);
    console.log("AIR TEMP: " + outArray[1]);
    console.log("HUMIDITY: " + outArray[2]);
    console.log("pH LEVEL: " + outArray[3]);
    console.log("SOIL MOISTURE: " + outArray[4]);
    console.log("******************************");
    //third iteration:
    getOutArray(false);
    console.log("REPEAT GENERATION - THIRD ITERAION:");
    console.log("WATER LEVEL: " + outArray[0]);
    console.log("AIR TEMP: " + outArray[1]);
    console.log("HUMIDITY: " + outArray[2]);
    console.log("pH LEVEL: " + outArray[3]);
    console.log("SOIL MOISTURE: " + outArray[4]);
    console.log("******************************");
    //fourth iteration:
    getOutArray(false);
    console.log("REPEAT GENERATION - FOURTH ITERAION:");
    console.log("WATER LEVEL: " + outArray[0]);
    console.log("AIR TEMP: " + outArray[1]);
    console.log("HUMIDITY: " + outArray[2]);
    console.log("pH LEVEL: " + outArray[3]);
    console.log("SOIL MOISTURE: " + outArray[4]);
    console.log("******************************");
}





//need sds after first generation ig, so add in commentr form for now - DONE
//Probably doing rand 0.1-0.5 for all since changes will be minute (could theoretically do less, need to double check on meeting tuesday.)
//add limiters, through whiles lol, and just update array - DONE
//not doing nighttime temps in mock data
