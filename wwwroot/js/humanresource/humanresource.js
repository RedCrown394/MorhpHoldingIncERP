// HR Module Initialization
document.addEventListener('DOMContentLoaded', function () {
    if (!document.querySelector('.hr-module')) return;

    initHRTabs();
    // Set first tab as active by default
    switchHRTab('employeeDirectory');
});

// Tab System for HR Module
function initHRTabs() {
    document.querySelectorAll('.hr-tab').forEach(tab => {
        tab.addEventListener('click', function () {
            const tabName = this.dataset.tab;
            switchHRTab(tabName);

            //// Initialize specific tab content if needed
            //if (tabName === 'employeeDirectory') {
            //    initializeEmployeeDirectory();
            //}
        });
    });
}

function switchHRTab(tabName) {
    // Hide all tab contents
    document.querySelectorAll('.hr-tab-content').forEach(content => {
        content.classList.remove('active');
        content.classList.add('hidden');
    });

    // Deactivate all tab buttons
    document.querySelectorAll('.hr-tab').forEach(tab => {
        tab.classList.remove('active');
    });

    // Activate selected tab
    const contentElement = document.getElementById(tabName + 'Content');
    if (contentElement) {
        contentElement.classList.add('active');
        contentElement.classList.remove('hidden');

        //// Initialize specific tab content if needed
        //if (tabName === 'employeeDirectory') {
        //    initializeEmployeeDirectory();
        //}
    }

    document.querySelector(`.hr-tab[data-tab="${tabName}"]`)?.classList.add('active');
}