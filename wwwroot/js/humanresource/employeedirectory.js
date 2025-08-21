const EMPLOYEES_API = "/api/humanresource/employees";
let employees = [];

// DOM Elements
let addEmployeeModal, editEmployeeModal, deleteEmployeeModal;

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Get modal elements
    addEmployeeModal = document.getElementById("addEmployeeModal");
    editEmployeeModal = document.getElementById("editEmployeeModal");
    deleteEmployeeModal = document.getElementById("deleteEmployeeModal");

    // Set up form submissions
    const addForm = document.getElementById("addEmployeeForm");
    if (addForm) {
        addForm.addEventListener("submit", handleAddEmployeeSubmit);
    }

    const editForm = document.getElementById("editEmployeeForm");
    if (editForm) {
        editForm.addEventListener("submit", handleEditEmployeeSubmit);
    }

    // Initialize if on employee directory
    if (document.querySelector('.hr-tab[data-tab="employeeDirectory"].active')) {
        initializeEmployeeDirectory();
    }
});

// Show Add Employee Modal
window.showAddEmployeeModal = () => {
    if (!addEmployeeModal) return;

    addEmployeeModal.classList.remove("hidden");
    document.getElementById("FirstName").focus();
};

// Hide Add Employee Modal
window.hideAddEmployeeModal = () => {
    if (!addEmployeeModal) return;

    addEmployeeModal.classList.add("hidden");
    document.getElementById("addEmployeeForm").reset();
};

// Show Edit Employee Modal
window.showEditEmployeeModal = async (employeeId) => {
    try {
        if (!editEmployeeModal) return;

        // Fetch employee details
        const response = await fetch(`${EMPLOYEES_API}/${employeeId}`);
        if (!response.ok) throw new Error("Failed to load employee");

        const employee = await response.json();

        // Fill form with employee data
        document.getElementById("editEmployeeId").value = employee.employeeId;
        document.getElementById("editFirstName").value = employee.firstName;
        document.getElementById("editLastName").value = employee.lastName;
        document.getElementById("editEmail").value = employee.email;
        document.getElementById("editDepartment").value = employee.departmentId;
        document.getElementById("editPosition").value = employee.positionTitle;
        document.getElementById("editEmploymentType").value = employee.employmentType;
        document.getElementById("editEmploymentStatus").value = employee.employmentStatus;

        // Show modal
        editEmployeeModal.classList.remove("hidden");
        document.getElementById("editFirstName").focus();
    } catch (error) {
        console.error("Error loading employee for edit:", error);
        alert(error.message);
    }
};

// Hide Edit Employee Modal
window.hideEditEmployeeModal = () => {
    if (!editEmployeeModal) return;

    editEmployeeModal.classList.add("hidden");
    document.getElementById("editEmployeeForm").reset();
};

// Show Delete Employee Modal
window.showDeleteEmployeeModal = (employeeId) => {
    if (!deleteEmployeeModal) return;

    document.getElementById("deleteEmployeeId").value = employeeId;
    deleteEmployeeModal.classList.remove("hidden");
};

// Hide Delete Employee Modal
window.hideDeleteEmployeeModal = () => {
    if (!deleteEmployeeModal) return;

    deleteEmployeeModal.classList.add("hidden");
};

async function handleAddEmployeeSubmit(e) {
    e.preventDefault();
    const submitButton = e.target.querySelector('button[type="submit"]');
    if (!submitButton) {
        console.error("Submit button not found");
        return;
    }

    const originalText = submitButton.textContent;

    try {
        submitButton.disabled = true;
        submitButton.textContent = "Saving...";

        // Helper function to get form values
        const getValue = (id) => {
            const element = document.getElementById(id);
            return element ? element.value.trim() : '';
        };

        const getOptionalValue = (id) => {
            const element = document.getElementById(id);
            return element ? element.value.trim() : null;
        };

        const getNumberValue = (id) => {
            const element = document.getElementById(id);
            return element && element.value.trim() !== '' ? parseFloat(element.value.trim()) : null;
        };

        const getIntValue = (id) => {
            const element = document.getElementById(id);
            return element && element.value.trim() !== '' ? parseInt(element.value.trim()) : null;
        };

        const getBooleanValue = (id) => {
            const element = document.getElementById(id);
            if (!element) return null;

            // Handle select elements with Yes/No values
            if (element.tagName === 'SELECT') {
                return element.value === 'Yes';
            }

            // Handle checkboxes
            return element.checked;
        };

        const getDateValue = (id) => {
            const element = document.getElementById(id);
            return element && element.value.trim() !== '' ? new Date(element.value.trim()).toISOString() : null;
        };

        // Get all required field values (excluding auto-generated fields)
        const requiredFields = [
            { id: "FirstName", name: "First Name" },
            { id: "LastName", name: "Last Name" },
            { id: "PersonalEmail", name: "Personal Email" },
            { id: "Department", name: "Department" },
            { id: "PositionTitle", name: "Position Title" },
            { id: "EmploymentType", name: "Employment Type" },
            { id: "EmploymentStatus", name: "Employment Status" },
            { id: "Gender", name: "Gender" },
            { id: "MaritalStatus", name: "Marital Status" },
            { id: "Nationality", name: "Nationality" },
            { id: "EmergencyContactName", name: "Emergency Contact Name" },
            { id: "EmergencyContactRelationship", name: "Emergency Contact Relationship" },
            { id: "EmergencyContactPhone", name: "Emergency Contact Phone" },
            { id: "JobCode", name: "Job Code" },
            { id: "JobLevel", name: "Job Level" },
            { id: "LocationType", name: "Location Type" },
            { id: "CompanyEquipment", name: "Company Equipment" },
            { id: "BaseSalary", name: "Base Salary" },
            { id: "Currency", name: "Currency" },
            { id: "PayFrequency", name: "Pay Frequency" },
            { id: "RetirementPlan", name: "Retirement Plan" },
            { id: "TShirtSize", name: "T-Shirt Size" },
            { id: "Education", name: "Education" },
            { id: "ClockInMethod", name: "Clock-in Method" },
            { id: "DataAccessLevel", name: "Data Access Level" },
            { id: "SystemsAccess", name: "Systems Access" },
            { id: "RequiredTrainingStatus", name: "Required Training Status" }
        ];

        // Check all required fields
        const missingFields = [];
        const fieldValues = {};

        requiredFields.forEach(field => {
            const value = getValue(field.id);
            fieldValues[field.id] = value;
            if (!value) {
                missingFields.push(field.name);
            }
        });

        if (missingFields.length > 0) {
            throw new Error(`Please fill all required fields: ${missingFields.join(', ')}`);
        }

        // Generate a dummy Department ID for testing
        const departmentID = getValue("DepartmentID") || "DEPT-" + Math.floor(1000 + Math.random() * 9000);

        // Generate a temporary Employee ID for testing (can be removed if backend handles it)
        const employeeId = getValue("EmployeeId") || "EMP-" + Math.floor(10000 + Math.random() * 90000);

        // Collect all form data according to database schema
        const employeeData = {
            // Add Employee ID for testing (remove if backend generates it)
            employeeId: employeeId,

            // Personal Information
            firstName: fieldValues.FirstName,
            middleName: getOptionalValue("MiddleName"),
            lastName: fieldValues.LastName,
            preferredName: getOptionalValue("PreferredName"),
            personalEmail: fieldValues.PersonalEmail,
            companyEmail: getOptionalValue("CompanyEmail"),
            dateOfBirth: getDateValue("DateOfBirth"),
            gender: fieldValues.Gender,
            pronouns: getOptionalValue("Pronouns"),
            maritalStatus: fieldValues.MaritalStatus,
            nationality: fieldValues.Nationality,
            ethnicity: getOptionalValue("Ethnicity"),
            disabilityStatus: getOptionalValue("DisabilityStatus"),
            bloodType: getOptionalValue("BloodType"),

            // Emergency Contact
            emergencyContactName: fieldValues.EmergencyContactName,
            emergencyContactRelationship: fieldValues.EmergencyContactRelationship,
            emergencyContactPhone: fieldValues.EmergencyContactPhone,

            // Department Information
            department: fieldValues.Department,
            departmentID: departmentID,
            departmentHead: getOptionalValue("DepartmentHead"),
            positionTitle: fieldValues.PositionTitle,
            jobCode: fieldValues.JobCode,
            jobLevel: fieldValues.JobLevel,
            locationType: fieldValues.LocationType,
            employmentType: fieldValues.EmploymentType,
            employmentStatus: fieldValues.EmploymentStatus,
            hireDate: getDateValue("HireDate"),
            probationEndDate: getDateValue("ProbationEndDate"),
            officeLocation: getOptionalValue("OfficeLocation"),
            scheduleType: getOptionalValue("ScheduleType"),
            coreWorkingHours: getOptionalValue("CoreWorkingHours"),
            wfhDaysPerWeek: getIntValue("WFHDaysPerWeek"),
            officeDaysPerWeek: getIntValue("OfficeDaysPerWeek"),
            companyEquipment: fieldValues.CompanyEquipment,

            // Compensation
            baseSalary: getNumberValue("BaseSalary"),
            currency: fieldValues.Currency,
            payFrequency: fieldValues.PayFrequency,
            bonusEligibility: getBooleanValue("BonusEligibility"),
            targetBonusPercentage: getNumberValue("TargetBonusPercentage"),
            retirementPlan: fieldValues.RetirementPlan,

            // Additional Information
            tShirtSize: fieldValues.TShirtSize,
            technicalSkills: getOptionalValue("TechnicalSkills"),
            certifications: getOptionalValue("Certifications"),
            languages: getOptionalValue("Languages"),
            education: fieldValues.Education,
            careerAspirations: getOptionalValue("CareerAspirations"),
            standardWorkweekHours: getIntValue("StandardWorkweekHours"),
            clockInMethod: fieldValues.ClockInMethod,
            overtimeEligibility: getBooleanValue("OvertimeEligibility"),

            // Time Off
            vacationDays: getIntValue("VacationDays"),
            sickDays: getIntValue("SickDays"),
            personalDays: getIntValue("PersonalDays"),

            // Compliance
            backgroundCheckStatus: getOptionalValue("BackgroundCheckStatus"),
            ndaSigned: getBooleanValue("NDASigned"),
            dataAccessLevel: fieldValues.DataAccessLevel,
            systemsAccess: fieldValues.SystemsAccess,
            requiredTrainingStatus: fieldValues.RequiredTrainingStatus
        };

        console.log("Submitting employee data:", employeeData);

        // Remove null values to avoid sending unnecessary data
        Object.keys(employeeData).forEach(key => {
            if (employeeData[key] === null || employeeData[key] === undefined) {
                delete employeeData[key];
            }
        });

        const token = document.querySelector('meta[name="request-verification-token"]')?.content;
        const response = await fetch(EMPLOYEES_API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
                "RequestVerificationToken": token || ""
            },
            body: JSON.stringify(employeeData)
        });

        if (!response.ok) {
            const errorText = await response.text();
            let errorMessage = "Failed to create employee";

            try {
                const errorJson = JSON.parse(errorText);
                // Check if there are validation errors in the response
                if (errorJson.errors) {
                    errorMessage = "Validation errors: ";
                    for (const [key, value] of Object.entries(errorJson.errors)) {
                        errorMessage += `${key}: ${value.join(', ')}. `;
                    }
                } else {
                    errorMessage = errorJson.title || errorJson.message || errorMessage;
                }
            } catch {
                errorMessage = errorText || errorMessage;
            }

            throw new Error(errorMessage);
        }

        // Success - refresh employees list
        await loadEmployees();
        hideAddEmployeeModal();
        alert('Employee added successfully.'); // Temporary alert

    } catch (error) {
        console.error("Error adding employee:", error);
        alert(error.message); // Temporary alert for debugging
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = originalText;
    }
}



// Handle Edit Employee Form Submission
async function handleEditEmployeeSubmit(e) {
    e.preventDefault();
    const submitButton = e.target.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;

    try {
        submitButton.disabled = true;
        submitButton.textContent = "Updating...";

        // Get form values
        const employeeId = document.getElementById("editEmployeeId").value;
        const firstName = document.getElementById("editFirstName").value.trim();
        const lastName = document.getElementById("editLastName").value.trim();
        const email = document.getElementById("editEmail").value.trim();
        const departmentId = document.getElementById("editDepartment").value;
        const positionTitle = document.getElementById("editPosition").value.trim();
        const employmentType = document.getElementById("editEmploymentType").value;
        const employmentStatus = document.getElementById("editEmploymentStatus").value;

        // Basic validation
        if (!firstName || !lastName || !email || !departmentId || !positionTitle) {
            throw new Error("Please fill all required fields");
        }

        const token = document.querySelector('meta[name="request-verification-token"]')?.content;
        const response = await fetch(`${EMPLOYEES_API}/${employeeId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
                "RequestVerificationToken": token || ""
            },
            body: JSON.stringify({
                employeeId: parseInt(employeeId),
                firstName,
                lastName,
                email,
                departmentId: parseInt(departmentId),
                positionTitle,
                employmentType,
                employmentStatus
            })
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.title || "Failed to update employee");
        }

        // Success - refresh employees list
        await loadEmployees();
        hideEditEmployeeModal();
        Toast.show('Employee updated successfully.', 'success');
    } catch (error) {
        console.error("Error updating employee:", error);
        Toast.show(error.message, 'warning');
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = originalText;
    }
}

// Confirm and Delete Employee
window.confirmDeleteEmployee = async () => {
    const employeeId = document.getElementById("deleteEmployeeId").value;
    if (!employeeId) return;

    try {
        const deleteButton = document.querySelector("#deleteEmployeeModal button[onclick='confirmDeleteEmployee()']");
        const originalText = deleteButton.textContent;
        deleteButton.disabled = true;
        deleteButton.textContent = "Deleting...";

        const token = document.querySelector('meta[name="request-verification-token"]')?.content;
        const response = await fetch(`${EMPLOYEES_API}/${employeeId}`, {
            method: "DELETE",
            headers: {
                "RequestVerificationToken": token || ""
            }
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.title || "Failed to delete employee");
        }

        // Success - refresh employees list
        await loadEmployees();
        hideDeleteEmployeeModal();
        Toast.show('Employee deleted successfully.', 'success');

    } catch (error) {
        console.error("Error deleting employee:", error);
        Toast.show(error.message, 'warning');
    } finally {
        const deleteButton = document.querySelector("#deleteEmployeeModal button[onclick='confirmDeleteEmployee()']");
        if (deleteButton) {
            deleteButton.disabled = false;
            deleteButton.textContent = "Delete";
        }
    }
};

// Employee Directory Module
function initializeEmployeeDirectory() {
    // Ensure the content is visible
    const contentElement = document.getElementById('employeeDirectoryContent');
    if (!contentElement) return;

    contentElement.classList.add('active');
    contentElement.classList.remove('hidden');

    // Initialize filters and table
    setupEmployeeFilters();
    loadEmployees();
}

function setupEmployeeFilters() {
    // Check if filter elements exist
    const nameFilter = document.getElementById('nameFilter');
    const departmentFilter = document.getElementById('departmentFilter');
    const contractFilter = document.getElementById('contractFilter');
    const statusFilter = document.getElementById('statusFilter');
    const clearFiltersBtn = document.querySelector('[onclick="clearFilters()"]');

    if (!nameFilter || !departmentFilter || !contractFilter || !statusFilter) {
        console.warn('Filter elements not found');
        return;
    }

    // Initialize filter event listeners
    nameFilter.addEventListener('input', applyFilters);
    departmentFilter.addEventListener('change', applyFilters);
    contractFilter.addEventListener('change', applyFilters);
    statusFilter.addEventListener('change', applyFilters);

    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', clearFilters);
    }

    updateFilterSummary();
}

function applyFilters() {
    const nameFilter = document.getElementById('nameFilter');
    const departmentFilter = document.getElementById('departmentFilter');
    const contractFilter = document.getElementById('contractFilter');
    const statusFilter = document.getElementById('statusFilter');

    if (!nameFilter || !departmentFilter || !contractFilter || !statusFilter) return;

    const nameValue = nameFilter.value.toLowerCase();
    const departmentValue = departmentFilter.value;
    const contractValue = contractFilter.value;
    const statusValue = statusFilter.value;

    const rows = document.querySelectorAll('#employeeTableBody tr');

    rows.forEach(row => {
        const name = row.querySelector('.employee-name')?.textContent.toLowerCase();
        const department = row.querySelector('.employee-department')?.textContent;
        const contract = row.querySelector('.employee-contract')?.textContent;
        const status = row.querySelector('.employee-status')?.textContent;

        if (!name || !department || !contract || !status) return;

        const nameMatch = name.includes(nameValue);
        const departmentMatch = departmentValue === '' || department === departmentValue;
        const contractMatch = contractValue === '' || contract === contractValue;
        const statusMatch = statusValue === '' || status.includes(statusValue);

        if (nameMatch && departmentMatch && contractMatch && statusMatch) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });

    updateFilterSummary();
}

function clearFilters() {
    document.getElementById('nameFilter').value = '';
    document.getElementById('departmentFilter').value = '';
    document.getElementById('contractFilter').value = '';
    document.getElementById('statusFilter').value = '';

    applyFilters();
}

function updateFilterSummary() {
    const activeFilters = [];
    const nameFilter = document.getElementById('nameFilter').value;
    const departmentFilter = document.getElementById('departmentFilter').value;
    const contractFilter = document.getElementById('contractFilter').value;
    const statusFilter = document.getElementById('statusFilter').value;

    if (nameFilter) activeFilters.push(`Name: ${nameFilter}`);
    if (departmentFilter) activeFilters.push(`Department: ${departmentFilter}`);
    if (contractFilter) activeFilters.push(`Contract: ${contractFilter}`);
    if (statusFilter) activeFilters.push(`Status: ${statusFilter}`);

    const summaryElement = document.getElementById('filterSummary');
    if (summaryElement) {
        if (activeFilters.length > 0) {
            summaryElement.textContent = `Active filters: ${activeFilters.join(', ')}`;
        } else {
            summaryElement.textContent = 'No filters applied';
        }
    }
}

// Load Employees
async function loadEmployees() {
    const tbody = document.getElementById("employeeTableBody");
    if (tbody) tbody.innerHTML = `<tr><td colspan="6" class="text-center py-4">Loading employees...</td></tr>`;

    try {
        const response = await fetch(EMPLOYEES_API);
        if (!response.ok) throw new Error("Failed to load employees");

        employees = await response.json();
        renderEmployees(employees);
    } catch (error) {
        console.error("Error loading employees:", error);
        if (tbody) {
            tbody.innerHTML = `
                <tr><td colspan="6" class="text-center py-4 text-red-500">
                    Error: ${error.message}
                    <button onclick="loadEmployees()" class="ml-2 text-blue-600 underline">Retry</button>
                </td></tr>`;
        }
    }
}

// Render Employees
function renderEmployees(employees) {
    const tbody = document.getElementById("employeeTableBody");
    if (!tbody) return;

    if (!employees || employees.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="text-center py-4 text-gray-500">No employees found.</td></tr>`;
        return;
    }

    tbody.innerHTML = employees.map(employee => {
        const initials = (employee.firstName.charAt(0) + employee.lastName.charAt(0)).toUpperCase();
        const statusColor = employee.employmentStatus === 'Active' ? 'bg-green-100 text-green-800' :
            employee.employmentStatus === 'On Leave' ? 'bg-yellow-100 text-yellow-800' :
                'bg-red-100 text-red-800';

        const contractStatusColor = employee.employmentType === 'Regular' ? 'bg-blue-100 text-blue-800' :
            employee.employmentType === 'Probationary' ? 'bg-yellow-100 text-yellow-800' :
                'bg-gray-100 text-gray-800';

        return `
            <tr>
                <td class="px-6 py-4 whitespace-nowrap text-gray-900">
                    ${employee.employeeId}
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <div class="flex items-center space-x-3">
                        <div class="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">${initials}</div>
                        <div>
                            <p class="employee-name font-medium text-gray-900">${employee.firstName} ${employee.lastName}</p>
                            <p class="text-sm text-gray-600">${employee.personalEmail}</p>
                        </div>
                    </div>
                </td>
                <td class="employee-department px-6 py-4 whitespace-nowrap text-gray-600">${employee.department}</td>
                <td class="px-6 py-4 whitespace-nowrap text-gray-900">${employee.positionTitle}</td>
                <td class="employee-contract px-6 py-4 whitespace-nowrap">
                    <span class="${contractStatusColor} px-2 py-1 rounded-full text-sm">${employee.employmentType}</span>
                </td>
                <td class="employee-status px-6 py-4 whitespace-nowrap">
                    <span class="${statusColor} px-2 py-1 rounded-full text-sm">${employee.employmentStatus}</span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <button onclick="showEditEmployeeModal(${employee.employeeId})" class="text-blue-600 hover:text-blue-800 mr-3">Edit</button>
                    <button onclick="showDeleteEmployeeModal(${employee.employeeId})" class="text-red-600 hover:text-red-800">Delete</button>
                </td>

            </tr>
        `;
    }).join('');
}