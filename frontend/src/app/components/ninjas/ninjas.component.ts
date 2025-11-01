import { Component, OnInit } from '@angular/core';
import { NinjaService, Ninja } from '../../services/ninja.service';

@Component({
  selector: 'app-ninjas',
  templateUrl: './ninjas.component.html',  
  styleUrls: ['./ninjas.component.css']    
})
export class NinjasComponent implements OnInit {
  ninjas: Ninja[] = [];
  loading = false;
  editingNinja: Ninja | null = null;
  
  ninjaFormData = {
    nombre: '',
    rango: '',
    ataque: 0,
    defensa: 0,
    chakra: 0,
    aldea_id: 1
  };

  constructor(private ninjaService: NinjaService) {}

  ngOnInit() {
    this.loadNinjas();
  }

  loadNinjas() {
    this.loading = true;
    this.ninjaService.getNinjas().subscribe({
      next: (data) => {
        this.ninjas = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading ninjas:', error);
        this.loading = false;
        alert('Error al cargar ninjas: ' + error.error?.message);
      }
    });
  }

  onSubmit() {
    if (this.editingNinja) {
      this.ninjaService.updateNinja(this.editingNinja.id, this.ninjaFormData).subscribe({
        next: () => {
          this.loadNinjas();
          this.resetForm();
          alert('Ninja actualizado exitosamente!');
        },
        error: (error) => {
          console.error('Error updating ninja:', error);
          alert('Error al actualizar ninja: ' + error.error?.message);
        }
      });
    } else {
      this.ninjaService.createNinja(this.ninjaFormData).subscribe({
        next: () => {
          this.loadNinjas();
          this.resetForm();
          alert('Ninja creado exitosamente!');
        },
        error: (error) => {
          console.error('Error creating ninja:', error);
          alert('Error al crear ninja: ' + error.error?.message);
        }
      });
    }
  }

  editNinja(ninja: Ninja) {
    this.editingNinja = ninja;
    this.ninjaFormData = {
      nombre: ninja.nombre,
      rango: ninja.rango,
      ataque: ninja.ataque,
      defensa: ninja.defensa,
      chakra: ninja.chakra,
      aldea_id: ninja.aldea?.id || 1
    };
  }

  deleteNinja(id: number) {
    if (confirm('¿Estás seguro de eliminar este ninja?')) {
      this.ninjaService.deleteNinja(id).subscribe({
        next: () => {
          this.loadNinjas();
          alert('Ninja eliminado exitosamente!');
        },
        error: (error) => {
          console.error('Error deleting ninja:', error);
          alert('Error al eliminar ninja: ' + error.error?.message);
        }
      });
    }
  }

  cancelEdit() {
    this.editingNinja = null;
    this.resetForm();
  }

  resetForm() {
    this.ninjaFormData = {
      nombre: '',
      rango: '',
      ataque: 0,
      defensa: 0,
      chakra: 0,
      aldea_id: 1
    };
    this.editingNinja = null;
  }

  getMisionesCompletadas(ninja: Ninja): number {
    return ninja.misionesAsignadas?.filter(m => m.estado === 'completada').length || 0;
  }
}