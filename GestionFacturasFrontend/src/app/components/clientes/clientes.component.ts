import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // <-- Importamos FormsModule para usar formularios
import { ClienteService } from '../../services/cliente.service';
import { Cliente } from '../../interfaces/api-models';

@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [CommonModule, FormsModule], // <-- Lo registramos aquí
  templateUrl: './clientes.component.html',
  styleUrl: './clientes.component.css'
})
export class ClientesComponent implements OnInit {
  listaClientes: Cliente[] = [];
  esEdicion: boolean = false;

  // Se cambió "nuevoCliente" por "cliente" para que coincida con tus métodos de abajo y el HTML
  cliente: Cliente = {
    id: 0,
    nombre: '',
    rfc: '',
    correo: ''
  };

  constructor(private clienteService: ClienteService) {}

  ngOnInit(): void {
    this.obtenerClientes();
  }

  obtenerClientes(): void {
    this.clienteService.getClientes().subscribe({
      next: (data) => {
        this.listaClientes = data;
      },
      error: (err) => {
        console.error('Error al conectar con la API:', err);
      }
    });
  }

  // Método que se activará al presionar el botón de "Guardar" o "Actualizar"
  // Método que se activará al presionar el botón de "Guardar" o "Actualizar"
  guardarCliente(): void {
    // Validamos que los campos tengan datos
    if (!this.cliente.nombre || !this.cliente.rfc || !this.cliente.correo) {
      alert('Por favor, llena todos los campos.');
      return;
    }

    if (this.esEdicion && this.cliente.id) {
      // --- MODO EDICIÓN (PUT) ---
      this.clienteService.actualizarCliente(this.cliente.id, this.cliente).subscribe({
        next: () => {
          alert('¡Cliente actualizado con éxito!');
          this.limpiarFormulario();
          this.obtenerClientes();
        },
        error: (err: any) => console.error('Error al actualizar:', err) // <-- Corregido el tipo aquí
      });
    } else {
      // --- MODO REGISTRO (POST) ---
      // Se cambió .registrarCliente por .crearCliente para que coincida con tu servicio original
      this.clienteService.crearCliente(this.cliente).subscribe({
        next: () => {
          alert('¡Cliente registrado con éxito!');
          this.limpiarFormulario();
          this.obtenerClientes();
        },
        error: (err: any) => console.error('Error al registrar:', err) // <-- Corregido el tipo aquí
      });
    }
  }

  // Función para activar el modo edición y subir los datos al formulario
  seleccionarCliente(clienteSeleccionado: Cliente): void {
    this.esEdicion = true;
    // Clonamos el objeto para no modificar la tabla directamente mientras escribimos
    this.cliente = { ...clienteSeleccionado };
  }

  // Función para resetear el formulario si el usuario se arrepiente o termina de guardar
  limpiarFormulario(): void {
    this.esEdicion = false;
    this.cliente = { id: 0, nombre: '', rfc: '', correo: '' };
  }

  eliminarCliente(id: number | undefined): void {
    if (!id) return;
    const confirmar = confirm(`¿Estás seguro de que deseas eliminar al cliente #${id}?`);

    if (confirmar) {
      this.clienteService.eliminarCliente(id).subscribe({
        next: () => {
          alert('¡Cliente eliminado con éxito!');
          this.obtenerClientes(); // Recarga la lista en pantalla
        },
        error: (err) => {
          console.error(err);
          alert('No se pudo eliminar el cliente. Asegúrate de que no tenga facturas asociadas.');
        }
      });
    }
  }
}
