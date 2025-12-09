import { Component, inject, OnInit } from '@angular/core';
import { AsyncPipe, CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth/auth.service';
import { NotificationSettings } from '../../models/notification-settings/notification-settings';
import { NotificationSettingsService } from '../../services/api/notification-settings.service';
import { FormsModule } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-account',
  imports: [AsyncPipe, CommonModule, FormsModule],
  templateUrl: './account.component.html',
  styleUrl: './account.component.css'
})
export class AccountComponent implements OnInit {
  authService = inject(AuthService)
  settingsService = inject(NotificationSettingsService)
  matSnackBar = inject(MatSnackBar);

  accountDetail$ = this.authService.getDetail();
  activeTab: 'details' | 'notifications' = 'details';
  settings: NotificationSettings = {
    soundNotification: true,
    osNotifications: true,
    notifyIntervalSeconds: 3,
    userId: '',
  };

  ngOnInit(): void {
    this.settingsService.getUserNotificationSettings()
      .subscribe(s => {
        if(s){
          this.settings = s;
        }
      });
  }
  
  saveSettings() {
    this.settingsService.setUserNotificationSettings(this.settings)
      .subscribe(() => {
          this.matSnackBar.open('Settings saved!', 'Ok', {
          duration: 3000
        })
      });
  }
}
