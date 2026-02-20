import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { SeriesService } from '../../services/series-service';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit{

  series: any[] = [];
  serie: any;

  constructor(private seriesService: SeriesService){}

  ngOnInit(): void {
    this.seriesService
    .getSeries()
    .subscribe({
      next: (Response) => {
        this.series = Response
          //console.log('Respuesta completa:', Response); //comprobaciones
      },

      error: (err) => {
        console.error('Error al cargar las series', err)
      }
    })
  }

}
