import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NinjasComponent } from './components/ninjas/ninjas.component';
import { MisionesComponent } from './components/misiones/misiones.component';
import { ReportesComponent } from './components/reportes/reportes.component';

const routes: Routes = [
  { path: '', redirectTo: '/ninjas', pathMatch: 'full' },
  { path: 'ninjas', component: NinjasComponent },
  { path: 'misiones', component: MisionesComponent },
  { path: 'reportes', component: ReportesComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }