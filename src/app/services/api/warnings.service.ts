import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { BaseHttpService } from '../base/base-http.service';
import { AuthService } from '../auth/auth.service';
import { WarningCreate } from '../../models/warning/warningCreate';
import { Observable, switchMap } from 'rxjs';
import { RequestType } from '../../utilities/request-type';
import { UserBadPostureWarning } from '../../models/warning/user-bad-posture-warning';

@Injectable({
  providedIn: 'root'
})
export class WarningsService {
  private apiUrl: string = environment.apiBase + 'api/Warnings';

  constructor(private baseHttpService: BaseHttpService,
    private authServise: AuthService) { }

  saveWarvings(warnings: WarningCreate[]) {
    var warningsInfo = warnings.map(w=>w.text + ':' + w.duration).join(';')
    return this.authServise.getDetail().pipe(
      switchMap(user => {        
        return this.baseHttpService.sendRequest({
          apiType: RequestType.POST,
          url: `${this.apiUrl}`,
          data: {
            userId: user.id,
            warningsInfo: warningsInfo
          },
          accessToken: null
        })
      })
    );
  }

  getUserWarnings() : Observable<UserBadPostureWarning[]> {
    return this.authServise.getDetail().pipe(
      switchMap(user => {        
        return this.baseHttpService.sendRequest<UserBadPostureWarning[]>({
          apiType: RequestType.GET,
          url: `${this.apiUrl}/${user.id}`,
          data: null,
          accessToken: null
        })
      })
    );
  }
}
