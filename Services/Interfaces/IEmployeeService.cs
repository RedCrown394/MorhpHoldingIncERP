// Services/Interfaces/IEmployeeService.cs
using MorphHoldingIncERPSystem.Models.DTOs;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace MorphHoldingIncERPSystem.Services.Interfaces
{
    public interface IEmployeeService
    {
        Task<IEnumerable<EmployeeDTO>> GetAllEmployeesAsync();
        Task<EmployeeDTO> GetEmployeeByIdAsync(int id);
        Task<EmployeeDTO> CreateEmployeeAsync(EmployeeDTO employeeDto);
        Task UpdateEmployeeAsync(int id, EmployeeDTO employeeDto);
        Task DeleteEmployeeAsync(int id);
        Task<bool> EmployeeExistsAsync(int id);
        Task<IEnumerable<EmployeeDTO>> SearchEmployeesAsync(string searchTerm);
        // Removed GetEmployeesByDepartmentAsync as requested
    }
}