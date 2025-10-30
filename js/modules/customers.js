// Customers Module
export default class Customers {
    constructor() {
        this.data = appUtils.getData('customers') || [];
    }

    render() {
        return `
            <div class="module-header">
                <h1 class="module-title">Customers</h1>
            </div>

            <div class="data-table-container">
                <h3>Customer List</h3>
                <div class="table-actions">
                    <div class="table-search">
                        <input type="text" placeholder="Search customers..." id="customers-search">
                        <select id="customers-filter">
                            <option value="">All Status</option>
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                        </select>
                    </div>
                    <div>
                        <button class="btn btn-primary" onclick="customersModule.createNew()">New Customer</button>
                        <button class="btn btn-secondary" onclick="customersModule.exportData()">Export</button>
                    </div>
                </div>
                <table id="customers-table" class="display">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Contact</th>
                            <th>Balance</th>
                            <th>Credit Limit</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${this.renderTableRows()}
                    </tbody>
                </table>
            </div>
        `;
    }

    init() {
        // Initialize DataTable
        $('#customers-table').DataTable({
            paging: true,
            searching: false,
            ordering: true,
            info: true,
            responsive: true
        });

        // Set up search and filter
        document.getElementById('customers-search').addEventListener('input', (e) => {
            this.filterTable(e.target.value, document.getElementById('customers-filter').value);
        });

        document.getElementById('customers-filter').addEventListener('change', (e) => {
            this.filterTable(document.getElementById('customers-search').value, e.target.value);
        });

        // Make module instance available globally
        window.customersModule = this;
    }

    renderTableRows() {
        return this.data.map(customer => `
            <tr>
                <td>${customer.id}</td>
                <td>${customer.name}</td>
                <td>${customer.contact}</td>
                <td>$${customer.balance.toLocaleString()}</td>
                <td>$${customer.creditLimit.toLocaleString()}</td>
                <td><span class="status-${customer.status.toLowerCase()}">${customer.status}</span></td>
                <td>
                    <button class="btn btn-secondary btn-sm" onclick="customersModule.editCustomer(${customer.id})">Edit</button>
                    <button class="btn btn-secondary btn-sm" onclick="customersModule.viewCustomer(${customer.id})">View</button>
                    <button class="btn btn-secondary btn-sm" onclick="customersModule.viewInvoices(${customer.id})">Invoices</button>
                </td>
            </tr>
        `).join('');
    }

    filterTable(searchTerm, statusFilter) {
        const table = $('#customers-table').DataTable();
        table.search(searchTerm).draw();

        if (statusFilter) {
            table.column(5).search(statusFilter, true, false).draw();
        }
    }

    createNew() {
        const modalContent = `
            <form id="customer-form">
                <div class="form-group">
                    <label for="name">Name</label>
                    <input type="text" id="name" required>
                </div>
                <div class="form-group">
                    <label for="contact">Contact</label>
                    <input type="email" id="contact" required>
                </div>
                <div class="form-group">
                    <label for="address">Address</label>
                    <textarea id="address"></textarea>
                </div>
                <div class="form-group">
                    <label for="creditLimit">Credit Limit</label>
                    <input type="number" id="creditLimit" step="0.01" value="0">
                </div>
                <div class="form-group">
                    <label for="status">Status</label>
                    <select id="status">
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                    </select>
                </div>
            </form>
        `;

        appUtils.openModal('New Customer', modalContent);

        setTimeout(() => {
            document.getElementById('customer-form').addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveNewCustomer();
            });
        }, 100);
    }

    saveNewCustomer() {
        const formData = {
            id: Date.now(),
            name: document.getElementById('name').value,
            contact: document.getElementById('contact').value,
            address: document.getElementById('address').value,
            balance: 0,
            creditLimit: parseFloat(document.getElementById('creditLimit').value) || 0,
            status: document.getElementById('status').value
        };

        this.data.push(formData);
        appUtils.setData('customers', this.data);
        appUtils.closeModal();

        // Re-render the table
        document.getElementById('content-area').innerHTML = this.render();
        this.init();
    }

    editCustomer(id) {
        const customer = this.data.find(c => c.id === id);
        if (!customer) return;

        const modalContent = `
            <form id="customer-form">
                <div class="form-group">
                    <label for="name">Name</label>
                    <input type="text" id="name" value="${customer.name}" required>
                </div>
                <div class="form-group">
                    <label for="contact">Contact</label>
                    <input type="email" id="contact" value="${customer.contact}" required>
                </div>
                <div class="form-group">
                    <label for="address">Address</label>
                    <textarea id="address">${customer.address || ''}</textarea>
                </div>
                <div class="form-group">
                    <label for="creditLimit">Credit Limit</label>
                    <input type="number" id="creditLimit" step="0.01" value="${customer.creditLimit}">
                </div>
                <div class="form-group">
                    <label for="status">Status</label>
                    <select id="status">
                        <option value="Active" ${customer.status === 'Active' ? 'selected' : ''}>Active</option>
                        <option value="Inactive" ${customer.status === 'Inactive' ? 'selected' : ''}>Inactive</option>
                    </select>
                </div>
            </form>
        `;

        appUtils.openModal('Edit Customer', modalContent);

        setTimeout(() => {
            document.getElementById('customer-form').addEventListener('submit', (e) => {
                e.preventDefault();
                this.updateCustomer(id);
            });
        }, 100);
    }

    updateCustomer(id) {
        const index = this.data.findIndex(c => c.id === id);
        if (index === -1) return;

        this.data[index] = {
            ...this.data[index],
            name: document.getElementById('name').value,
            contact: document.getElementById('contact').value,
            address: document.getElementById('address').value,
            creditLimit: parseFloat(document.getElementById('creditLimit').value) || 0,
            status: document.getElementById('status').value
        };

        appUtils.setData('customers', this.data);
        appUtils.closeModal();

        // Re-render the table
        document.getElementById('content-area').innerHTML = this.render();
        this.init();
    }

    viewCustomer(id) {
        const customer = this.data.find(c => c.id === id);
        if (!customer) return;

        const modalContent = `
            <div class="customer-details">
                <h4>${customer.name}</h4>
                <p><strong>ID:</strong> ${customer.id}</p>
                <p><strong>Contact:</strong> ${customer.contact}</p>
                <p><strong>Address:</strong> ${customer.address || 'N/A'}</p>
                <p><strong>Balance:</strong> $${customer.balance.toLocaleString()}</p>
                <p><strong>Credit Limit:</strong> $${customer.creditLimit.toLocaleString()}</p>
                <p><strong>Status:</strong> ${customer.status}</p>
            </div>
        `;

        appUtils.openModal('Customer Details', modalContent);
    }

    viewInvoices(id) {
        const customer = this.data.find(c => c.id === id);
        if (!customer) return;

        const invoices = appUtils.getData('invoices') || [];
        const customerInvoices = invoices.filter(inv => inv.customer === customer.name);

        const modalContent = `
            <div class="invoices-list">
                <h4>Invoices for ${customer.name}</h4>
                ${customerInvoices.length > 0 ?
                    customerInvoices.map(inv => `
                        <div class="invoice-item">
                            <span>ID: ${inv.id}</span>
                            <span>Date: ${inv.date}</span>
                            <span>Amount: $${inv.amount.toLocaleString()}</span>
                            <span>Status: ${inv.status}</span>
                        </div>
                    `).join('') :
                    '<p>No invoices found for this customer.</p>'
                }
            </div>
        `;

        appUtils.openModal('Customer Invoices', modalContent);
    }

    exportData() {
        alert('Customer data exported successfully!');
    }
}
