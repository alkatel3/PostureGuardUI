import { AfterViewInit, Component, ElementRef, inject, OnInit, ViewChild } from '@angular/core';
import { VideoComponent } from "../../components/video/video.component";
import { ApiPostureMonitorService } from '../../services/api/api-posture-monitor.service';
import { PostureFrameResponse } from '../../models/posture-monitore/posture-frame-response';
import { PostureFrameRequest } from '../../models/posture-monitore/posture-frame-request';
import { FormsModule } from '@angular/forms';
import { NgStyle } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';
import { NotificationSettingsService } from '../../services/api/notification-settings.service';
import { NotificationSettings } from '../../models/notification-settings/notification-settings';
import { WarningsService } from '../../services/api/warnings.service';
import { WarningCreate } from '../../models/warning/warningCreate';

@Component({
  selector: 'app-posture-monitor',
  standalone: true,
  imports: [VideoComponent, FormsModule, NgStyle],
  templateUrl: './posture-monitor.component.html',
  styleUrl: './posture-monitor.component.css'
})
export class PostureMonitorComponent implements OnInit {
  @ViewChild('scrollContainer') scrollContainer!: ElementRef<HTMLDivElement>;
  private userScrolled = false;  
  matSnackBar = inject(MatSnackBar);
  isCameraOn = false;
  isBusy = false;
  showSkeleton: boolean = false;
  warnings: string[] = [];
  warningStats: Record<string, number> = {};
  notificationSettings?: NotificationSettings;
  framesPerSecond = 4;
  defaultNotificationTime = 3
  lastNotificationTime = 0;
  
  lastResult?: PostureFrameResponse | null;
  points: number[] = [];

  private requestInFlight = false;

    constructor(private apiPostureMonitorService: ApiPostureMonitorService, 
      private notificationSettingsService: NotificationSettingsService,
      private warningsService: WarningsService
   ) {}

  ngOnInit(): void {
    this.notificationSettingsService.getUserNotificationSettings().subscribe(settings => {
      this.notificationSettings = settings;
    });
  }

  startCamera(): void {
    this.apiPostureMonitorService.checkIsServiceWorking().subscribe({
      next: () => {
        this.isCameraOn = true;
      },
      error: () => {
        this.matSnackBar.open('Posture monitor service is unavalable', 'Ok', {
          duration: 5000
        })
      }
    });
  }

  stopCamera(): void {
    this.isCameraOn = false;
    delete this.lastResult;
    this.isBusy = false;
    this.requestInFlight = false;
    this.warningStats = {};
    this.points = [];
  }

  onFrameCaptured(base64: string): void {
    if (this.requestInFlight) {
      return;
    }

    this.requestInFlight = true;
    this.isBusy = true;

    var request: PostureFrameRequest = {
      imageBase64: base64,
      showSkeleton: this.showSkeleton
    }

    this.apiPostureMonitorService.analyzeFrame(request).subscribe({
      next: (res) => {
        if(this.isCameraOn ){
          this.lastResult = res;
          this.isBusy = false;
          this.requestInFlight = false;
          this.warnings = res.warnings;
          this.saveResult(res.warnings);

          const now = Date.now();
          if(Object.values(this.warningStats).some(v => v > (this.notificationSettings?.notifyIntervalSeconds ?? this.defaultNotificationTime) * this.framesPerSecond) && (now - this.lastNotificationTime) >= 2000){
            if (this.notificationSettings?.soundNotification ?? true){
              this.beep();
            }
            if(this.notificationSettings?.osNotifications ?? true){
                if (Notification.permission === "granted") {
                new Notification("Urgent notification!", {
                  body: "Your posture is not right!",
                  icon: "/assets/logo.png"
                });
              } else {
                Notification.requestPermission();
              }
            }

            this.matSnackBar.open('Your posture is not right', 'Ok', {
              duration: 5000
            })

            this.lastNotificationTime = now;

            const warningToSave: WarningCreate[] = Object.entries(this.warningStats).map(([key, value]) => ({
              text: key,
              duration: Math.round(value / this.framesPerSecond)
            }));

            this.warningsService.saveWarvings(warningToSave).subscribe()
          }
        }
      },
      error: (err) => {
        this.matSnackBar.open('Error while processing frame', 'Ok', {
          duration: 5000
        })
        this.stopCamera()
      }
    });
  }

  beep(duration = 200, frequency = 440, volume = 1) {
    const ctx = new AudioContext();
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    gain.gain.value = volume;

    oscillator.connect(gain);
    gain.connect(ctx.destination);

    oscillator.start();
    setTimeout(() => oscillator.stop(), duration);
  }

  saveResult(warnings: string[]) {
    var temp = 0

    warnings.forEach(w => {
      if (!this.warningStats[w]) {
        this.warningStats[w] = 1;
      } else {
        this.warningStats[w]++;
      }
    });

    for (const key of Object.keys(this.warningStats)) {
      if (!warnings.includes(key)) {
        delete this.warningStats[key];
      }
      else{
        temp+=this.warningStats[key];
      }
    }

    this.points.push(temp)

    setTimeout(() => {
      const el = this.scrollContainer.nativeElement;

      if (!this.userScrolled) {
        el.scrollTo({
          left: el.scrollWidth,
          behavior: 'smooth'
        });
      }
    });
  }
}
