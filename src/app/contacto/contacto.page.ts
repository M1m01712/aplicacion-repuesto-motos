import { Component, OnInit } from '@angular/core';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-contacto',
  templateUrl: './contacto.page.html',
  styleUrls: ['./contacto.page.scss'],
  standalone: false
})
export class ContactoPage implements OnInit {

  // Objeto 'contacto' que guardará los datos ingresados por el usuario en el formulario.
  // Gracias a [(ngModel)] (Two-way data binding), estos valores se actualizan automáticamente desde el HTML.
  public contacto = {
    nombre: '',
    correo: '',
    mensaje: ''
  };

  // Inyectamos ToastController para poder mostrar una pequeña notificación al usuario cuando envíe el formulario.
  constructor(private toastController: ToastController) { }

  ngOnInit() {
  }

  // Método que se ejecuta cuando el usuario presiona el botón de enviar en el formulario.
  // Es una función asíncrona (async) porque mostrar un Toast en Ionic devuelve una Promesa.
  async enviarFormulario() {
    // Validamos que los campos no estén vacíos antes de "enviar"
    if (this.contacto.nombre.trim() === '' || this.contacto.correo.trim() === '' || this.contacto.mensaje.trim() === '') {
      this.mostrarToast('Por favor, completa todos los campos.', 'danger', 'close-circle');
      return; // Detenemos la ejecución si falta algún campo
    }

    // Aquí normalmente haríamos una petición HTTP (POST) a un servidor o API.
    // Para esta evaluación, solo simularemos que se envió correctamente.
    
    // Mostramos el mensaje de éxito
    await this.mostrarToast('Mensaje enviado correctamente. Te contactaremos pronto.', 'success', 'checkmark-circle');

    // Limpiamos los campos del formulario reseteando el objeto 'contacto'
    this.contacto = {
      nombre: '',
      correo: '',
      mensaje: ''
    };
  }

  // Método auxiliar (helper) para crear y mostrar el Toast (notificación) reutilizable.
  async mostrarToast(mensaje: string, color: string, icono: string) {
    const toast = await this.toastController.create({
      message: mensaje,
      duration: 3000, // Duración de 3 segundos
      color: color,
      icon: icono,
      position: 'bottom' // Posición en la parte inferior de la pantalla
    });
    await toast.present();
  }

}
