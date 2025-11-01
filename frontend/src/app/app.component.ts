import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <div class="container">
      <header class="naruto-header">
        <h1>🏯 Sistema de Gestión Ninja - Konoha</h1>
        <nav>
          <a routerLink="/ninjas" routerLinkActive="active">Ninjas</a>
          <a routerLink="/misiones" routerLinkActive="active">Misiones</a>
          <a routerLink="/reportes" routerLinkActive="active">Reportes</a>
        </nav>
      </header>
      
      <main>
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .naruto-header {
      background: linear-gradient(135deg, #ff6b35, #f7931e);
      color: white;
      padding: 1rem;
      border-radius: 8px;
      margin-bottom: 2rem;
    }
    .naruto-header h1 {
      margin: 0;
      text-align: center;
    }
    .naruto-header nav {
      display: flex;
      justify-content: center;
      gap: 2rem;
      margin-top: 1rem;
    }
    .naruto-header nav a {
      color: white;
      text-decoration: none;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      transition: background-color 0.3s;
    }
    .naruto-header nav a:hover,
    .naruto-header nav a.active {
      background-color: rgba(255,255,255,0.2);
    }
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 1rem;
    }
  `]
})
export class AppComponent {
  title = 'Sistema Gestión Ninja';
}