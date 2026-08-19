export interface Cliente {
  id?: number; // El signo ? significa opcional, porque .NET genera el ID automáticamente
  nombre: string;
  rfc: string;
  correo: string;
  fechaRegistro?: string;
}

export interface Factura {
  id?: number;
  clienteId: number;
  folio: string;
  total: number;
  descripcion: string;
  fechaEmision?: string;
  cliente?: Cliente;
}
