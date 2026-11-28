import type { IqcRecord, IqcCharacteristic } from "./iqcTypes";

export const INITIAL_IQC_RECORD: IqcRecord = {
  id: "",
  inspectionNo: "",
  inspectionDate: "",
  grnNumber: "",
  purchaseOrder: "",
  supplier: "",
  supplierCode: "",
  materialItem: "",
  itemCode: "",
  itemRevision: "",
  batchLotNo: "",
  serialNumbers: "",
  receivedQty: 0,
  inspectionQty: 0,
  acceptedQty: 0,
  rejectedQty: 0,
  defectRate: 0,
  qualityScore: 0,
  samplingPlan: "",
  aql: "",
  inspectionLevel: "",
  inspectionType: "",
  inspectionPlan: "",
  specification: "",
  drawingRevision: "",
  testEquipment: "",
  inspector: "",
  ncrNumber: "",
  supplierNcr: false,
  disposition: "",
  inventoryStatus: "",
  remarks: "",
  status: "Pending",
  overallResult: "",
  characteristics: [],
  documents: [],
  insights: [],
  stats: {
    totalInspections: 0,
    pendingCount: 0,
    passedCount: 0,
    rejectedCount: 0,
    quarantineCount: 0,
    passRate: 0,
  },
};

/**
 * Recalculate IQC summary numbers based on characteristic pass/fail list
 */
export function recalculateIqcStats(record: IqcRecord, characteristics: IqcCharacteristic[]): Partial<IqcRecord> {
  const totalChecks = characteristics.length;
  const failChecks = characteristics.filter((c) => c.result === "Fail").length;

  if (failChecks === 0) {
    return {
      characteristics,
      acceptedQty: record.inspectionQty,
      rejectedQty: 0,
      defectRate: 0.0,
      qualityScore: 98,
      overallResult: "Pass",
      disposition: "Accept",
      inventoryStatus: "Released",
    };
  }

  // If there are failures, estimate defective units proportional to failed characteristics
  const estDefectiveUnits = Math.min(record.inspectionQty, Math.max(1, Math.round((failChecks / totalChecks) * 8)));
  const accepted = Math.max(0, record.inspectionQty - estDefectiveUnits);
  const defectRate = parseFloat(((estDefectiveUnits / record.inspectionQty) * 100).toFixed(1));
  const score = Math.max(40, 100 - Math.round(defectRate * 3));

  return {
    characteristics,
    acceptedQty: accepted,
    rejectedQty: estDefectiveUnits,
    defectRate,
    qualityScore: score,
    overallResult: "Fail",
    disposition: "Quarantine",
    inventoryStatus: "Blocked",
  };
}
