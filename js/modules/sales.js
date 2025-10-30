// Sales Module
export default class Sales {
    constructor() {
        this.currentSubsection = 'overview';
        this.data = appUtils.getData('invoices') || [];
    }

    render() {
        return `
            <div class="module-header">
                <h1 class="module-title">Sales</h1>
                <div class="subsection-tabs">
                    <button class="btn btn-secondary ${this.currentSubsection === 'overview' ? 'active' : ''}" onclick="salesModule.setSubsection('overview')">Overview</button>
                    <button class="btn btn-secondary ${this.currentSubsection === 'quotes' ? 'active' : ''}" onclick="salesModule.setSubsection('quotes')">Quotes</button>
                    <button class="btn btn-secondary ${this.currentSubsection === 'orders' ? 'active' : ''}" onclick="salesModule.setSubsection('orders')">Orders</button>
                    <button class="btn btn-secondary ${this.currentSubsection === 'invoices' ? 'active' : ''}" onclick="salesModule.setSubsection('invoices')">Invoices</button>
                    <button class="btn btn-secondary ${this.currentSubsection === 'returns' ? 'active' : ''}" onclick="salesModule.setSubsection('returns')">Return Orders</button>
                    <button class="btn btn-secondary ${this.currentSubsection === 'credit-memos' ? 'active' : ''}" onclick="salesModule.setSubsection('credit-memos')">Credit Memos</button>
                </div>
            </div>

            ${this.renderSubsectionContent()}
        `;
    }

    init() {
        // Initialize DataTable if table exists
        if (document.getElementById('sales-table')) {
            $('#sales-table').DataTable({
                paging: true,
                searching: false, // We handle search separately
                ordering: true,
                info: true,
                responsive: true
            });
        }

        // Set up search and filter if elements exist
        const searchInput = document.getElementById('sales-search');
        const filterSelect = document.getElementById('sales-filter');

        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.filterTable(e.target.value, filterSelect ? filterSelect.value : '');
            });
        }

        if (filterSelect) {
            filterSelect.addEventListener('change', (e) => {
                this.filterTable(searchInput ? searchInput.value : '', e.target.value);
            });
        }

        // Make module instance available globally for onclick handlers
        window.salesModule = this;
    }

    setSubsection(subsection) {
        this.currentSubsection = subsection;
        // Re-render the module
        document.getElementById('content-area').innerHTML = this.render();
        this.init();
    }

    getSubsectionTitle() {
        const titles = {
            overview: 'Sales Overview',
            quotes: 'Quotes',
            orders: 'Orders',
            invoices: 'Invoices',
            returns: 'Return Orders',
            'credit-memos': 'Credit Memos'
        };
        return titles[this.currentSubsection] || 'Sales Overview';
    }

    renderSubsectionContent() {
        switch (this.currentSubsection) {
            case 'overview':
                return this.renderOverview();
            case 'quotes':
                return this.renderQuotes();
            case 'orders':
                return this.renderOrders();
            case 'invoices':
                return this.renderInvoices();
            case 'returns':
                return this.renderReturns();
            case 'credit-memos':
                return this.renderCreditMemos();
            default:
                return this.renderOverview();
        }
    }

    renderOverview() {
        return `
            <div class="sales-overview">
                <div class="kpi-grid">
                    <div class="kpi-card">
                        <div class="kpi-icon">
                            <i class="fas fa-file-invoice-dollar"></i>
                        </div>
                        <div class="kpi-content">
                            <h3>$125,430</h3>
                            <p>Total Sales</p>
                        </div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-icon">
                            <i class="fas fa-clock"></i>
                        </div>
                        <div class="kpi-content">
                            <h3>$23,560</h3>
                            <p>Outstanding</p>
                        </div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-icon">
                            <i class="fas fa-shopping-cart"></i>
                        </div>
                        <div class="kpi-content">
                            <h3>45</h3>
                            <p>Open Orders</p>
                        </div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-icon">
                            <i class="fas fa-quote-left"></i>
                        </div>
                        <div class="kpi-content">
                            <h3>12</h3>
                            <p>Open Quotes</p>
                        </div>
                    </div>
                </div>

                <div class="chart-container">
                    <h3>Sales Performance</h3>
                    <canvas id="sales-performance-chart" width="400" height="200"></canvas>
                </div>
            </div>
        `;
    }

    renderQuotes() {
        return `
            <div class="data-table-container">
                <h3>Sales Quotes</h3>
                <div class="table-actions">
                    <div class="table-search">
                        <input type="text" placeholder="Search quotes..." id="sales-search">
                        <select id="sales-filter">
                            <option value="">All Status</option>
                            <option value="draft">Draft</option>
                            <option value="sent">Sent</option>
                            <option value="accepted">Accepted</option>
                            <option value="rejected">Rejected</option>
                        </select>
                    </div>
                    <div>
                        <button class="btn btn-primary" onclick="salesModule.createNew()">New Quote</button>
                        <button class="btn btn-secondary" onclick="salesModule.exportData()">Export</button>
                    </div>
                </div>
                <table id="sales-table" class="display">
                    <thead>
                        <tr>
                            <th>Quote No</th>
                            <th>Customer</th>
                            <th>Date</th>
                            <th>Valid Until</th>
                            <th>Amount</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${this.renderQuoteRows()}
                    </tbody>
                </table>
            </div>
        `;
    }

    renderOrders() {
        return `
            <div class="data-table-container">
                <h3>Sales Orders</h3>
                <div class="table-actions">
                    <div class="table-search">
                        <input type="text" placeholder="Search orders..." id="sales-search">
                        <select id="sales-filter">
                            <option value="">All Status</option>
                            <option value="open">Open</option>
                            <option value="partially">Partially Shipped</option>
                            <option value="shipped">Shipped</option>
                            <option value="invoiced">Invoiced</option>
                        </select>
                    </div>
                    <div>
                        <button class="btn btn-primary" onclick="salesModule.createNew()">New Order</button>
                        <button class="btn btn-secondary" onclick="salesModule.exportData()">Export</button>
                    </div>
                </div>
                <table id="sales-table" class="display">
                    <thead>
                        <tr>
                            <th>Order No</th>
                            <th>Customer</th>
                            <th>Order Date</th>
                            <th>Ship Date</th>
                            <th>Amount</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${this.renderOrderRows()}
                    </tbody>
                </table>
            </div>
        `;
    }

    renderInvoices() {
        return `
            <div class="data-table-container">
                <h3>Sales Invoices</h3>
                <div class="table-actions">
                    <div class="table-search">
                        <input type="text" placeholder="Search invoices..." id="sales-search">
                        <select id="sales-filter">
                            <option value="">All Status</option>
                            <option value="open">Open</option>
                            <option value="paid">Paid</option>
                            <option value="overdue">Overdue</option>
                        </select>
                    </div>
                    <div>
                        <button class="btn btn-primary" onclick="salesModule.createNew()">New Invoice</button>
                        <button class="btn btn-secondary" onclick="salesModule.exportData()">Export</button>
                    </div>
                </div>
                <table id="sales-table" class="display">
                    <thead>
                        <tr>
                            <th>Invoice No</th>
                            <th>Customer</th>
                            <th>Invoice Date</th>
                            <th>Due Date</th>
                            <th>Amount</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${this.renderInvoiceRows()}
                    </tbody>
                </table>
            </div>
        `;
    }

    renderReturns() {
        return `
            <div class="data-table-container">
                <h3>Return Orders</h3>
                <div class="table-actions">
                    <div class="table-search">
                        <input type="text" placeholder="Search returns..." id="sales-search">
                        <select id="sales-filter">
                            <option value="">All Status</option>
                            <option value="pending">Pending</option>
                            <option value="approved">Approved</option>
                            <option value="received">Received</option>
                            <option value="processed">Processed</option>
                        </select>
                    </div>
                    <div>
                        <button class="btn btn-primary" onclick="salesModule.createNew()">New Return</button>
                        <button class="btn btn-secondary" onclick="salesModule.exportData()">Export</button>
                    </div>
                </div>
                <table id="sales-table" class="display">
                    <thead>
                        <tr>
                            <th>Return No</th>
                            <th>Customer</th>
                            <th>Return Date</th>
                            <th>Original Invoice</th>
                            <th>Amount</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${this.renderReturnRows()}
                    </tbody>
                </table>
            </div>
        `;
    }

    renderCreditMemos() {
        return `
            <div class="data-table-container">
                <h3>Credit Memos</h3>
                <div class="table-actions">
                    <div class="table-search">
                        <input type="text" placeholder="Search credit memos..." id="sales-search">
                        <select id="sales-filter">
                            <option value="">All Status</option>
                            <option value="open">Open</option>
                            <option value="applied">Applied</option>
                            <option value="closed">Closed</option>
                        </select>
                    </div>
                    <div>
                        <button class="btn btn-primary" onclick="salesModule.createNew()">New Credit Memo</button>
                        <button class="btn btn-secondary" onclick="salesModule.exportData()">Export</button>
                    </div>
                </div>
                <table id="sales-table" class="display">
                    <thead>
                        <tr>
                            <th>Credit Memo No</th>
                            <th>Customer</th>
                            <th>Credit Date</th>
                            <th>Original Invoice</th>
                            <th>Amount</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${this.renderCreditMemoRows()}
                    </tbody>
                </table>
            </div>
        `;
    }

    renderQuoteRows() {
        // Mock quote data
        const quotes = [
            { id: 'Q001', customer: 'Acme Corporation', date: '2023-01-15', validUntil: '2023-02-15', amount: 2500, status: 'Sent' },
            { id: 'Q002', customer: 'Tech Solutions Inc', date: '2023-01-20', validUntil: '2023-02-20', amount: 1500, status: 'Accepted' },
            { id: 'Q003', customer: 'Global Enterprises', date: '2023-02-01', validUntil: '2023-03-01', amount: 3200, status: 'Draft' }
        ];
        return quotes.map(item => `
            <tr>
                <td>${item.id}</td>
                <td>${item.customer}</td>
                <td>${item.date}</td>
                <td>${item.validUntil}</td>
                <td>$${item.amount.toLocaleString()}</td>
                <td><span class="status-${item.status.toLowerCase()}">${item.status}</span></td>
                <td>
                    <button class="btn btn-secondary btn-sm" onclick="salesModule.editItem('${item.id}')">Edit</button>
                    <button class="btn btn-secondary btn-sm" onclick="salesModule.viewItem('${item.id}')">View</button>
                    <button class="btn btn-secondary btn-sm" onclick="salesModule.postItem('${item.id}')">Post</button>
                </td>
            </tr>
        `).join('');
    }

    renderOrderRows() {
        // Mock order data
        const orders = [
            { id: 'SO001', customer: 'Acme Corporation', orderDate: '2023-01-15', shipDate: '2023-01-20', amount: 2500, status: 'Shipped' },
            { id: 'SO002', customer: 'Tech Solutions Inc', orderDate: '2023-01-20', shipDate: '2023-01-25', amount: 1500, status: 'Open' },
            { id: 'SO003', customer: 'Global Enterprises', orderDate: '2023-02-01', shipDate: '2023-02-10', amount: 3200, status: 'Partially Shipped' }
        ];
        return orders.map(item => `
            <tr>
                <td>${item.id}</td>
                <td>${item.customer}</td>
                <td>${item.orderDate}</td>
                <td>${item.shipDate}</td>
                <td>$${item.amount.toLocaleString()}</td>
                <td><span class="status-${item.status.toLowerCase().replace(' ', '-')}">${item.status}</span></td>
                <td>
                    <button class="btn btn-secondary btn-sm" onclick="salesModule.editItem('${item.id}')">Edit</button>
                    <button class="btn btn-secondary btn-sm" onclick="salesModule.viewItem('${item.id}')">View</button>
                    <button class="btn btn-secondary btn-sm" onclick="salesModule.postItem('${item.id}')">Post</button>
                </td>
            </tr>
        `).join('');
    }

    renderInvoiceRows() {
        return this.data.map(item => `
            <tr>
                <td>${item.id}</td>
                <td>${item.customer}</td>
                <td>${item.date}</td>
                <td>${item.dueDate || 'N/A'}</td>
                <td>$${item.amount.toLocaleString()}</td>
                <td><span class="status-${item.status.toLowerCase()}">${item.status}</span></td>
                <td>
                    <button class="btn btn-secondary btn-sm" onclick="salesModule.editItem(${item.id})">Edit</button>
                    <button class="btn btn-secondary btn-sm" onclick="salesModule.viewItem(${item.id})">View</button>
                    <button class="btn btn-secondary btn-sm" onclick="salesModule.postItem(${item.id})">Post</button>
                </td>
            </tr>
        `).join('');
    }

    renderReturnRows() {
        // Mock return data
        const returns = [
            { id: 'R001', customer: 'Acme Corporation', returnDate: '2023-01-25', originalInvoice: 'INV001', amount: 500, status: 'Pending' },
            { id: 'R002', customer: 'Tech Solutions Inc', returnDate: '2023-02-05', originalInvoice: 'INV002', amount: 200, status: 'Approved' }
        ];
        return returns.map(item => `
            <tr>
                <td>${item.id}</td>
                <td>${item.customer}</td>
                <td>${item.returnDate}</td>
                <td>${item.originalInvoice}</td>
                <td>$${item.amount.toLocaleString()}</td>
                <td><span class="status-${item.status.toLowerCase()}">${item.status}</span></td>
                <td>
                    <button class="btn btn-secondary btn-sm" onclick="salesModule.editItem('${item.id}')">Edit</button>
                    <button class="btn btn-secondary btn-sm" onclick="salesModule.viewItem('${item.id}')">View</button>
                    <button class="btn btn-secondary btn-sm" onclick="salesModule.postItem('${item.id}')">Post</button>
                </td>
            </tr>
        `).join('');
    }

    renderCreditMemoRows() {
        // Mock credit memo data
        const creditMemos = [
            { id: 'CM001', customer: 'Acme Corporation', creditDate: '2023-01-30', originalInvoice: 'INV001', amount: 250, status: 'Open' },
            { id: 'CM002', customer: 'Tech Solutions Inc', creditDate: '2023-02-10', originalInvoice: 'INV002', amount: 150, status: 'Applied' }
        ];
        return creditMemos.map(item => `
            <tr>
                <td>${item.id}</td>
                <td>${item.customer}</td>
                <td>${item.creditDate}</td>
                <td>${item.originalInvoice}</td>
                <td>$${item.amount.toLocaleString()}</td>
                <td><span class="status-${item.status.toLowerCase()}">${item.status}</span></td>
                <td>
                    <button class="btn btn-secondary btn-sm" onclick="salesModule.editItem('${item.id}')">Edit</button>
                    <button class="btn btn-secondary btn-sm" onclick="salesModule.viewItem('${item.id}')">View</button>
                    <button class="btn btn-secondary btn-sm" onclick="salesModule.postItem('${item.id}')">Post</button>
                </td>
            </tr>
        `).join('');
    }

    filterTable(searchTerm, statusFilter) {
        const table = $('#sales-table').DataTable();
        table.search(searchTerm).draw();

        if (statusFilter) {
            table.column(4).search(statusFilter, true, false).draw();
        }
    }

    createNew() {
        const modalContent = `
            <form id="sales-form">
                <div class="form-group">
                    <label for="customer">Customer</label>
                    <select id="customer" required>
                        <option value="">Select Customer</option>
                        ${this.getCustomerOptions()}
                    </select>
                </div>
                <div class="form-group">
                    <label for="amount">Amount</label>
                    <input type="number" id="amount" step="0.01" required>
                </div>
                <div class="form-group">
                    <label for="date">Date</label>
                    <input type="date" id="date" required>
                </div>
                <div class="form-group">
                    <label for="status">Status</label>
                    <select id="status">
                        <option value="Open">Open</option>
                        <option value="Released">Released</option>
                        <option value="Paid">Paid</option>
                    </select>
                </div>
            </form>
        `;

        appUtils.openModal(`New ${this.getSubsectionTitle().slice(0, -1)}`, modalContent);

        // Add form submission handler
        setTimeout(() => {
            document.getElementById('sales-form').addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveNewItem();
            });
        }, 100);
    }

    getCustomerOptions() {
        const customers = appUtils.getData('customers') || [];
        return customers.map(customer => `<option value="${customer.id}">${customer.name}</option>`).join('');
    }

    saveNewItem() {
        const formData = {
            id: Date.now(), // Simple ID generation
            customer: document.getElementById('customer').selectedOptions[0].text,
            amount: parseFloat(document.getElementById('amount').value),
            date: document.getElementById('date').value,
            status: document.getElementById('status').value
        };

        this.data.push(formData);
        appUtils.setData('invoices', this.data);
        appUtils.closeModal();

        // Re-render the table
        document.getElementById('content-area').innerHTML = this.render();
        this.init();
    }

    editItem(id) {
        const item = this.data.find(i => i.id === id);
        if (!item) return;

        const modalContent = `
            <form id="sales-form">
                <div class="form-group">
                    <label for="customer">Customer</label>
                    <select id="customer" required>
                        <option value="">Select Customer</option>
                        ${this.getCustomerOptions()}
                    </select>
                </div>
                <div class="form-group">
                    <label for="amount">Amount</label>
                    <input type="number" id="amount" step="0.01" value="${item.amount}" required>
                </div>
                <div class="form-group">
                    <label for="date">Date</label>
                    <input type="date" id="date" value="${item.date}" required>
                </div>
                <div class="form-group">
                    <label for="status">Status</label>
                    <select id="status">
                        <option value="Open" ${item.status === 'Open' ? 'selected' : ''}>Open</option>
                        <option value="Released" ${item.status === 'Released' ? 'selected' : ''}>Released</option>
                        <option value="Paid" ${item.status === 'Paid' ? 'selected' : ''}>Paid</option>
                    </select>
                </div>
            </form>
        `;

        appUtils.openModal(`Edit ${this.getSubsectionTitle().slice(0, -1)}`, modalContent);

        // Set selected customer
        setTimeout(() => {
            const customerSelect = document.getElementById('customer');
            const customers = appUtils.getData('customers') || [];
            const customer = customers.find(c => c.name === item.customer);
            if (customer) {
                customerSelect.value = customer.id;
            }

            document.getElementById('sales-form').addEventListener('submit', (e) => {
                e.preventDefault();
                this.updateItem(id);
            });
        }, 100);
    }

    updateItem(id) {
        const index = this.data.findIndex(i => i.id === id);
        if (index === -1) return;

        this.data[index] = {
            ...this.data[index],
            customer: document.getElementById('customer').selectedOptions[0].text,
            amount: parseFloat(document.getElementById('amount').value),
            date: document.getElementById('date').value,
            status: document.getElementById('status').value
        };

        appUtils.setData('invoices', this.data);
        appUtils.closeModal();

        // Re-render the table
        document.getElementById('content-area').innerHTML = this.render();
        this.init();
    }

    viewItem(id) {
        const item = this.data.find(i => i.id === id);
        if (!item) return;

        const modalContent = `
            <div class="item-details">
                <p><strong>ID:</strong> ${item.id}</p>
                <p><strong>Customer:</strong> ${item.customer}</p>
                <p><strong>Amount:</strong> $${item.amount.toLocaleString()}</p>
                <p><strong>Date:</strong> ${item.date}</p>
                <p><strong>Status:</strong> ${item.status}</p>
            </div>
        `;

        appUtils.openModal(`View ${this.getSubsectionTitle().slice(0, -1)}`, modalContent);
    }

    postItem(id) {
        // Mock posting functionality
        alert(`${this.getSubsectionTitle().slice(0, -1)} ${id} has been posted successfully!`);
    }

    exportData() {
        // Mock export functionality
        alert('Data exported successfully!');
    }
}
