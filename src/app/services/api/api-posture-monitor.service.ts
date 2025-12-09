import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { BaseHttpService } from '../base/base-http.service';
import { Observable } from 'rxjs';
import { PostureFrameRequest } from '../../models/posture-monitore/posture-frame-request';
import { PostureFrameResponse } from '../../models/posture-monitore/posture-frame-response';
import { RequestType } from '../../utilities/request-type';

@Injectable({
  providedIn: 'root'
})
export class ApiPostureMonitorService {
  private baseUrl = environment.apiPostureMonitore + 'api/';

  constructor(private baseHttpService: BaseHttpService) { }

  analyzeFrame(request: PostureFrameRequest): Observable<PostureFrameResponse> {
    return this.baseHttpService.sendRequest<PostureFrameResponse>({
      apiType: RequestType.POST,
      url: `${this.baseUrl}posture/analyze`,
      data: request,
      accessToken: null
    });
  }  
  
  checkIsServiceWorking(): Observable<any> {
    return this.baseHttpService.sendRequest({
      apiType: RequestType.GET,
      url: `${this.baseUrl}health`,
      data: null,
      accessToken: null
    });
  }
}
