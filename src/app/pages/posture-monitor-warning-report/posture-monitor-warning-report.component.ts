import { Component, OnInit } from '@angular/core';
import { WarningsService } from '../../services/api/warnings.service';
import { UserBadPostureWarning } from '../../models/warning/user-bad-posture-warning';
import { Observable } from 'rxjs';
import { AsyncPipe, CommonModule } from '@angular/common';
import { DurationPipe } from "../../pipes/duration.pipe";

@Component({
  selector: 'app-posture-monitor-warning-report',
  imports: [AsyncPipe, CommonModule, DurationPipe],
  templateUrl: './posture-monitor-warning-report.component.html',
  styleUrl: './posture-monitor-warning-report.component.css'
})
export class PostureMonitorWarningReportComponent implements OnInit {
  warnings$?: Observable<UserBadPostureWarning[]>

  constructor(private warningsService: WarningsService) {}

  ngOnInit(): void {
    this.warnings$ = this.warningsService.getUserWarnings();
  }
}
