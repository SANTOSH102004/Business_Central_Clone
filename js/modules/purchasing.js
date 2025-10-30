// Purchasing Module
export default class Purchasing {
    constructor() {
        this.data = appUtils.getData('purchaseOrders') || [];
    }

    render() {
        return `
            <div class="module-header">
                <h1 class="module-title">Purchasing</h1>
                <div class="subsection-tabs">
                    <button class="btn btn-secondary ${this.currentSubsection === 'overview' ? 'active' : ''}" onclick="purchasingModule.setSubsection('overview')">Overview</button>
                    <button class="btn btn-secondary ${this.currentSubsection === 'orders' ? 'active' : ''}" onclick="purchasingModule.setSubsection('orders')">Purchase Orders</button>
                    <button class="btn btn-secondary ${this.currentSubsection === 'receipts' ? 'active' : ''}" onclick="purchasingModule.setSubsection('receipts')">Receipts</button>
                    <button class="btn btn-secondary ${this.currentSubsection === 'invoices' ? 'active' : ''}" onclick="purchasingModule.setSubsection('invoices')">Invoices</button>
                </div>
            </div>

            ${this.renderSubsectionContent()}
        `;
    }

    init() {
        this.currentSubsection = 'overview';

        // Initialize DataTable if table exists
        if (document.getElementById('purchasing-table')) {
            $('#purchasing-table').DataTable({
                paging: true,
                searching: false,
                ordering: true,
                info: true,
                responsive: true
            });
        }

        // Set up search and filter if elements exist
        const searchInput = document.getElementById('purchasing-search');
        const filterSelect = document.getElementById('purchasing-filter');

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

        // Make module instance available globally
        window.purchasingModule = this;
    }

    setSubsection(subsection) {
        this.currentSubsection = subsection;
        // Re-render the module
        document.getElementById('content-area').innerHTML = this.render();
        this.init();
    }

    getSubsectionTitle() {
        const titles = {
            overview: 'Purchase Overview',
            orders: 'Purchase Orders',
            receipts: 'Purchase Receipts',
            invoices: 'Purchase Invoices'
        };
        return titles[this.currentSubsection] || 'Purchase Overview';
    }

    renderSubsectionContent() {
        switch (this.currentSubsection) {
            case 'overview':
                return this.renderOverview();
            case 'orders':
                return this.renderOrders();
            case 'receipts':
                return this.renderReceipts();
            case 'invoices':
                return this.renderInvoices();
            default:
                return this.renderOverview();
        }
    }

    renderOverview() {
        return `
            <div class="purchasing-overview">
                <div class="kpi-grid">
                    <div class="kpi-card">
                        <div class="kpi-icon">
                            <i class="fas fa-shopping-cart"></i>
                        </div>
                        <div class="kpi-content">
                            <h3>$89,230</h3>
                            <p>Total Purchases</p>
                        </div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-icon">
                            <i class="fas fa-clock"></i>
                        </div>
                        <div class="kpi-content">
                            <h3>$12,450</h3>
                            <p>Outstanding</p>
                        </div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-icon">
                            <i class="fas fa-truck"></i>
                        </div>
                        <div class="kpi-content">
                            <h3>8</h3>
                            <p>Open Orders</p>
                        </div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-icon">
                            <i class="fas fa-file-invoice"></i>
                        </div>
                        <div class="kpi-content">
                            <h3>15</h3>
                            <p>Pending Receipts</p>
                        </div>
                    </div>
                </div>

                <div class="chart-container">
                    <h3>Purchase Performance</h3>
                    <canvas id="purchase-performance-chart" width="400" height="200"></canvas>
                </div>
            </div>
        `;
    }

    renderOrders() {
        return `
            <div class="data-table-container">
                <h3>Purchase Orders</h3>
                <div class="table-actions">
                    <div class="table-search">
                        <input type="text" placeholder="Search orders..." id="purchasing-search">
                        <select id="purchasing-filter">
                            <option value="">All Status</option>
                            <option value="open">Open</option>
                            <option value="released">Released</option>
                            <option value="received">Received</option>
                            <option value="invoiced">Invoiced</option>
                        </select>
                    </div>
                    <div>
                        <button class="btn btn-primary" onclick="purchasingModule.createNew()">New Purchase Order</button>
                        <button class="btn btn-secondary" onclick="purchasingModule.exportData()">Export</button>
                    </div>
                </div>
                <table id="purchasing-table" class="display">
                    <thead>
                        <tr>
                            <th>PO No</th>
                            <th>Vendor</th>
                            <th>Order Date</th>
                            <th>Expected Date</th>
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

    renderReceipts() {
        return `
            <div class="data-table-container">
                <h3>Purchase Receipts</h3>
                <div class="table-actions">
                    <div class="table-search">
                        <input type="text" placeholder="Search receipts..." id="purchasing-search">
                        <select id="purchasing-filter">
                            <option value="">All Status</option>
                            <option value="pending">Pending</option>
                            <option value="received">Received</option>
                            <option value="posted">Posted</option>
                        </select>
                    </div>
                    <div>
                        <button class="btn btn-primary" onclick="purchasingModule.createNew()">New Receipt</button>
                        <button class="btn btn-secondary" onclick="purchasingModule.exportData()">Export</button>
                    </div>
                </div>
                <table id="purchasing-table" class="display">
                    <thead>
                        <tr>
                            <th>Receipt No</th>
                            <th>Vendor</th>
                            <th>Receipt Date</th>
                            <th>PO Reference</th>
                            <th>Amount</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${this.renderReceiptRows()}
                    </tbody>
                </table>
            </div>
        `;
    }

    renderInvoices() {
        return `
            <div class="data-table-container">
                <h3>Purchase Invoices</h3>
                <div class="table-actions">
                    <div class="table-search">
                        <input type="text" placeholder="Search invoices..." id="purchasing-search">
                        <select id="purchasing-filter">
                            <option value="">All Status</option>
                            <option value="open">Open</option>
                            <option value="paid">Paid</option>
                            <option value="overdue">Overdue</option>
                        </select>
                    </div>
                    <div>
                        <button class="btn btn-primary" onclick="purchasingModule.createNew()">New Invoice</button>
                        <button class="btn btn-secondary" onclick="purchasingModule.exportData()">Export</button>
                    </div>
                </div>
                <table id="purchasing-table" class="display">
                    <thead>
                        <tr>
                            <th>Invoice No</th>
                            <th>Vendor</th>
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

    renderOrderRows() {
        return this.data.map(item => `
            <tr>
                <td>${item.id}</td>
                <td>${item.vendor}</td>
                <td>${item.date}</td>
                <td>${item.expectedDate || 'N/A'}</td>
                <td>$${item.amount.toLocaleString()}</td>
                <td><span class="status-${item.status.toLowerCase()}">${item.status}</span></td>
                <td>
                    <button class="btn btn-secondary btn-sm" onclick="purchasingModule.editItem(${item.id})">Edit</button>
                    <button class="btn btn-secondary btn-sm" onclick="purchasingModule.viewItem(${item.id})">View</button>
                    <button class="btn btn-secondary btn-sm" onclick="purchasingModule.postItem(${item.id})">Post</button>
                </td>
            </tr>
        `).join('');
    }

    renderReceiptRows() {
        // Mock receipt data
        const receipts = [
            { id: 'REC001', vendor: 'Office Supplies Co', receiptDate: '2023-01-15', poRef: 'PO001', amount: 1250, status: 'Received' },
            { id: 'REC002', vendor: 'Tech Hardware Inc', receiptDate: '2023-01-20', poRef: 'PO002', amount: 3200, status: 'Pending' },
            { id: 'REC003', vendor: 'Global Supplies Ltd', receiptDate: '2023-02-01', poRef: 'PO003', amount: 850, status: 'Posted' }
        ];
        return receipts.map(item => `
            <tr>
                <td>${item.id}</td>
                <td>${item.vendor}</td>
                <td>${item.receiptDate}</td>
                <td>${item.poRef}</td>
                <td>$${item.amount.toLocaleString()}</td>
                <td><span class="status-${item.status.toLowerCase()}">${item.status}</span></td>
                <td>
                    <button class="btn btn-secondary btn-sm" onclick="purchasingModule.editItem('${item.id}')">Edit</button>
                    <button class="btn btn-secondary btn-sm" onclick="purchasingModule.viewItem('${item.id}')">View</button>
                    <button class="btn btn-secondary btn-sm" onclick="purchasingModule.postItem('${item.id}')">Post</button>
                </td>
            </tr>
        `).join('');
    }

    renderInvoiceRows() {
        // Mock invoice data
        const invoices = [
            { id: 'PINV001', vendor: 'Office Supplies Co', invoiceDate: '2023-01-16', dueDate: '2023-02-15', amount: 1250, status: 'Open' },
            { id: 'PINV002', vendor: 'Tech Hardware Inc', invoiceDate: '2023-01-21', dueDate: '2023-02-20', amount: 3200, status: 'Paid' },
            { id: 'PINV003', vendor: 'Global Supplies Ltd', invoiceDate: '2023-02-02', dueDate: '2023-03-02', amount: 850, status: 'Overdue' }
        ];
        return invoices.map(item => `
            <tr>
                <td>${item.id}</td>
                <td>${item.vendor}</td>
                <td>${item.invoiceDate}</td>
                <td>${item.dueDate}</td>
                <td>$${item.amount.toLocaleString()}</td>
                <td><span class="status-${item.status.toLowerCase()}">${item.status}</span></td>
                <td>
                    <button class="btn btn-secondary btn-sm" onclick="purchasingModule.editItem('${item.id}')">Edit</button>
                    <button class="btn btn-secondary btn-sm" onclick="purchasingModule.viewItem('${item.id}')">View</button>
                    <button class="btn btn-secondary btn-sm" onclick="purchasingModule.postItem('${item.id}')">Post</button>
                </td>
            </tr>
        `).join('');
    }

    filterTable(searchTerm, statusFilter) {
        const table = $('#purchasing-table').DataTable();
        table.search(searchTerm).draw();

        if (statusFilter) {
            table.column(4).search(statusFilter, true, false).draw();
        }
    }

    createNew() {
        const modalContent = `
            <form id="purchasing-form">
                <div class="form-group">
                    <label for="vendor">Vendor</label>
                    <select id="vendor" required>
                        <option value="">Select Vendor</option>
                        ${this.getVendorOptions()}
                    </select>
                </div>
                <div class="form-group">
                    <label for="amount">Amount</label>
                    <input type="number" id="amount" step="0.01" required>
                </div>
                <div class="form-group">
                    <label for="date">Order Date</label>
                    <input type="date" id="date" required>
                </div>
                <div class="form-group">
                    <label for="expectedDate">Expected Receipt Date</label>
                    <input type="date" id="expectedDate">
                </div>
                <div class="form-group">
                    <label for="status">Status</label>
                    <select id="status">
                        <option value="Open">Open</option>
                        <option value="Released">Released</option>
                        <option value="Received">Received</option>
                        <option value="Invoiced">Invoiced</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="notes">Notes</label>
                    <textarea id="notes"></textarea>
                </div>
            </form>
        `;

        appUtils.openModal(`New ${this.getSubsectionTitle().slice(0, -1)}`, modalContent);

        setTimeout(() => {
            document.getElementById('purchasing-form').addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveNewItem();
            });
        }, 100);
    }

    getVendorOptions() {
        const vendors = appUtils.getData('vendors') || [];
        return vendors.map(vendor => `<option value="${vendor.id}">${vendor.name}</option>`).join('');
    }

    saveNewItem() {
        const formData = {
            id: Date.now(),
            vendor: document.getElementById('vendor').selectedOptions[0].text,
            amount: parseFloat(document.getElementById('amount').value),
            date: document.getElementById('date').value,
            expectedDate: document.getElementById('expectedDate').value,
            status: document.getElementById('status').value,
            notes: document.getElementById('notes').value
        };

        this.data.push(formData);
        appUtils.setData('purchaseOrders', this.data);
        appUtils.closeModal();

        // Re-render the table
        document.getElementById('content-area').innerHTML = this.render();
        this.init();
    }

    editItem(id) {
        const item = this.data.find(i => i.id === id);
        if (!item) return;

        const modalContent = `
            <form id="purchasing-form">
                <div class="form-group">
                    <label for="vendor">Vendor</label>
                    <select id="vendor" required>
                        <option value="">Select Vendor</option>
                        ${this.getVendorOptions()}
                    </select>
                </div>
                <div class="form-group">
                    <label for="amount">Amount</label>
                    <input type="number" id="amount" step="0.01" value="${item.amount}" required>
                </div>
                <div class="form-group">
                    <label for="date">Order Date</label>
                    <input type="date" id="date" value="${item.date}" required>
                </div>
                <div class="form-group">
                    <label for="expectedDate">Expected Receipt Date</label>
                    <input type="date" id="expectedDate" value="${item.expectedDate || ''}">
                </div>
                <div class="form-group">
                    <label for="status">Status</label>
                    <select id="status">
                        <option value="Open" ${item.status === 'Open' ? 'selected' : ''}>Open</option>
                        <option value="Released" ${item.status === 'Released' ? 'selected' : ''}>Released</option>
                        <option value="Received" ${item.status === 'Received' ? 'selected' : ''}>Received</option>
                        <option value="Invoiced" ${item.status === 'Invoiced' ? 'selected' : ''}>Invoiced</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="notes">Notes</label>
                    <textarea id="notes">${item.notes || ''}</textarea>
                </div>
            </form>
        `;

        appUtils.openModal(`Edit ${this.getSubsectionTitle().slice(0, -1)}`, modalContent);

        setTimeout(() => {
            const vendorSelect = document.getElementById('vendor');
            const vendors = appUtils.getData('vendors') || [];
            const vendor = vendors.find(v => v.name === item.vendor);
            if (vendor) {
                vendorSelect.value = vendor.id;
            }

            document.getElementById('purchasing-form').addEventListener('submit', (e) => {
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
            vendor: document.getElementById('vendor').selectedOptions[0].text,
            amount: parseFloat(document.getElementById('amount').value),
            date: document.getElementById('date').value,
            expectedDate: document.getElementById('expectedDate').value,
            status: document.getElementById('status').value,
            notes: document.getElementById('notes').value
        };

        appUtils.setData('purchaseOrders', this.data);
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
                <p><strong>Vendor:</strong> ${item.vendor}</p>
                <p><strong>Amount:</strong> $${item.amount.toLocaleString()}</p>
                <p><strong>Order Date:</strong> ${item.date}</p>
                <p><strong>Expected Date:</strong> ${item.expectedDate || 'N/A'}</p>
                <p><strong>Status:</strong> ${item.status}</p>
                <p><strong>Notes:</strong> ${item.notes || 'N/A'}</p>
            </div>
        `;

        appUtils.openModal(`View ${this.getSubsectionTitle().slice(0, -1)}`, modalContent);
    }

    postItem(id) {
        // Mock posting functionality
        alert(`${this.getSubsectionTitle().slice(0, -1)} ${id} has been posted successfully!`);
    }

    exportData() {
        alert('Purchasing data exported successfully!');
    }
}
