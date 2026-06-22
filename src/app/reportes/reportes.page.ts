import { Component, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { ToastController } from '@ionic/angular';
import { Chart, registerables } from 'chart.js';
import * as XLSX from 'xlsx';

Chart.register(...registerables);

@Component({
  selector: 'app-reportes',
  templateUrl: './reportes.page.html',
  styleUrls: ['./reportes.page.scss'],
  standalone: false
})
export class ReportesPage implements OnInit, AfterViewInit {
  @ViewChild('reporteCanvas') private reporteCanvas!: ElementRef;
  private chartInstance: any;

  // Filtro de búsqueda para la tabla
  public filtroTabla: string = '';

  // Columna de ordenación actual y dirección
  public columnaOrden: string = 'id';
  public ordenAscendente: boolean = true;

  // Tipo de métrica para el gráfico ('unidades' | 'ingresos' | 'stock')
  public metricaGrafico: string = 'unidades';

  // Datos del reporte (Inventario y Ventas)
  public reportesData = [
    { id: 1, nombre: 'Caucho Delantero 90/90-18', categoria: 'llantas', stock: 15, vendido: 120, precio: 35.00, ingresos: 4200.00 },
    { id: 2, nombre: 'Aceite Mineral 20W-50', categoria: 'aceites', stock: 45, vendido: 190, precio: 6.50, ingresos: 1235.00 },
    { id: 3, nombre: 'Bujía NGK C7HSA', categoria: 'motor', stock: 120, vendido: 300, precio: 3.00, ingresos: 900.00 },
    { id: 4, nombre: 'Pastillas de Freno', categoria: 'frenos', stock: 5, vendido: 250, precio: 8.00, ingresos: 2000.00 },
    { id: 5, nombre: 'Kit de Cadena Reforzada 428H', categoria: 'motor', stock: 8, vendido: 90, precio: 22.50, ingresos: 2025.00 },
    { id: 6, nombre: 'Filtro de Aire Deportivo', categoria: 'motor', stock: 3, vendido: 40, precio: 12.00, ingresos: 480.00 }
  ];

  constructor(private toastController: ToastController) { }

  ngOnInit() {
  }

  ngAfterViewInit() {
    this.generarGrafico();
  }

  // Generar y renderizar gráfico usando Chart.js
  generarGrafico() {
    if (this.chartInstance) {
      this.chartInstance.destroy(); // Destruir gráfico anterior si existe
    }

    const labels = this.reportesData.map(item => item.nombre.split(' ')[0] + ' ' + (item.nombre.split(' ')[1] || ''));
    let dataGrafico: number[] = [];
    let labelDataset = '';
    let backgroundColor = '';
    let borderColor = '';

    if (this.metricaGrafico === 'unidades') {
      dataGrafico = this.reportesData.map(item => item.vendido);
      labelDataset = 'Unidades Vendidas (Este Mes)';
      backgroundColor = 'rgba(137, 180, 250, 0.5)'; // Azul pastel Catppuccin
      borderColor = 'rgba(137, 180, 250, 1)';
    } else if (this.metricaGrafico === 'ingresos') {
      dataGrafico = this.reportesData.map(item => item.ingresos);
      labelDataset = 'Ingresos Totales ($ USD)';
      backgroundColor = 'rgba(166, 227, 161, 0.5)'; // Verde pastel Catppuccin
      borderColor = 'rgba(166, 227, 161, 1)';
    } else {
      dataGrafico = this.reportesData.map(item => item.stock);
      labelDataset = 'Stock en Almacén (Disponibilidad)';
      backgroundColor = 'rgba(245, 194, 231, 0.5)'; // Rosa pastel Catppuccin
      borderColor = 'rgba(245, 194, 231, 1)';
    }

    this.chartInstance = new Chart(this.reporteCanvas.nativeElement, {
      type: this.metricaGrafico === 'stock' ? 'bar' : 'line',
      data: {
        labels: labels,
        datasets: [{
          label: labelDataset,
          data: dataGrafico,
          backgroundColor: backgroundColor,
          borderColor: borderColor,
          borderWidth: 2,
          fill: this.metricaGrafico !== 'stock',
          tension: 0.3
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: { color: '#cdd6f4', font: { weight: 'bold' } }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: { color: '#a6adc8' },
            grid: { color: '#313244' }
          },
          x: {
            ticks: { color: '#a6adc8' },
            grid: { color: '#313244' }
          }
        }
      }
    });
  }

  // Evento al cambiar métrica
  cambiarMetrica(event: any) {
    this.metricaGrafico = event.detail.value;
    this.generarGrafico();
  }

  // Filtrado y ordenamiento dinámico de la tabla
  get datosFiltrados() {
    let result = this.reportesData.filter(item => {
      return item.nombre.toLowerCase().includes(this.filtroTabla.toLowerCase()) ||
             item.categoria.toLowerCase().includes(this.filtroTabla.toLowerCase());
    });

    // Ordenamiento
    result.sort((a: any, b: any) => {
      let valA = a[this.columnaOrden];
      let valB = b[this.columnaOrden];

      if (typeof valA === 'string') {
        valA = valA.toLowerCase();
        valB = valB.toLowerCase();
      }

      if (valA < valB) return this.ordenAscendente ? -1 : 1;
      if (valA > valB) return this.ordenAscendente ? 1 : -1;
      return 0;
    });

    return result;
  }

  // Lógica de ordenar por columna
  ordenarPor(columna: string) {
    if (this.columnaOrden === columna) {
      this.ordenAscendente = !this.ordenAscendente;
    } else {
      this.columnaOrden = columna;
      this.ordenAscendente = true;
    }
  }

  // Exportar datos del reporte a Excel
  async exportarAExcel() {
    try {
      // 1. Dar formato a los datos para la hoja de cálculo
      const datosExcel = this.reportesData.map(item => ({
        'Código ID': item.id,
        'Nombre del Repuesto': item.nombre,
        'Categoría': item.categoria.charAt(0).toUpperCase() + item.categoria.slice(1),
        'Precio Unitario ($)': item.precio,
        'Unidades Vendidas': item.vendido,
        'Ingresos Totales ($)': item.ingresos,
        'Stock Disponible': item.stock,
        'Estado de Stock': item.stock > 10 ? 'Suficiente' : (item.stock > 0 ? 'Bajo' : 'Agotado')
      }));

      // 2. Crear la hoja (worksheet) a partir del JSON estructurado
      const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(datosExcel);

      // Opcional: Configurar anchos de columna para mejor visualización
      const wscols = [
        { wch: 10 }, // ID
        { wch: 30 }, // Nombre
        { wch: 15 }, // Categoría
        { wch: 18 }, // Precio
        { wch: 18 }, // Unidades vendidas
        { wch: 18 }, // Ingresos
        { wch: 18 }, // Stock
        { wch: 18 }  // Estado
      ];
      ws['!cols'] = wscols;

      // 3. Crear el libro de trabajo (workbook)
      const wb: XLSX.WorkBook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Repuestos Venezuela');

      // 4. Escribir y descargar el archivo
      XLSX.writeFile(wb, 'Reporte_Inventario_y_Ventas.xlsx');

      await this.mostrarToast('¡Reporte exportado exitosamente a Excel!', 'success', 'download-outline');
    } catch (error) {
      console.error(error);
      await this.mostrarToast('Error al exportar a Excel.', 'danger', 'alert-circle-outline');
    }
  }

  // Método auxiliar para Toast
  async mostrarToast(mensaje: string, color: string, icono: string) {
    const toast = await this.toastController.create({
      message: mensaje,
      duration: 3000,
      color: color,
      icon: icono,
      position: 'bottom'
    });
    await toast.present();
  }
}
