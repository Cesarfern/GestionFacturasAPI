using Microsoft.EntityFrameworkCore;
using GestionFacturasAPI.Models;

namespace GestionFacturasAPI.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options)
        {
        }

        // Aquí le decimos qué clases queremos que se transformen en tablas reales
        public DbSet<Cliente> Clientes { get; set; }
        public DbSet<Factura> Facturas { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Configuración adicional opcional: Asegura precisión de decimales en la Base de Datos
            modelBuilder.Entity<Factura>()
                .Property(f => f.Total)
                .HasPrecision(18, 2);
        }
    }
}
