import { Component, OnInit } from '@angular/core';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  standalone: false
})
export class InicioPage implements OnInit {
  
  // Categoría seleccionada por el usuario para filtrar
  public categoriaSeleccionada: string = 'todos';
  
  // Texto de búsqueda ingresado
  public filtroBusqueda: string = '';
  
  // Producto seleccionado para mostrar en el modal de detalles
  public selectedRepuesto: any = null;
  public isModalOpen: boolean = false;

  // Catálogo de repuestos enriquecido para el proyecto
  public repuestos = [
    {
      id: 1,
      nombre: 'Caucho Delantero 90/90-18',
      descripcion: 'Caucho de alta duración ideal para asfalto.',
      precio: 35.00,
      categoria: 'llantas',
      imagen: 'assets/images/caucho.png',
      stock: 15,
      favorito: false,
      especificaciones: 'Diámetro: 18 pulgadas. Ancho: 90 mm. Perfil: 90%. Banda de rodamiento optimizada para dispersión de agua. Ideal para uso diario urbano.'
    },
    {
      id: 2,
      nombre: 'Aceite Mineral 20W-50',
      descripcion: 'Aceite de motor 4 tiempos, protege y limpia.',
      precio: 6.50,
      categoria: 'aceites',
      imagen: 'assets/images/aceite.png',
      stock: 45,
      favorito: false,
      especificaciones: 'Viscosidad: 20W-50. Volumen: 1 Litro. Formulado con aditivos antidesgaste de alta calidad. Reduce la fricción del motor en altas temperaturas.'
    },
    {
      id: 3,
      nombre: 'Bujía NGK C7HSA',
      descripcion: 'Bujía de encendido para mejor rendimiento.',
      precio: 3.00,
      categoria: 'motor',
      imagen: 'assets/images/bujia.png',
      stock: 120,
      favorito: false,
      especificaciones: 'Modelo: C7HSA. Diámetro de rosca: 10mm. Longitud de rosca: 12.7mm. Electrodo de cobre. Asegura un encendido rápido y confiable.'
    },
    {
      id: 4,
      nombre: 'Pastillas de Freno',
      descripcion: 'Juego de pastillas de freno de disco.',
      precio: 8.00,
      categoria: 'frenos',
      imagen: 'assets/images/pastillas.png',
      stock: 5,
      favorito: false,
      especificaciones: 'Material: Compuesto orgánico de fricción media-alta. Alta resistencia a la fatiga térmica. Excelente respuesta de frenado en seco y húmedo.'
    },
    {
      id: 5,
      nombre: 'Kit de Cadena Reforzada 428H',
      descripcion: 'Transmisión final reforzada para mayor durabilidad.',
      precio: 22.50,
      categoria: 'motor',
      imagen: 'assets/images/cadena.png',
      stock: 8,
      favorito: false,
      especificaciones: 'Paso: 428H. Eslabones: 120. Fabricada con aleación de acero templado. Incluye piñón de ataque de 14 dientes y corona de 41 dientes.'
    },
    {
      id: 6,
      nombre: 'Filtro de Aire Deportivo',
      descripcion: 'Filtro lavable para optimizar entrada de aire.',
      precio: 12.00,
      categoria: 'motor',
      imagen: 'assets/images/filtro.png',
      stock: 3,
      favorito: false,
      especificaciones: 'Malla micrométrica lavable. Permite un mayor flujo de aire limpio al carburador. Aumenta ligeramente la aceleración del motor.'
    }
  ];

  constructor(private toastController: ToastController) { }

  ngOnInit() {
    // Al iniciar la página
  }

  // Filtrar los repuestos dinámicamente según la categoría y el término de búsqueda
  get repuestosFiltrados() {
    return this.repuestos.filter(item => {
      const coincideCategoria = this.categoriaSeleccionada === 'todos' || item.categoria === this.categoriaSeleccionada;
      const coincideBusqueda = item.nombre.toLowerCase().includes(this.filtroBusqueda.toLowerCase()) ||
                               item.descripcion.toLowerCase().includes(this.filtroBusqueda.toLowerCase());
      return coincideCategoria && coincideBusqueda;
    });
  }

  // Cambiar de categoría seleccionada
  cambiarCategoria(categoria: string) {
    this.categoriaSeleccionada = categoria;
  }

  // Alternar el estado de favorito
  toggleFavorito(repuesto: any, event: Event) {
    event.stopPropagation(); // Evitar que el clic en el favorito dispare eventos del contenedor
    repuesto.favorito = !repuesto.favorito;
    
    const mensaje = repuesto.favorito 
      ? `Agregado "${repuesto.nombre}" a favoritos` 
      : `Eliminado "${repuesto.nombre}" de favoritos`;
    
    this.mostrarToast(mensaje, repuesto.favorito ? 'secondary' : 'medium', repuesto.favorito ? 'heart' : 'heart-outline');
  }

  // Abrir modal con detalles del repuesto
  verDetalles(repuesto: any) {
    this.selectedRepuesto = repuesto;
    this.isModalOpen = true;
  }

  // Cerrar el modal de detalles
  cerrarModal() {
    this.isModalOpen = false;
    this.selectedRepuesto = null;
  }

  // Simulación de compra de repuesto
  async comprarRepuesto(producto: any, event: Event) {
    event.stopPropagation(); // Evitar que dispare el modal si se pulsa sobre el botón comprar en la tarjeta
    
    if (producto.stock <= 0) {
      await this.mostrarToast(`Lo sentimos, "${producto.nombre}" está agotado.`, 'danger', 'alert-circle');
      return;
    }

    producto.stock--; // Restamos del stock local
    await this.mostrarToast(`Has agregado "${producto.nombre}" al carrito.`, 'success', 'cart');
  }

  // Método auxiliar para mostrar notificaciones Toast elegantes
  async mostrarToast(mensaje: string, color: string, icono: string) {
    const toast = await this.toastController.create({
      message: mensaje,
      duration: 2500,
      color: color,
      icon: icono,
      position: 'bottom',
      cssClass: 'premium-toast'
    });
    await toast.present();
  }
}

