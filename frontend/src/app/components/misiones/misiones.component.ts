import { Component, OnInit } from '@angular/core';
import { MisionService, Mision } from '../../services/mision.service';
import { NinjaService, Ninja } from '../../services/ninja.service';

@Component({
  selector: 'app-misiones',
  templateUrl: './misiones.component.html',
  styleUrls: ['./misiones.component.css']
})
export class MisionesComponent implements OnInit {
  misiones: Mision[] = [];
  ninjas: Ninja[] = [];
  loading = false;
  
  misionFormData = {
    nombre: '',
    rango: '',
    recompensa: 0,
    requisito_rango: '',
    descripcion: ''
  };

  asignacionData = {
    misionId: null as number | null,
    ninjaId: null as number | null
  };

  constructor(
    private misionService: MisionService,
    private ninjaService: NinjaService
  ) {}

  ngOnInit() {
    this.loadMisiones();
    this.loadNinjas();
  }

  loadMisiones() {
    this.loading = true;
    this.misionService.getMisiones().subscribe({
      next: (data) => {
        this.misiones = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading misiones:', error);
        this.loading = false;
        alert('Error al cargar misiones: ' + error.error?.message);
      }
    });
  }

  loadNinjas() {
    this.ninjaService.getNinjas().subscribe({
      next: (data) => this.ninjas = data,
      error: (error) => {
        console.error('Error loading ninjas:', error);
        alert('Error al cargar ninjas: ' + error.error?.message);
      }
    });
  }

  onSubmit() {
    this.misionService.createMision(this.misionFormData).subscribe({
      next: () => {
        this.loadMisiones();
        this.misionFormData = {
          nombre: '',
          rango: '',
          recompensa: 0,
          requisito_rango: '',
          descripcion: ''
        };
        alert('Misión creada exitosamente!');
      },
      error: (error) => {
        console.error('Error creating mision:', error);
        alert('Error al crear misión: ' + error.error?.message);
      }
    });
  }

  asignarMision() {
    if (this.asignacionData.misionId && this.asignacionData.ninjaId) {
      this.misionService.asignarMision(this.asignacionData.misionId, this.asignacionData.ninjaId).subscribe({
        next: () => {
          this.loadMisiones();
          this.asignacionData = { misionId: null, ninjaId: null };
          alert('Misión asignada exitosamente!');
        },
        error: (error) => {
          console.error('Error asignando misión:', error);
          alert('Error al asignar misión: ' + error.error?.message);
        }
      });
    }
  }

  completarMision(misionId: number, ninjaId: number) {
    if (confirm('¿Marcar esta misión como completada?')) {
      this.misionService.completarMision(misionId, ninjaId).subscribe({
        next: () => {
          this.loadMisiones();
          alert('Misión marcada como completada!');
        },
        error: (error) => {
          console.error('Error completando misión:', error);
          alert('Error al completar misión: ' + error.error?.message);
        }
      });
    }
  }
}