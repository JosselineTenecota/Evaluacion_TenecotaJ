

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TvmazeService } from '../../services/tvmaze';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {

  letra: string = "";
  resultados: any[] = [];
  watchlist: any[] = [];

  constructor(private api: TvmazeService) {}

  ngOnInit() {
    this.cargarWatchlist();
  }

  buscar() {
    if (!this.letra.trim()) return;

    this.api.buscarSeries(this.letra).subscribe({
      next: (resp) => this.resultados = resp,
      error: (err) => console.log("Error API:", err)
    });
  }

  cargarWatchlist() {
    const data = localStorage.getItem("mi_watchlist");
    this.watchlist = data ? JSON.parse(data) : [];
  }

  estaEnWatchlist(id: number) {
   return this.watchlist.some(s => s.serie_id === id);
  }

  toggleWatch(item: any) {
    const id = item.show.id;
    const rating = item.show.rating?.average ?? null;
    const premiered = item.show.premiered;

    const existe = this.estaEnWatchlist(id);

    if (existe) {
      this.watchlist = this.watchlist.filter(s => s.serie_id !== id);
    } else {
      const año = premiered ? premiered.substring(0, 4) : "----";

      this.watchlist.push({
        serie_id: id,
        titulo_formateado: `${item.show.name} (${año})`,
        es_top: rating !== null && rating >= 8
      });
    }

    localStorage.setItem("mi_watchlist", JSON.stringify(this.watchlist));
  }
}





