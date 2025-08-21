// Models/DTOs/EmployeeDTOs.cs
using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MorphHoldingIncERPSystem.Models.DTOs
{
    // Full DTO (for reads)
    public class EmployeeDTO
    {
        [Key]
        public int Id { get; set; }
        public string EmployeeId { get; set; }

        [Required, StringLength(50)]
        public string FirstName { get; set; }

        [StringLength(50)]
        public string? MiddleName { get; set; }

        [Required, StringLength(50)]
        public string LastName { get; set; }

        [StringLength(100)]
        public string? PreferredName { get; set; }

        [StringLength(100)]
        public string? PersonalEmail { get; set; }

        [StringLength(100)]
        public string? CompanyEmail { get; set; }   

        [DataType(DataType.Date)]
        public DateTime? DateOfBirth { get; set; }

        [StringLength(20)]
        public string? Gender { get; set; }

        [StringLength(50)]
        public string? Pronouns { get; set; }

        [StringLength(20)]
        public string MaritalStatus { get; set; }

        [StringLength(50)]
        public string Nationality { get; set; }

        [StringLength(50)]
        public string Ethnicity { get; set; }

        [StringLength(50)]
        public string DisabilityStatus { get; set; }

        [StringLength(5)]
        public string BloodType { get; set; }

        [StringLength(100)]
        public string EmergencyContactName { get; set; }

        [StringLength(50)]
        public string EmergencyContactRelationship { get; set; }

        [Phone, StringLength(20)]
        public string EmergencyContactPhone { get; set; }

        [Required, StringLength(50)]
        public string? Department { get; set; }

        [Required, StringLength(20)]
        public string DepartmentID { get; set; }

        [StringLength(100)]
        public string DepartmentHead { get; set; }

        [Required, StringLength(100)]
        public string? PositionTitle { get; set; }

        [StringLength(20)]
        public string JobCode { get; set; }

        [StringLength(50)]
        public string JobLevel { get; set; }

        [StringLength(20)]
        public string LocationType { get; set; }

        [Required, StringLength(20)]
        public string EmploymentType { get; set; }

        [Required, StringLength(20)]
        public string EmploymentStatus { get; set; }

        [DataType(DataType.Date)]
        public DateTime? HireDate { get; set; }

        [DataType(DataType.Date)]
        public DateTime? ProbationEndDate { get; set; }

        [StringLength(100)]
        public string OfficeLocation { get; set; }

        [StringLength(20)]
        public string ScheduleType { get; set; }

        [StringLength(50)]
        public string CoreWorkingHours { get; set; }

        [Range(0, 7)]
        public int? WFHDaysPerWeek { get; set; }

        [Range(0, 7)]
        public int? OfficeDaysPerWeek { get; set; }

        [StringLength(200)]
        public string CompanyEquipment { get; set; }

        [Column(TypeName = "decimal(18,2)"), Range(0, 1000000)]
        public decimal? BaseSalary { get; set; }

        [StringLength(3)]
        public string Currency { get; set; } = "USD";

        [StringLength(20)]
        public string PayFrequency { get; set; }

        public bool? BonusEligibility { get; set; }

        [Column(TypeName = "decimal(5,2)"), Range(0, 100)]
        public decimal? TargetBonusPercentage { get; set; }

        [StringLength(50)]
        public string RetirementPlan { get; set; }

        [StringLength(10)]
        public string TShirtSize { get; set; }

        [StringLength(500)]
        public string TechnicalSkills { get; set; }

        [StringLength(500)]
        public string Certifications { get; set; }

        [StringLength(200)]
        public string Languages { get; set; }

        [StringLength(500)]
        public string Education { get; set; }

        [StringLength(500)]
        public string CareerAspirations { get; set; }

        [Range(10, 80)]
        public int? StandardWorkweekHours { get; set; }

        [StringLength(50)]
        public string ClockInMethod { get; set; }

        public bool? OvertimeEligibility { get; set; }

        [Range(0, 365)]
        public int? VacationDays { get; set; }

        [Range(0, 365)]
        public int? SickDays { get; set; }

        [Range(0, 365)]
        public int? PersonalDays { get; set; }

        [StringLength(50)]
        public string? BackgroundCheckStatus { get; set; }

        public bool? NDASigned { get; set; }

        [StringLength(50)]
        public string DataAccessLevel { get; set; }

        [StringLength(500)]
        public string SystemsAccess { get; set; }

        [StringLength(100)]
        public string RequiredTrainingStatus { get; set; }

        public DateTime CreatedAt { get; set; }
        public DateTime? UpdatedAt { get; set; }
    }

    // DTO for creating employee
    public class EmployeeCreateDTO
    {
        [Required, StringLength(50)]
        public string FirstName { get; set; }

        [StringLength(50)]
        public string? MiddleName { get; set; }

        [Required, StringLength(50)]
        public string LastName { get; set; }

        [StringLength(100)]
        public string? PreferredName { get; set; }

        [EmailAddress, StringLength(100)]
        public string? PersonalEmail { get; set; }

        [EmailAddress, StringLength(100)]
        public string? CompanyEmail { get; set; }   // ✅ not required on create

        [DataType(DataType.Date)]
        public DateTime? DateOfBirth { get; set; }

        [StringLength(20)]
        public string? Gender { get; set; }

        [StringLength(50)]
        public string? Pronouns { get; set; }

        [StringLength(50)]
        public string? Department { get; set; }

        [StringLength(20)]
        public string? DepartmentID { get; set; }

        [StringLength(100)]
        public string? PositionTitle { get; set; }

        [Required, StringLength(20)]
        public string EmploymentType { get; set; }

        [Required, StringLength(20)]
        public string EmploymentStatus { get; set; }

        [DataType(DataType.Date)]
        public DateTime? HireDate { get; set; }

        [Column(TypeName = "decimal(18,2)"), Range(0, 1000000)]
        public decimal? BaseSalary { get; set; }
    }

    // DTO for updating employee
    public class EmployeeUpdateDTO
    {
        [StringLength(50)]
        public string FirstName { get; set; }

        [StringLength(50)]
        public string? MiddleName { get; set; }

        [StringLength(50)]
        public string LastName { get; set; }

        [StringLength(100)]
        public string? PreferredName { get; set; }

        [EmailAddress, StringLength(100)]
        public string? PersonalEmail { get; set; }

        [EmailAddress, StringLength(100)]
        public string? CompanyEmail { get; set; }

        [DataType(DataType.Date)]
        public DateTime? DateOfBirth { get; set; }

        [StringLength(20)]
        public string? Gender { get; set; }

        [StringLength(50)]
        public string? Pronouns { get; set; }

        [StringLength(50)]
        public string? Department { get; set; }

        [StringLength(100)]
        public string? PositionTitle { get; set; }

        [StringLength(20)]
        public string EmploymentStatus { get; set; }

        [Column(TypeName = "decimal(18,2)"), Range(0, 1000000)]
        public decimal? BaseSalary { get; set; }

        [StringLength(200)]
        public string CompanyEquipment { get; set; }

        [Range(0, 365)]
        public int? VacationDays { get; set; }

        [Range(0, 365)]
        public int? SickDays { get; set; }
    }
}
