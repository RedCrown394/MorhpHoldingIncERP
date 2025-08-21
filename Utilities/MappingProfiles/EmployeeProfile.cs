// Utilities/MappingProfiles/EmployeeProfile.cs
using AutoMapper;
using MorphHoldingIncERPSystem.Models;
using MorphHoldingIncERPSystem.Models.DTOs;
using MorphHoldingIncERPSystem.Models.Entities;

namespace MorphHoldingIncERPSystem.Utilities.MappingProfiles
{
    public class EmployeeProfile : Profile
    {
        public EmployeeProfile()
        {
            // Employee to EmployeeDTO
            CreateMap<Employee, EmployeeDTO>();

            // EmployeeDTO to Employee
            CreateMap<EmployeeDTO, Employee>()
                .ForMember(dest => dest.EmployeeId, opt => opt.Ignore()) // Change from EmployeeId to EmployeeID
                .ForMember(dest => dest.CreatedAt, opt => opt.Ignore())
                .ForMember(dest => dest.UpdatedAt, opt => opt.Ignore());
            //    .ForMember(dest => dest.CompanyEmail, opt => opt.MapFrom(src =>
            //string.IsNullOrWhiteSpace(src.CompanyEmail) ? null : src.CompanyEmail));
        }
    }
}