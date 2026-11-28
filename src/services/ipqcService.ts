import type { IpqcRecord } from "./ipqcTypes";

export const INITIAL_IPQC_RECORD: IpqcRecord = {
  id: "",
  inspectionNo: "",
  inspectionDate: "",
  productionOrder: "",
  workOrder: "",
  jobCard: "",
  product: "",
  productCode: "",
  productRevision: "",
  batchLotNo: "",
  operationNo: "",
  operationName: "",
  routing: "",
  workCenter: "",
  machineEquipment: "",
  shift: "",
  inspector: "",
  inspectionStatus: "Draft",
  priority: "Medium",
  process: "",
  processStep: "",
  operationSequence: 0,
  workInstruction: "",
  sopReference: "",
  controlPlan: "",
  pfmeaReference: "",
  drawingReference: "",
  specification: "",
  specialCharacteristic: false,
  criticalParameter: false,
  inspectionPlan: "",
  inspectionType: "",
  inspectionFrequency: "",
  sampleSize: 0,
  inspectionMethod: "",
  measuringEquipment: "",
  calibrationStatus: "",
  msaReference: "",
  spcRequired: false,
  controlMethod: "",
  reactionPlan: "",
  stdCycleTime: "",
  operator: "",
  inspectionsToday: 0,
  passedCount: 0,
  failedCount: 0,
  onHoldCount: 0,
  reworkCount: 0,
  firstPassYield: 0,
  inspectionQuantity: 0,
  acceptedQuantity: 0,
  rejectedQuantity: 0,
  defectRate: 0,
  processCapabilityCpk: 0,
  overallResult: "",
  characteristics: [],
  parameters: [],
  defects: [],
  recentInspections: [],
  firstPiece: {
    setupVerified: false,
    toolVerified: false,
    fixtureVerified: false,
    materialVerified: false,
    programRecipeVerified: false,
    criticalDimensionsVerified: false,
    functionalTestVerified: false,
    inspectorApproved: false,
    firstPieceResult: "Pending",
    productionReleased: false,
    signoffDate: "",
    signoffInspector: "",
    notes: "",
  },
  spc: {
    controlCharacteristic: "",
    ucl: 0,
    cl: 0,
    lcl: 0,
    target: 0,
    sampleSize: 0,
    frequency: "",
    cp: 0,
    cpk: 0,
    pp: 0,
    ppk: 0,
    status: "",
    datapoints: [],
  },
  wipHold: {
    holdId: "",
    material: "",
    workOrder: "",
    operation: "",
    holdQty: 0,
    holdReason: "",
    holdLocation: "",
    binLocation: "",
    ncrNumber: "",
    status: "",
  },
  aiInsights: [],
};

let currentRecordState: IpqcRecord = { ...INITIAL_IPQC_RECORD };

export async function fetchIpqcRecord(): Promise<IpqcRecord> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ ...currentRecordState });
    }, 120);
  });
}

export async function saveIpqcDraft(updates: Partial<IpqcRecord>): Promise<IpqcRecord> {
  return new Promise((resolve) => {
    currentRecordState = {
      ...currentRecordState,
      ...updates,
      inspectionStatus: "In Progress",
    };
    resolve({ ...currentRecordState });
  });
}

export async function completeIpqcInspection(): Promise<IpqcRecord> {
  return new Promise((resolve) => {
    currentRecordState = {
      ...currentRecordState,
      inspectionStatus: "Completed",
      overallResult: "Pass",
    };
    resolve({ ...currentRecordState });
  });
}
