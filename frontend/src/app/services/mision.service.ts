import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';

export interface Mision {
  id: number;
  nombre: string;
  rango: string;
  recompensa: number;
  requisito_rango: string;
  descripcion: string;
  ninjasAsignados: any[];
}

@Injectable({
  providedIn: 'root'
})
export class MisionService {
  private apiUrl = 'http://localhost:3000/misiones';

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

  getMisiones(): Observable<Mision[]> {
    return this.http.get<Mision[]>(this.apiUrl)
      .pipe(catchError(this.handleError));
  }

  getMision(id: number): Observable<Mision> {
    return this.http.get<Mision>(`${this.apiUrl}/${id}`)
      .pipe(catchError(this.handleError));
  }

  createMision(mision: any): Observable<Mision> {
    return this.http.post<Mision>(this.apiUrl, mision)
      .pipe(catchError(this.handleError));
  }

  asignarMision(misionId: number, ninjaId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/${misionId}/asignar/${ninjaId}`, {})
      .pipe(catchError(this.handleError));
  }

  completarMision(misionId: number, ninjaId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/${misionId}/completar/${ninjaId}`, {})
      .pipe(catchError(this.handleError));
  }
}