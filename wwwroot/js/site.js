// Initialize when DOM loads
document.addEventListener('DOMContentLoaded', function () {
    initSidebar();
    initDashboardCharts();
    setActiveSidebarItem();
});

// Set active sidebar item based on current page
function setActiveSidebarItem() {
    const path = window.location.pathname;
    document.querySelectorAll('.sidebar-item').forEach(item => {
        item.classList.remove('bg-gradient-to-r', 'from-blue-500', 'to-purple-600', 'text-white');
        item.classList.add('text-gray-700', 'hover:text-white');
    });

    // Find which module should be active
    let activeItem;
    if (path.includes('HumanResource')) {
        activeItem = document.querySelector('.sidebar-item[onclick*="hr"]');
    } else if (path.includes('Sales')) {
        activeItem = document.querySelector('.sidebar-item[onclick*="sales"]');
    } else if (path.includes('Inventory')) {
        activeItem = document.querySelector('.sidebar-item[onclick*="inventory"]');
    } else if (path.includes('POS')) {
        activeItem = document.querySelector('.sidebar-item[onclick*="pos"]');
    } else {
        // Default to Dashboard
        activeItem = document.querySelector('.sidebar-item[onclick*="dashboard"]');
    }

    if (activeItem) {
        activeItem.classList.add('bg-gradient-to-r', 'from-blue-500', 'to-purple-600', 'text-white');
        activeItem.classList.remove('text-gray-700', 'hover:text-white');
    }
}

// Sidebar Navigation
function initSidebar() {
    document.querySelectorAll('.sidebar-item').forEach(item => {
        item.addEventListener('click', function () {
            const module = this.getAttribute('onclick').match(/'([^']+)'/)[1];
            showModule(module, this);
        });
    });
}

// Global module handler
function showModule(moduleName, element) {
    // Update active state
    document.querySelectorAll('.sidebar-item').forEach(item => {
        item.classList.remove('bg-gradient-to-r', 'from-blue-500', 'to-purple-600', 'text-white');
        item.classList.add('text-gray-700', 'hover:text-white');
    });

    element.classList.add('bg-gradient-to-r', 'from-blue-500', 'to-purple-600', 'text-white');
    element.classList.remove('text-gray-700', 'hover:text-white');

    // Redirect to module
    switch (moduleName) {
        case 'dashboard':
            window.location.href = '/';
            break;
        case 'hr':
            window.location.href = '/HumanResource';
            break;
        case 'sales':
            window.location.href = '/Sales';
            break;
        case 'inventory':
            window.location.href = '/Inventory';
            break;
        case 'pos':
            window.location.href = '/POS';
            break;
    }
}

// Dashboard Charts
function initDashboardCharts() {
    const salesChartEl = document.getElementById('salesChart');
    if (salesChartEl) {
        new Chart(salesChartEl.getContext('2d'), {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
                datasets: [{
                    label: 'Sales 2023',
                    data: [12000, 19000, 15000, 22000, 20000, 25000, 28000],
                    backgroundColor: 'rgba(102, 126, 234, 0.2)',
                    borderColor: 'rgba(102, 126, 234, 1)',
                    borderWidth: 2,
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { position: 'top' },
                    tooltip: { mode: 'index', intersect: false }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function (value) {
                                return '$' + value.toLocaleString();
                            }
                        }
                    }
                }
            }
        });
    }
}