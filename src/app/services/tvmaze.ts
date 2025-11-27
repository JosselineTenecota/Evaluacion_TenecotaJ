

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TvmazeService {

  private url = 'https://api.tvmaze.com/search/shows?q=';

  constructor(private http: HttpClient) {}

  buscarSeries(letra: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.url}${letra}`);
  }
}




