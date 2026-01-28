import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { HuespedRequest, HuespedResponse } from '../models/Huesped';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class HuespedesService {
  // Asegúrate de que environment.apiUrl termine en / o agregarlo aquí
  private apiUrl: string = `${environment.apiUrl}huespedes`;

  constructor(private http: HttpClient) {}

  getHuespedes(): Observable<HuespedResponse[]> {
    return this.http.get<HuespedResponse[]>(this.apiUrl).pipe(
      map((huespedes) => 
        // Ordenamos por ID de forma descendente para ver lo más reciente arriba
        huespedes.sort((a, b) => b.id - a.id)
      ),
      catchError(this.handleError)
    );
  }

  postHuesped(huesped: HuespedRequest): Observable<HuespedResponse> {
    return this.http.post<HuespedResponse>(this.apiUrl, huesped).pipe(
      catchError(this.handleError)
    );
  }

  putHuesped(huesped: HuespedRequest, huespedId: number): Observable<HuespedResponse> {
    return this.http.put<HuespedResponse>(`${this.apiUrl}/${huespedId}`, huesped).pipe(
      catchError(this.handleError)
    );
  }

  deleteHuesped(huespedId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${huespedId}`).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: any) {
    console.error('Error en el servicio de Huéspedes:', error);
    return throwError(() => new Error('Ocurrió un error en la comunicación con el servidor.'));
  }
}