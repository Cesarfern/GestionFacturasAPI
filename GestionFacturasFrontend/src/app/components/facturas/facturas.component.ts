import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FacturaService } from '../../services/factura.service';
import { ClienteService } from '../../services/cliente.service';
import { Factura, Cliente } from '../../interfaces/api-models';

@Component({
  selector: 'app-facturas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './facturas.component.html',
  styleUrl: './facturas.component.css'
})
export class FacturasComponent implements OnInit {
  listaFacturas: Factura[] = [];
  listaClientes: Cliente[] = [];
  esEdicion: boolean = false;

  // Unificamos el objeto del formulario a "factura"
  factura: Factura = {
    id: 0,
    folio: '',
    descripcion: '',
    total: 0,
    clienteId: 0
  };

  constructor(
    private facturaService: FacturaService,
    private clienteService: ClienteService
  ) {}

  ngOnInit(): void {
    this.obtenerFacturas();
    this.obtenerClientes(); // Necesario para llenar el select de clientes
  }

  obtenerFacturas(): void {
    this.facturaService.getFacturas().subscribe({
      next: (data) => this.listaFacturas = data,
      error: (err: any) => console.error('Error al obtener facturas:', err)
    });
  }

  obtenerClientes(): void {
    this.clienteService.getClientes().subscribe({
      next: (data) => this.listaClientes = data,
      error: (err: any) => console.error('Error al obtener clientes:', err)
    });
  }

  // Método unificado para Crear o Editar
  guardarFactura(): void {
    if (!this.factura.folio || !this.factura.descripcion || this.factura.total <= 0 || !this.factura.clienteId) {
      alert('Por favor, llena todos los campos correctamente.');
      return;
    }

    // Aseguramos la conversión aquí mismo:
    this.factura.clienteId = Number(this.factura.clienteId);
    this.factura.id = Number(this.factura.id); // <-- Agrega también esta línea por seguridad

    if (this.esEdicion && this.factura.id) {
      // --- MODO EDICIÓN (PUT) ---
      this.facturaService.actualizarFactura(this.factura.id, this.factura).subscribe({
        next: () => {
          alert('¡Factura actualizada con éxito!');
          this.limpiarFormulario();
          this.obtenerFacturas();
        },
        error: (err: any) => {
          console.error('Error al actualizar factura:', err);
          alert('Hubo un error en el backend al actualizar.');
        }
      });
    } else {
      // --- MODO REGISTRO (POST) ---
      this.facturaService.crearFactura(this.factura).subscribe({
        next: () => {
          alert('¡Factura emitida con éxito!');
          this.limpiarFormulario();
          this.obtenerFacturas();
        },
        error: (err: any) => console.error('Error al emitir factura:', err)
      });
    }
  }

  seleccionarFactura(facturaSeleccionada: Factura): void {
    this.esEdicion = true;
    // Clonamos el objeto y mapeamos el clienteId explícitamente para el combo select
    this.factura = { ...facturaSeleccionada };
  }

  limpiarFormulario(): void {
    this.esEdicion = false;
    this.factura = { id: 0, folio: '', descripcion: '', total: 0, clienteId: 0 };
  }

  eliminarFactura(id: number | undefined): void {
    if (!id) return;
    const confirmar = confirm(`¿Estás seguro de que deseas eliminar la factura #${id}?`);
    if (confirmar) {
      this.facturaService.eliminarFactura(id).subscribe({
        next: () => {
          alert('¡Factura personalizada eliminada!');
          this.obtenerFacturas();
        },
        error: (err: any) => console.error('Error al borrar:', err)
      });
    }
  }
}
