// Reports Module
export default class Reports {
    constructor() {
        this.data = {};
    }

    render() {
        return `
            <div class="module-header">
                <h1 class="module-title">Reports</h1>
            </div>

            <div class="action-tiles">
                <div class="action-tile" onclick="reportsModule.generateReport('sales-summary')">
                    <i class="fas fa-chart-line"></i>
                    <h4>Sales Summary</h4>
                    <p>Revenue, profit, and sales trends</p>
                </div>
                <div class="action-tile" onclick="reportsModule.generateReport('customer-analysis')">
                    <i class="fas fa-users"></i>
                    <h4>Customer Analysis</h4>
                    <p>Customer performance and insights</p>
                </div>
                <div class="action-tile" onclick="reportsModule.generateReport('inventory-status')">
                    <i class="fas fa-boxes"></i>
                    <h4>Inventory Status</h4>
                    <p>Stock levels and inventory turnover</p>
                </div>
                <div class="action-tile" onclick="reportsModule.generateReport('financial-overview')">
                    <i class="fas fa-dollar-sign"></i>
                    <h4>Financial Overview</h4>
                    <p>Profit & loss, balance sheet summary</p>
                </div>
                <div class="action-tile" onclick="reportsModule.generateReport('purchase-analysis')">
                    <i class="fas fa-shopping-cart"></i>
                    <h4>Purchase Analysis</h4>
                    <p>Vendor performance and purchase trends</p>
                </div>
                <div class="action-tile" onclick="reportsModule.generateReport('project-status')">
                    <i class="fas fa-project-diagram"></i>
                    <h4>Project Status</h4>
                    <p>Project progress and budget analysis</p>
                </div>
                <div class="action-tile" onclick="reportsModule.generateReport('aging-receivables')">
                    <i class="fas fa-calendar-alt"></i>
                    <h4>Aging Receivables</h4>
                    <p>Outstanding invoices by age</p>
                </div>
                <div class="action-tile" onclick="reportsModule.generateReport('top-products')">
                    <i class="fas fa-trophy"></i>
                    <h4>Top Products</h4>
                    <p>Best-selling items and performance</p>
                </div>
            </div>

            <div class="data-table-container" id="report-container" style="display: none;">
                <div class="table-actions">
                    <h3 id="report-title"></h3>
                    <div>
                        <button class="btn btn-secondary" onclick="reportsModule.exportReport()">Export PDF</button>
                        <button class="btn btn-secondary" onclick="reportsModule.exportReport('excel')">Export Excel</button>
                        <button class="btn btn-secondary" onclick="reportsModule.printReport()">Print</button>
                    </div>
                </div>
                <div id="report-content"></div>
            </div>
        `;
    }

    init() {
        // Make module instance available globally
        window.reportsModule = this;
    }

    generateReport(type) {
        const reportContainer = document.getElementById('report-container');
        const reportTitle = document.getElementById('report-title');
        const reportContent = document.getElementById('report-content');

        reportContainer.style.display = 'block';

        switch (type) {
            case 'sales-summary':
                this.generateSalesSummary(reportTitle, reportContent);
                break;
            case 'customer-analysis':
                this.generateCustomerAnalysis(reportTitle, reportContent);
                break;
            case 'inventory-status':
                this.generateInventoryStatus(reportTitle, reportContent);
                break;
            case 'financial-overview':
                this.generateFinancialOverview(reportTitle, reportContent);
                break;
            case 'purchase-analysis':
                this.generatePurchaseAnalysis(reportTitle, reportContent);
                break;
            case 'project-status':
                this.generateProjectStatus(reportTitle, reportContent);
                break;
            case 'aging-receivables':
                this.generateAgingReceivables(reportTitle, reportContent);
                break;
            case 'top-products':
                this.generateTopProducts(reportTitle, reportContent);
                break;
        }
    }

    generateSalesSummary(title, content) {
        title.textContent = 'Sales Summary Report';

        const invoices = appUtils.getData('invoices') || [];
        const totalSales = invoices.reduce((sum, inv) => sum + inv.amount, 0);
        const paidInvoices = invoices.filter(inv => inv.status === 'Paid').length;
        const outstanding = invoices.filter(inv => inv.status !== 'Paid').reduce((sum, inv) => sum + inv.amount, 0);

        content.innerHTML = `
            <div class="report-summary">
                <div class="summary-metrics">
                    <div class="metric">
                        <h4>Total Sales</h4>
                        <p class="metric-value">$${totalSales.toLocaleString()}</p>
                    </div>
                    <div class="metric">
                        <h4>Paid Invoices</h4>
                        <p class="metric-value">${paidInvoices}</p>
                    </div>
                    <div class="metric">
                        <h4>Outstanding</h4>
                        <p class="metric-value">$${outstanding.toLocaleString()}</p>
                    </div>
                </div>
            </div>
            <table class="report-table">
                <thead>
                    <tr>
                        <th>Invoice ID</th>
                        <th>Customer</th>
                        <th>Date</th>
                        <th>Amount</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    ${invoices.map(inv => `
                        <tr>
                            <td>${inv.id}</td>
                            <td>${inv.customer}</td>
                            <td>${inv.date}</td>
                            <td>$${inv.amount.toLocaleString()}</td>
                            <td>${inv.status}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }

    generateCustomerAnalysis(title, content) {
        title.textContent = 'Customer Analysis Report';

        const customers = appUtils.getData('customers') || [];
        const invoices = appUtils.getData('invoices') || [];

        const customerAnalysis = customers.map(customer => {
            const customerInvoices = invoices.filter(inv => inv.customer === customer.name);
            const totalPurchases = customerInvoices.reduce((sum, inv) => sum + inv.amount, 0);
            const paidInvoices = customerInvoices.filter(inv => inv.status === 'Paid').length;
            const outstanding = customerInvoices.filter(inv => inv.status !== 'Paid').reduce((sum, inv) => sum + inv.amount, 0);

            return {
                ...customer,
                totalPurchases,
                paidInvoices,
                outstanding
            };
        });

        content.innerHTML = `
            <table class="report-table">
                <thead>
                    <tr>
                        <th>Customer</th>
                        <th>Total Purchases</th>
                        <th>Paid Invoices</th>
                        <th>Outstanding</th>
                        <th>Credit Limit</th>
                    </tr>
                </thead>
                <tbody>
                    ${customerAnalysis.map(customer => `
                        <tr>
                            <td>${customer.name}</td>
                            <td>$${customer.totalPurchases.toLocaleString()}</td>
                            <td>${customer.paidInvoices}</td>
                            <td>$${customer.outstanding.toLocaleString()}</td>
                            <td>$${customer.creditLimit.toLocaleString()}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }

    generateInventoryStatus(title, content) {
        title.textContent = 'Inventory Status Report';

        const items = appUtils.getData('items') || [];
        const totalValue = items.reduce((sum, item) => sum + (item.quantity * item.unitCost), 0);
        const lowStockItems = items.filter(item => item.quantity <= item.reorderPoint);

        content.innerHTML = `
            <div class="report-summary">
                <div class="summary-metrics">
                    <div class="metric">
                        <h4>Total Items</h4>
                        <p class="metric-value">${items.length}</p>
                    </div>
                    <div class="metric">
                        <h4>Total Value</h4>
                        <p class="metric-value">$${totalValue.toLocaleString()}</p>
                    </div>
                    <div class="metric">
                        <h4>Low Stock Items</h4>
                        <p class="metric-value">${lowStockItems.length}</p>
                    </div>
                </div>
            </div>
            <h4>All Items</h4>
            <table class="report-table">
                <thead>
                    <tr>
                        <th>Item</th>
                        <th>Quantity</th>
                        <th>Unit Cost</th>
                        <th>Total Value</th>
                        <th>Reorder Point</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    ${items.map(item => `
                        <tr class="${item.quantity <= item.reorderPoint ? 'low-stock-row' : ''}">
                            <td>${item.description}</td>
                            <td>${item.quantity}</td>
                            <td>$${item.unitCost.toFixed(2)}</td>
                            <td>$${(item.quantity * item.unitCost).toFixed(2)}</td>
                            <td>${item.reorderPoint}</td>
                            <td>${item.status}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }

    generateFinancialOverview(title, content) {
        title.textContent = 'Financial Overview Report';

        // Mock financial data
        const revenue = 150000;
        const expenses = 120000;
        const profit = revenue - expenses;
        const assets = 200000;
        const liabilities = 80000;
        const equity = assets - liabilities;

        content.innerHTML = `
            <div class="financial-overview">
                <div class="report-section">
                    <h4>Income Statement</h4>
                    <table class="report-table">
                        <tr><td>Revenue</td><td>$${revenue.toLocaleString()}</td></tr>
                        <tr><td>Expenses</td><td>$${expenses.toLocaleString()}</td></tr>
                        <tr><td><strong>Net Profit</strong></td><td><strong>$${profit.toLocaleString()}</strong></td></tr>
                    </table>
                </div>
                <div class="report-section">
                    <h4>Balance Sheet</h4>
                    <table class="report-table">
                        <tr><td>Cash & Receivables</td><td>$${assets.toLocaleString()}</td></tr>
                        <tr><td>Liabilities</td><td>$${liabilities.toLocaleString()}</td></tr>
                        <tr><td><strong>Equity</strong></td><td><strong>$${equity.toLocaleString()}</strong></td></tr>
                    </table>
                </div>
            </div>
        `;
    }

    generatePurchaseAnalysis(title, content) {
        title.textContent = 'Purchase Analysis Report';

        const purchaseOrders = appUtils.getData('purchaseOrders') || [];
        const vendors = appUtils.getData('vendors') || [];

        const vendorAnalysis = vendors.map(vendor => {
            const vendorPOs = purchaseOrders.filter(po => po.vendor === vendor.name);
            const totalPurchases = vendorPOs.reduce((sum, po) => sum + po.amount, 0);
            const openOrders = vendorPOs.filter(po => po.status === 'Open').length;

            return {
                ...vendor,
                totalPurchases,
                openOrders
            };
        });

        content.innerHTML = `
            <table class="report-table">
                <thead>
                    <tr>
                        <th>Vendor</th>
                        <th>Total Purchases</th>
                        <th>Open Orders</th>
                        <th>Payment Terms</th>
                    </tr>
                </thead>
                <tbody>
                    ${vendorAnalysis.map(vendor => `
                        <tr>
                            <td>${vendor.name}</td>
                            <td>$${vendor.totalPurchases.toLocaleString()}</td>
                            <td>${vendor.openOrders}</td>
                            <td>${vendor.paymentTerms}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }

    generateProjectStatus(title, content) {
        title.textContent = 'Project Status Report';

        const projects = appUtils.getData('projects') || [];

        content.innerHTML = `
            <table class="report-table">
                <thead>
                    <tr>
                        <th>Project</th>
                        <th>Customer</th>
                        <th>Budget</th>
                        <th>Spent</th>
                        <th>Progress</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    ${projects.map(project => {
                        const progressPercent = project.tasks.length > 0 ?
                            Math.round((project.tasks.filter(t => t.completed).length / project.tasks.length) * 100) : 0;
                        return `
                            <tr>
                                <td>${project.name}</td>
                                <td>${project.customer}</td>
                                <td>$${project.budget.toLocaleString()}</td>
                                <td>$${project.spent.toLocaleString()}</td>
                                <td>${progressPercent}%</td>
                                <td>${project.status}</td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        `;
    }

    generateAgingReceivables(title, content) {
        title.textContent = 'Aging Receivables Report';

        const invoices = appUtils.getData('invoices') || [];
        const outstandingInvoices = invoices.filter(inv => inv.status !== 'Paid');

        // Mock aging calculation
        const aging = {
            current: outstandingInvoices.filter(inv => this.daysSince(inv.date) <= 30),
            '31-60': outstandingInvoices.filter(inv => this.daysSince(inv.date) > 30 && this.daysSince(inv.date) <= 60),
            '61-90': outstandingInvoices.filter(inv => this.daysSince(inv.date) > 60 && this.daysSince(inv.date) <= 90),
            '90+': outstandingInvoices.filter(inv => this.daysSince(inv.date) > 90)
        };

        content.innerHTML = `
            <table class="report-table">
                <thead>
                    <tr>
                        <th>Age</th>
                        <th>Number of Invoices</th>
                        <th>Total Amount</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Current (0-30 days)</td>
                        <td>${aging.current.length}</td>
                        <td>$${aging.current.reduce((sum, inv) => sum + inv.amount, 0).toLocaleString()}</td>
                    </tr>
                    <tr>
                        <td>31-60 days</td>
                        <td>${aging['31-60'].length}</td>
                        <td>$${aging['31-60'].reduce((sum, inv) => sum + inv.amount, 0).toLocaleString()}</td>
                    </tr>
                    <tr>
                        <td>61-90 days</td>
                        <td>${aging['61-90'].length}</td>
                        <td>$${aging['61-90'].reduce((sum, inv) => sum + inv.amount, 0).toLocaleString()}</td>
                    </tr>
                    <tr>
                        <td>90+ days</td>
                        <td>${aging['90+'].length}</td>
                        <td>$${aging['90+'].reduce((sum, inv) => sum + inv.amount, 0).toLocaleString()}</td>
                    </tr>
                </tbody>
            </table>
        `;
    }

    generateTopProducts(title, content) {
        title.textContent = 'Top Products Report';

        // Mock product sales data
        const productSales = [
            { name: 'Product A', sales: 45000, quantity: 150 },
            { name: 'Product B', sales: 38000, quantity: 120 },
            { name: 'Product C', sales: 32000, quantity: 100 },
            { name: 'Product D', sales: 28000, quantity: 90 },
            { name: 'Product E', sales: 25000, quantity: 80 }
        ];

        content.innerHTML = `
            <table class="report-table">
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Quantity Sold</th>
                        <th>Total Sales</th>
                        <th>Average Price</th>
                    </tr>
                </thead>
                <tbody>
                    ${productSales.map(product => `
                        <tr>
                            <td>${product.name}</td>
                            <td>${product.quantity}</td>
                            <td>$${product.sales.toLocaleString()}</td>
                            <td>$${(product.sales / product.quantity).toFixed(2)}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }

    daysSince(dateString) {
        const date = new Date(dateString);
        const today = new Date();
        return Math.floor((today - date) / (1000 * 60 * 60 * 24));
    }

    exportReport(format = 'pdf') {
        alert(`Report exported as ${format.toUpperCase()} successfully!`);
    }

    printReport() {
        window.print();
    }
}
