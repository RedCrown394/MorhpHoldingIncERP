using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace MorphHoldingIncERPSystem.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Employees",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    EmployeeId = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    FirstName = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    MiddleName = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    LastName = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    PreferredName = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    PersonalEmail = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    CompanyEmail = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    DateOfBirth = table.Column<DateTime>(type: "datetime2", nullable: true),
                    Gender = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    Pronouns = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    MaritalStatus = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    Nationality = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    Ethnicity = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    DisabilityStatus = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    BloodType = table.Column<string>(type: "nvarchar(5)", maxLength: 5, nullable: false),
                    EmergencyContactName = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    EmergencyContactRelationship = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    EmergencyContactPhone = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    Department = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    DepartmentID = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    DepartmentHead = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    PositionTitle = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    JobCode = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    JobLevel = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    LocationType = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    EmploymentType = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    EmploymentStatus = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    HireDate = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ProbationEndDate = table.Column<DateTime>(type: "datetime2", nullable: true),
                    OfficeLocation = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    ScheduleType = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    CoreWorkingHours = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    WFHDaysPerWeek = table.Column<int>(type: "int", nullable: true),
                    OfficeDaysPerWeek = table.Column<int>(type: "int", nullable: true),
                    CompanyEquipment = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    BaseSalary = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    Currency = table.Column<string>(type: "nvarchar(3)", maxLength: 3, nullable: false),
                    PayFrequency = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    BonusEligibility = table.Column<bool>(type: "bit", nullable: true),
                    TargetBonusPercentage = table.Column<decimal>(type: "decimal(5,2)", nullable: true),
                    RetirementPlan = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    TShirtSize = table.Column<string>(type: "nvarchar(10)", maxLength: 10, nullable: false),
                    TechnicalSkills = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: false),
                    Certifications = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: false),
                    Languages = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    Education = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: false),
                    CareerAspirations = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: false),
                    StandardWorkweekHours = table.Column<int>(type: "int", nullable: true),
                    ClockInMethod = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    OvertimeEligibility = table.Column<bool>(type: "bit", nullable: true),
                    VacationDays = table.Column<int>(type: "int", nullable: true),
                    SickDays = table.Column<int>(type: "int", nullable: true),
                    PersonalDays = table.Column<int>(type: "int", nullable: true),
                    BackgroundCheckStatus = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    NDASigned = table.Column<bool>(type: "bit", nullable: true),
                    DataAccessLevel = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    SystemsAccess = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: false),
                    RequiredTrainingStatus = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "datetime2", nullable: true, defaultValueSql: "GETUTCDATE()")
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Employees", x => x.Id);
                });

            migrationBuilder.CreateIndex(
                name: "IX_Employees_CompanyEmail",
                table: "Employees",
                column: "CompanyEmail",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_Employees_Department",
                table: "Employees",
                column: "Department");

            migrationBuilder.CreateIndex(
                name: "IX_Employees_EmploymentStatus",
                table: "Employees",
                column: "EmploymentStatus");

            migrationBuilder.CreateIndex(
                name: "IX_Employees_LastName",
                table: "Employees",
                column: "LastName");

            migrationBuilder.CreateIndex(
                name: "IX_Employees_PositionTitle",
                table: "Employees",
                column: "PositionTitle");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Employees");
        }
    }
}
