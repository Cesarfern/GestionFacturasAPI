using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace GestionFacturasAPI.Models
{
    public class Factura
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [StringLength(50)]
        public string Folio { get; set; } = string.Empty; // Ejemplo: FAC-001

        [Required]
        [StringLength(250)]
        public string Descripcion { get; set; } = string.Empty;

        [Required]
        [Column(TypeName = "decimal(18,2)")]
        public decimal Total { get; set; }

        public DateTime FechaEmision { get; set; } = DateTime.UtcNow;

        [Required]
        [StringLength(20)]
        public string Estado { get; set; } = "Pendiente"; // Pendiente, Pagada, Cancelada

        // --- RELACIÓN CON CLIENTE ---

        [Required]
        public int ClienteId { get; set; } // Llave foránea

        [ForeignKey("ClienteId")]
        public Cliente? Cliente { get; set; } // Propiedad de navegación
    }
}