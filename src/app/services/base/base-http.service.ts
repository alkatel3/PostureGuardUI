import { HttpClient, HttpHeaders } from "@angular/common/http";
import { catchError, map, Observable, of } from "rxjs";
import { Injectable } from "@angular/core";
import { RequestDto } from "../../models/http/request-dto";

@Injectable({
  providedIn: 'root'
})
export class BaseHttpService {
  constructor(private http: HttpClient) {}

  public sendRequest<T>(request: RequestDto<any>, withToken = true): Observable<T> {
    let headers = new HttpHeaders();

    if (withToken && request.accessToken) {
        headers = headers.set('Authorization', `Bearer ${request.accessToken}`);
    }
    return this.http.request<T>(request.apiType, request.url, {
      body: request.data,
      headers: headers,
    })
    .pipe(
      map(res => res as T)
    );
  }
}
