import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Ninja {
  id: number;
  nombre: string;
  rango: string;
  ataque: number;
  defensa: number;
  chakra: number;
  aldea: any;
  jutsus: any[];
  misionesAsignadas: any[];
}

@Injectable({
  providedIn: 'root'
})
export class NinjaService {
  private apiUrl = 'http://localhost:3000/ninjas';

  constructor(private http: HttpClient) { }

  getNinjas(): Observable<Ninja[]> {
    return this.http.get<Ninja[]>(this.apiUrl);
  }

  getNinja(id: number): Observable<Ninja> {
    return this.http.get<Ninja>(`${this.apiUrl}/${id}`);
  }

  createNinja(ninja: any): Observable<Ninja> {
    return this.http.post<Ninja>(this.apiUrl, ninja);
  }

  updateNinja(id: number, ninja: any): Observable<Ninja> {
    return this.http.put<Ninja>(`${this.apiUrl}/${id}`, ninja);
  }

  deleteNinja(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  aprenderJutsu(ninjaId: number, jutsuId: number): Observable<Ninja> {
    return this.http.post<Ninja>(`${this.apiUrl}/${ninjaId}/jutsus/${jutsuId}`, {});
  }
}