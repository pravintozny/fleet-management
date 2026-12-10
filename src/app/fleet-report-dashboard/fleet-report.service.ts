import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { FleetReportSummary, FleetVehicleReport } from './fleet-report.model';

@Injectable({ providedIn: 'root' })
export class FleetReportService {
  /** Replace with an HttpClient call once a backend API exists. */
  getVehicleReports(): Observable<FleetVehicleReport[]> {
    return of([
      { id: 'V-001', name: 'Truck Alpha', status: 'active', distanceKm: 1250, fuelLitres: 410, maintenanceCost: 300 },
      { id: 'V-002', name: 'Van Bravo', status: 'active', distanceKm: 840, fuelLitres: 95, maintenanceCost: 120 },
      { id: 'V-003', name: 'Truck Charlie', status: 'maintenance', distanceKm: 310, fuelLitres: 105, maintenanceCost: 1450 },
      { id: 'V-004', name: 'Car Delta', status: 'idle', distanceKm: 0, fuelLitres: 0, maintenanceCost: 0 },
    ]);
  }

  summarize(vehicles: FleetVehicleReport[]): FleetReportSummary {
    const sum = (f: (v: FleetVehicleReport) => number) => vehicles.reduce((a, v) => a + f(v), 0);
    const totalDistanceKm = sum(v => v.distanceKm);
    const totalFuelLitres = sum(v => v.fuelLitres);
    const count = (s: string) => vehicles.filter(v => v.status === s).length;
    return {
      totalVehicles: vehicles.length,
      active: count('active'),
      maintenance: count('maintenance'),
      idle: count('idle'),
      totalDistanceKm,
      totalFuelLitres,
      totalMaintenanceCost: sum(v => v.maintenanceCost),
      avgKmPerLitre: totalFuelLitres > 0 ? totalDistanceKm / totalFuelLitres : 0,
    };
  }
}
