import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReporteService {
  private apiUrl = 'http://localhost:3000/reportes';

  constructor(private http: HttpClient) { }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'Error desconocido';
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Error: ${error.error.message}`;
    } else {
      errorMessage = `Error ${error.status}: ${error.error?.message || error.message}`;
    }
    return throwError(() => new Error(errorMessage));
  }

  getReporteNinjas(): Observable<any> {
    return this.http.get(`${this.apiUrl}/ninjas`)
      .pipe(catchError(this.handleError));
  }

  getReporteMisiones(): Observable<any> {
    return this.http.get(`${this.apiUrl}/misiones`)
      .pipe(catchError(this.handleError));
  }
}