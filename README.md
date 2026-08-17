# GestionFacturasAPI 🧾💼

¡Bienvenido a **GestionFacturasAPI**! Este es un sistema moderno de facturación y gestión de ingresos desarrollado con una arquitectura desacoplada. Cuenta con una **Web API** en el backend (.NET) y un cliente interactivo tipo **SPA (Single Page Application)** en el frontend (Angular).

---

## 🚀 Tecnologías Utilizadas

### Backend (`/GestionFacturasAPI`)
* **.NET (C#)** - Framework para el desarrollo de APIs REST.
* **Entity Framework Core** - ORM para la persistencia y mapeo de datos.
* **SQL Server** - Motor de base de datos relacional.

### Frontend (`/GestionFacturasFrontend`)
* **Angular** - Framework web para la interfaz de usuario reactiva y modular.
* **TypeScript** - Lenguaje base para el desarrollo del frontend.
* **HTML5 / CSS3 / Bootstrap / Tailwind** - Maquetado y diseño responsivo.

---

## ✨ Características Principales

* **Gestión de Clientes (CRUD):** Registro, consulta, edición y eliminación de clientes.
* **Gestión de Facturas (CRUD):** Creación de comprobantes, desglose de impuestos e importes finales.
* **Consumo de API REST:** Frontend en Angular sincronizado en tiempo real mediante peticiones HTTP.
* **Arquitectura Limpia:** Separación clara de responsabilidades (Controladores, Servicios y Capa de Datos).

---

## ⚙️ Configuración e Instalación Local

Sigue estos pasos para ejecutar la solución en tu equipo:

### Requisitos Previos
* **.NET SDK** (versión 8.0 o superior)
* **Node.js** y **Angular CLI**
* **SQL Server** activo

### 1. Backend (.NET)

# Navegar a la carpeta del backend
cd GestionFacturasAPI

# Restaurar dependencias
dotnet restore

# Aplicar migraciones en la base de datos
dotnet ef database update

# Ejecutar el servidor
dotnet run


### 2. Frontend (Angular)

# Navegar a la carpeta del frontend
cd GestionFacturasFrontend

# Instalar paquetes de Node
npm install

# Iniciar servidor de desarrollo
ng serve -o