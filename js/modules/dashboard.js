// Dashboard Module
export default class Dashboard {
    constructor() {
        this.data = {};
    }

    render() {
        return `
            <div class="module-header">
                <h1 class="module-title">Dashboard</h1>
            </div>

            <div class="kpi-grid">
                <div class="kpi-card">
                    <div class="kpi-icon">
                        <i class="fas fa-dollar-sign"></i>
                    </div>
                    <div class="kpi-content">
                        <h3>$125,430</h3>
                        <p>Total Sales</p>
                    </div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-icon">
                        <i class="fas fa-file-invoice-dollar"></i>
                    </div>
                    <div class="kpi-content">
                        <h3>$23,560</h3>
                        <p>Outstanding Invoices</p>
                    </div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-icon">
                        <i class="fas fa-boxes"></i>
                    </div>
                    <div class="kpi-content">
                        <h3>$89,200</h3>
                        <p>Inventory Value</p>
                    </div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-icon">
                        <i class="fas fa-chart-line"></i>
                    </div>
                    <div class="kpi-content">
                        <h3>$18,750</h3>
                        <p>Profit</p>
                    </div>
                </div>
            </div>

            <div class="chart-container">
                <h3>Sales Trend</h3>
                <canvas id="salesChart" width="400" height="200"></canvas>
            </div>

            <div class="chart-container">
                <h3>Revenue by Product</h3>
                <canvas id="revenueChart" width="400" height="200"></canvas>
            </div>

            <div class="action-tiles">
                <div class="action-tile" onclick="appUtils.router.navigate('customers')">
                    <i class="fas fa-user-plus"></i>
                    <h4>New Customer</h4>
                    <p>Add a new customer to the system</p>
                </div>
                <div class="action-tile" onclick="appUtils.router.navigate('sales-invoices')">
                    <i class="fas fa-file-invoice"></i>
                    <h4>Create Invoice</h4>
                    <p>Generate a new sales invoice</p>
                </div>
                <div class="action-tile" onclick="appUtils.router.navigate('items')">
                    <i class="fas fa-plus-circle"></i>
                    <h4>Add Item</h4>
                    <p>Add a new product to inventory</p>
                </div>
                <div class="action-tile" onclick="appUtils.router.navigate('reports')">
                    <i class="fas fa-chart-bar"></i>
                    <h4>View Reports</h4>
                    <p>Access financial and operational reports</p>
                </div>
            </div>
        `;
    }

    init() {
        this.renderCharts();
    }

    renderCharts() {
        // Sales Trend Chart
        const salesCtx = document.getElementById('salesChart');
        if (salesCtx) {
            new Chart(salesCtx, {
                type: 'line',
                data: {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                    datasets: [{
                        label: 'Sales',
                        data: [12000, 19000, 15000, 25000, 22000, 30000],
                        borderColor: '#0078D4',
                        backgroundColor: 'rgba(0, 120, 212, 0.1)',
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: {
                            display: false
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: {
                                callback: function(value) {
                                    return '$' + value.toLocaleString();
                                }
                            }
                        }
                    }
                }
            });
        }

        // Revenue by Product Chart
        const revenueCtx = document.getElementById('revenueChart');
        if (revenueCtx) {
            new Chart(revenueCtx, {
                type: 'doughnut',
                data: {
                    labels: ['Product A', 'Product B', 'Product C', 'Product D'],
                    datasets: [{
                        data: [30000, 25000, 20000, 15000],
                        backgroundColor: [
                            '#0078D4',
                            '#005A9E',
                            '#004578',
                            '#003057'
                        ]
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: {
                            position: 'bottom'
                        }
                    }
                }
            });
        }
    }
}
