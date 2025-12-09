import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { LoginRequest } from '../../models/auth/login-request';
import { map, Observable } from 'rxjs';
import { AuthResponse } from '../../models/auth/auth-response';
import { RegisterRequest } from '../../models/auth/register-request';
import { UserDetail } from '../../models/auth/user-detail';
import { ChangePasswordRequest } from '../../models/auth/change-password-request';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl:string = environment.apiBase + 'api/account'
  private userKey = 'user'

  constructor(private httpClient: HttpClient) { }

  login(data: LoginRequest) : Observable<AuthResponse>{
    return this.httpClient
      .post<AuthResponse>(`${this.apiUrl}/login`, data)
      .pipe(
        map((response: AuthResponse) => {
          if(response.isSuccess){
            localStorage.setItem(this.userKey, JSON.stringify(response));
          }

          return response
        })
    )
  }

  getUserDetail(){
    const token = this.getToken();
    if(!token) 
      return null;
    
    const decoded: any = jwtDecode(token)
    const userDetail = {
      id: decoded.nameid,
      fullName: decoded.name,
      email: decoded.email,
      roles: decoded.role || [],
    }

    return userDetail;
  }

  isLoggedIn(): boolean {
    const token = this.getToken()
    if(!token)
      return false

    return true//!this.isTokenExpired()
  }

  private isTokenExpired() {
    const token = this.getToken();

    if(!token) 
      return true;

    const decoded = jwtDecode(token)
    const isTokenExpired = Date.now() >= decoded['exp']! * 1000
    if(isTokenExpired)
       this.logout()

    return true//isTokenExpired
  }

  logout() {
    localStorage.removeItem(this.userKey)
  }

  getToken = (): string | null => {
    const user = localStorage.getItem(this.userKey);
    if(!user)
      return null
    
    const userDetail: AuthResponse = JSON.parse(user)
    return userDetail.token
  }

  getRefreshToken = (): string | null => {
    const user = localStorage.getItem(this.userKey);
    if(!user)
      return null
    
    const userDetail: AuthResponse = JSON.parse(user)
    return userDetail.refreshToken
  }

  register(data: RegisterRequest): Observable<AuthResponse> {
    return this.httpClient
      .post<AuthResponse>(`${this.apiUrl}/register`, data)
  }

  getDetail(): Observable<UserDetail>{
    return this.httpClient.get<UserDetail>(`${this.apiUrl}/detail`)
  }

  getAll(): Observable<UserDetail[]>{
    return this.httpClient.get<UserDetail[]>(`${this.apiUrl}`)
  }

  changePassword(data: ChangePasswordRequest): Observable<AuthResponse> {
    return this.httpClient.post<AuthResponse>(`${this.apiUrl}/change-password`, data)
  }
  
  refreshToken(data: {email: string, token: string, refreshToken: string}): Observable<AuthResponse> {
    return this.httpClient.post<AuthResponse>(`${this.apiUrl}/refresh-token`, data)
  }

  getRoles():string[] | null {
    const token = this.getToken();
    if(!token)
      return null;

    const decodedToken:any = jwtDecode(token);
    return decodedToken.role || null
  }
}