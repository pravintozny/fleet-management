import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AsyncPipe, CurrencyPipe, DecimalPipe, NgClass } from '@angular/common';
import { map } from 'rxjs';
import { FleetReportService } from './fleet-report.service';

@Component({
  selector: 'app-fleet-report-dashboard',
  standalone: true,
  imports: [AsyncPipe, CurrencyPipe, DecimalPipe, NgClass],
  templateUrl: './fleet-report-dashboard.component.html',
  styleUrl: './fleet-report-dashboard.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FleetReportDashboardComponent {
  private readonly service = inject(FleetReportService);

  readonly vehicles$ = this.service.getVehicleReports();
  readonly summary$ = this.vehicles$.pipe(map(v => this.service.summarize(v)));
}
