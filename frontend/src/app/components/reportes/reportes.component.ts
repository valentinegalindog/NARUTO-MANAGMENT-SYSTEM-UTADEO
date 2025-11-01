import { Component, OnInit } from '@angular/core';
import { ReporteService } from '../../services/reporte.service';

@Component({
  selector: 'app-reportes',
  templateUrl: './reportes.component.html',
  styleUrls: ['./reportes.component.css']
})
export class ReportesComponent implements OnInit {
  reporteNinjas: any = null;
  reporteMisiones: any = null;
  cargandoNinjas = false;
  cargandoMisiones = false;

  constructor(private reporteService: ReporteService) {}

  ngOnInit() {
    this.generarReporteNinjas();
    this.generarReporteMisiones();
  }

  generarReporteNinjas() {
    this.cargandoNinjas = true;
    this.reporteService.getReporteNinjas().subscribe({
      next: (data) => {
        this.reporteNinjas = data;
        this.cargandoNinjas = false;
      },
      error: (error) => {
        console.error('Error generando reporte ninjas:', error);
        alert('Error al generar reporte de ninjas: ' + error.error?.message);
        this.cargandoNinjas = false;
      }
    });
  }

  generarReporteMisiones() {
    this.cargandoMisiones = true;
    this.reporteService.getReporteMisiones().subscribe({
      next: (data) => {
        this.reporteMisiones = data;
        this.cargandoMisiones = false;
      },
      error: (error) => {
        console.error('Error generando reporte misiones:', error);
        alert('Error al generar reporte de misiones: ' + error.error?.message);
        this.cargandoMisiones = false;
      }
    });
  }

  obtenerRangosNinjas(): string[] {
    return ['Genin', 'Chūnin', 'Jōnin'];
  }

  obtenerRangosMisiones(): string[] {
    return ['D', 'C', 'B', 'A', 'S'];
  }
}