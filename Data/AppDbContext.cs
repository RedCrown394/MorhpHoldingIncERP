// Data/AppDbContext.cs
using Microsoft.EntityFrameworkCore;
using MorphHoldingIncERPSystem.Models.Entities;

namespace MorphHoldingIncERPSystem.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<Employee> Employees { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            // Configure computed columns
            modelBuilder.Entity<Employee>()
                .Property(e => e.UpdatedAt)
                .HasDefaultValueSql("GETUTCDATE()")
                .ValueGeneratedOnAddOrUpdate();

            // Configure indexes
            modelBuilder.Entity<Employee>()
                .HasIndex(e => e.CompanyEmail)
                .IsUnique();

            //modelBuilder.Entity<Employee>()
            //    .HasIndex(e => e.CompanyEmail)
            //    .IsUnique()
            //    .HasFilter("[CompanyEmail] IS NOT NULL");


            modelBuilder.Entity<Employee>()
                .HasIndex(e => e.LastName);

            modelBuilder.Entity<Employee>()
                .HasIndex(e => e.Department);

            modelBuilder.Entity<Employee>()
                .HasIndex(e => e.EmploymentStatus);

            modelBuilder.Entity<Employee>()
                .HasIndex(e => e.PositionTitle);
        }
    }
}