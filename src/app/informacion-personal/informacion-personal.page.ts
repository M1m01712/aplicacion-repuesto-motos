import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-informacion-personal',
  templateUrl: './informacion-personal.page.html',
  styleUrls: ['./informacion-personal.page.scss'],
  standalone: false
})
export class InformacionPersonalPage implements OnInit {

  // Objeto 'estudiante' que contiene la información personal solicitada para la evaluación.
  // Esta información será mostrada en la vista HTML usando Interpolación {{ }}.
  // Se declara como pública para que el archivo HTML pueda acceder a ella.
  public estudiante = {
    nombreCompleto: 'Arturo Natera',
    cedula: '16251597',
    carrera: 'Ingeniería en Informática / Programación',
    descripcion: 'Estudiante universitario desarrollando una aplicación de venta de repuestos de motos con Ionic Framework (Angular) para el proyecto de la materia de programación.',
    avatarUrl: 'https://ionicframework.com/docs/img/demos/avatar.svg' // Imagen de perfil por defecto de Ionic
  };

  constructor() { }

  ngOnInit() {
    // Este método se ejecuta cuando la página se inicializa en el ciclo de vida de Angular.
  }

}
