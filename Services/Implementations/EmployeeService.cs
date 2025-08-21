// Services/Implementations/EmployeeService.cs
using AutoMapper;
using Microsoft.EntityFrameworkCore;
using MorphHoldingIncERPSystem.Data;
using MorphHoldingIncERPSystem.Models;
using MorphHoldingIncERPSystem.Models.DTOs;
using MorphHoldingIncERPSystem.Models.Entities;
using MorphHoldingIncERPSystem.Services.Interfaces;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace MorphHoldingIncERPSystem.Services.Implementations
{
    public class EmployeeService : IEmployeeService
    {
        private readonly AppDbContext _context;
        private readonly IMapper _mapper;

        public EmployeeService(AppDbContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }

        public async Task<IEnumerable<EmployeeDTO>> GetAllEmployeesAsync()
        {
            var employees = await _context.Employees.ToListAsync();
            return _mapper.Map<IEnumerable<EmployeeDTO>>(employees);
        }

        public async Task<EmployeeDTO> GetEmployeeByIdAsync(int id)
        {
            var employee = await _context.Employees.FindAsync(id);
            return _mapper.Map<EmployeeDTO>(employee);
        }

        public async Task<EmployeeDTO> CreateEmployeeAsync(EmployeeDTO employeeDto)
        {
            var employee = _mapper.Map<Employee>(employeeDto);
            employee.CreatedAt = DateTime.UtcNow;

            // Generate employee number (backend-generated ID)
            employee.EmployeeId = await GenerateEmployeeNumberAsync(); // Change from EmployeeId to EmployeeID

            // Handle empty CompanyEmail to prevent duplicate empty strings
            if (string.IsNullOrWhiteSpace(employee.CompanyEmail))
            {
                employee.CompanyEmail = null; // Set to NULL instead of empty string
            }


            _context.Employees.Add(employee);
            await _context.SaveChangesAsync();

            return _mapper.Map<EmployeeDTO>(employee);
        }


        public async Task UpdateEmployeeAsync(int id, EmployeeDTO employeeDto)
        {
            var employee = await _context.Employees.FindAsync(id);
            if (employee == null)
            {
                throw new KeyNotFoundException($"Employee with ID {id} not found.");
            }

            // Prevent updating the backend-generated employee number
            var originalEmployeeID = employee.EmployeeId; // Change from EmployeeId to EmployeeID
            _mapper.Map(employeeDto, employee);
            employee.EmployeeId = originalEmployeeID; // Change from EmployeeId to EmployeeID
            employee.UpdatedAt = DateTime.UtcNow;

            _context.Entry(employee).State = EntityState.Modified;
            await _context.SaveChangesAsync();
        }

        public async Task DeleteEmployeeAsync(int id)
        {
            var employee = await _context.Employees.FindAsync(id);
            if (employee == null)
            {
                throw new KeyNotFoundException($"Employee with ID {id} not found.");
            }

            _context.Employees.Remove(employee);
            await _context.SaveChangesAsync();
        }

        public async Task<bool> EmployeeExistsAsync(int id)
        {
            return await _context.Employees.AnyAsync(e => e.Id == id);
        }

        public async Task<IEnumerable<EmployeeDTO>> SearchEmployeesAsync(string searchTerm)
        {
            var employees = await _context.Employees
                .Where(e =>
                    e.FirstName.Contains(searchTerm) ||
                    e.LastName.Contains(searchTerm) ||
                    e.CompanyEmail.Contains(searchTerm) ||
                    e.PositionTitle.Contains(searchTerm) ||
                    e.EmployeeId.Contains(searchTerm)) // Change from EmployeeId to EmployeeID
                .ToListAsync();

            return _mapper.Map<IEnumerable<EmployeeDTO>>(employees);
        }

        // Private method to generate employee number - FIXED
        private async Task<string> GenerateEmployeeNumberAsync()
        {
            var latestEmployee = await _context.Employees
                .OrderByDescending(e => e.Id)
                .FirstOrDefaultAsync();

            int nextNumber = 1;

            if (latestEmployee != null && !string.IsNullOrEmpty(latestEmployee.EmployeeId)) // Change here
            {
                var numberPart = latestEmployee.EmployeeId.Split('-').Last(); // Change here
                if (int.TryParse(numberPart, out int lastNumber))
                {
                    nextNumber = lastNumber + 1;
                }
                else
                {
                    nextNumber = await _context.Employees.CountAsync() + 1;
                }
            }
            else
            {
                nextNumber = 1;
            }

            return $"EMP-{nextNumber:D5}";
        }
    }
}