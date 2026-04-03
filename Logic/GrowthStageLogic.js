const GrowthStageMethods = {
    updatedGrowthStage
};

module.exports = { GrowthStageMethods};


//method that should be used to get the growth stage of a plant, will be used to update value stored in db
function updatedGrowthStage(creationDate){

    let today = new Date();
    let difference = today.getTime() - creationDate.getTime();
    let days = Math.floor(difference / (1000 * 60 * 60 * 24));

    if (days >= 45){
        return 5; // Flowering

    } if (days >= 21){
        return 4; // Vegetative
        
    } else if (days >= 7){
        return 3; // Seedling

    }   else if (days >= 3){

        return 2; // Germination

    } else {
        return 1; // Seed

    }
}