using Microsoft.EntityFrameworkCore;

namespace patientAPI.Models
{
    public class PatientContext : DbContext
    {
        public DbSet<Patient> Patients { get; set; }
        public PatientContext(DbContextOptions options): base(options) { }

        
    }
}
