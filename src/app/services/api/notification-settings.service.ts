import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { AuthService } from '../auth/auth.service';
import { Observable, switchMap } from 'rxjs';
import { NotificationSettings } from '../../models/notification-settings/notification-settings';
import { BaseHttpService } from '../base/base-http.service';
import { RequestType } from '../../utilities/request-type';

@Injectable({
  providedIn: 'root'
})
export class NotificationSettingsService {
  private apiUrl: string = environment.apiBase + 'api/NotificationSettings';

  constructor(private baseHttpService: BaseHttpService,
    private authServise: AuthService) { }

  getUserNotificationSettings(): Observable<NotificationSettings> {
    return this.authServise.getDetail().pipe(
      switchMap(user =>
        this.baseHttpService.sendRequest<NotificationSettings>({
          apiType: RequestType.GET,
          url: `${this.apiUrl}/${user.id}`,
          data: null,
          accessToken: null
        })
      )
    );
  }
  setUserNotificationSettings(settings: NotificationSettings) {
    return this.authServise.getDetail().pipe(
      switchMap(user => {
        settings.userId = user.id;
        return this.baseHttpService.sendRequest<NotificationSettings>({
          apiType: RequestType.POST,
          url: `${this.apiUrl}`,
          data: settings,
          accessToken: null
        })
      })
    );
  }
}
