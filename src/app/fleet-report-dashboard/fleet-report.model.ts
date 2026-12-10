export type VehicleStatus = 'active' | 'maintenance' | 'idle';

export interface FleetVehicleReport {
  id: string;
  name: string;
  status: VehicleStatus;
  distanceKm: number;
  fuelLitres: number;
  maintenanceCost: number;
}

export interface FleetReportSummary {
  totalVehicles: number;
  active: number;
  maintenance: number;
  idle: number;
  totalDistanceKm: number;
  totalFuelLitres: number;
  totalMaintenanceCost: number;
  avgKmPerLitre: number;
}
