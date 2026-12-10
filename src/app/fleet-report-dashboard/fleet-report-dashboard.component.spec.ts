import { TestBed } from '@angular/core/testing';
import { FleetReportDashboardComponent } from './fleet-report-dashboard.component';
import { FleetReportService } from './fleet-report.service';

describe('FleetReportDashboardComponent', () => {
  it('renders a row per vehicle', () => {
    const fixture = TestBed.createComponent(FleetReportDashboardComponent);
    fixture.detectChanges();
    const rows = fixture.nativeElement.querySelectorAll('tbody tr');
    expect(rows.length).toBe(4);
  });

  it('summarizes totals', () => {
    const svc = TestBed.inject(FleetReportService);
    const s = svc.summarize([
      { id: 'a', name: 'A', status: 'active', distanceKm: 100, fuelLitres: 10, maintenanceCost: 5 },
      { id: 'b', name: 'B', status: 'idle', distanceKm: 0, fuelLitres: 0, maintenanceCost: 0 },
    ]);
    expect(s.totalVehicles).toBe(2);
    expect(s.active).toBe(1);
    expect(s.idle).toBe(1);
    expect(s.avgKmPerLitre).toBe(10);
  });

  it('avoids divide by zero', () => {
    expect(TestBed.inject(FleetReportService).summarize([]).avgKmPerLitre).toBe(0);
  });
});
