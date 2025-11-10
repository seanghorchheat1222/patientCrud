using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using patientAPI.Models;

namespace patientAPI.Controllers
{

    [ApiController]
    [Route("api/[controller]")]
    public class PatientController : ControllerBase
    {
        private readonly PatientContext _context;

        public PatientController(PatientContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> Get()
        {
            var patients = await _context.Patients.ToListAsync();
            return Ok(patients);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var patient = await _context.Patients.FindAsync(id);

            if (patient == null)
                return NotFound("Patient not found!");
            
            return Ok(patient);
        }


        [HttpPost]
        public async Task<IActionResult> Post([FromBody] Patient patient)
        {
            await _context.Patients.AddAsync(patient);
            await _context.SaveChangesAsync();
            return Ok(patient);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Put(int id, [FromBody]  Patient patient )
        {
            if(id != patient.ID)
            {
                return BadRequest("PatientID mismatch!");
            }

            var existingPatient = await _context.Patients.FindAsync(id);
            if (existingPatient == null)
            {
                return NotFound("Patient not found!");
            }

            existingPatient.Name = patient.Name;
            existingPatient.Age = patient.Age;
            existingPatient.Gender = patient.Gender;
            existingPatient.Phone = patient.Phone;

            await _context.SaveChangesAsync();
            return Ok(existingPatient);
        }


        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var existingPatient = await _context.Patients.FindAsync(id);
            if(existingPatient == null)
            {
                return NotFound("Passenger not found!");
            }

            _context.Patients.Remove(existingPatient);
            await _context.SaveChangesAsync();
            return Ok();
        }
    }
}
