export class GrowthStage {
  growthStageID: number;

  stageName: string;

  stageDescription: string;

  daysFromPlant: number;
  

    constructor( DaysFromPlant: number, StageDescription: string, StageName: string, GrowthStageID: number) {
        this.daysFromPlant = DaysFromPlant;
        this.stageDescription = StageDescription;
        this.stageName = StageName;
        this.growthStageID = GrowthStageID;
    }

}