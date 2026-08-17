using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using GestionFacturasAPI.Data;
using GestionFacturasAPI.Models;

namespace GestionFacturasAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class FacturasController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public FacturasController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/facturas (Trae todas las facturas con los datos de su cliente)
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Factura>>> GetFacturas()
        {
            return await _context.Facturas
                .Include(f => f.Cliente) // Hace un JOIN automático en SQL para traer el Cliente
                .ToListAsync();
        }

        // POST: api/facturas (Crea la factura en Railway)
        [HttpPost]
        public async Task<ActionResult<Factura>> PostFactura(Factura factura)
        {
            // Validamos que el cliente asociado realmente exista antes de guardar
            var clienteExiste = await _context.Clientes.AnyAsync(c => c.Id == factura.ClienteId);
            if (!clienteExiste)
            {
                return BadRequest(new { mensaje = "El ClienteId proporcionado no existe." });
            }

            factura.FechaEmision = DateTime.UtcNow;

            _context.Facturas.Add(factura);
            await _context.SaveChangesAsync();

            // Retorna la factura creada y limpia la referencia cíclica del JSON
            factura.Cliente = null!;
            return CreatedAtAction(nameof(GetFacturas), new { id = factura.Id }, factura);
        }

        //Actualizar
        [HttpPut("{id}")]
        public async Task<IActionResult> PutFactura(int id, Factura factura)
        {
            if (id != factura.Id)
            {
                return BadRequest("El ID de la factura no coincide.");
            }

            _context.Entry(factura).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!_context.Facturas.Any(e => e.Id == id))
                {
                    return NotFound("La factura no existe.");
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteFactura(int id)
        {
            var factura = await _context.Facturas.FindAsync(id);
            if (factura == null)
            {
                return NotFound(); // Retorna 404 si la factura no existe
            }

            _context.Facturas.Remove(factura);
            await _context.SaveChangesAsync();

            return NoContent(); // Retorna un estatus 204 exitoso sin contenido
        }
    }
}