import { Component } from '@angular/core';
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  // appPages es un arreglo que define las opciones de nuestro menú lateral.
  // Cada objeto contiene un título, la URL a la que navegará y el icono a mostrar.
  public appPages = [
    { title: 'Inicio', url: '/inicio', icon: 'home' },
    { title: 'Reportes', url: '/reportes', icon: 'bar-chart' },
    { title: 'Información Personal', url: '/informacion-personal', icon: 'person' },
    { title: 'Contacto', url: '/contacto', icon: 'mail' },
  ];
  constructor() {}
}
