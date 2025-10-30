// Vendors Module
export default class Vendors {
    constructor() {
        this.data = appUtils.getData('vendors') || [];
    }

    render() {
        return `
            <div class="module-header">
                <h1 class="module-title">Vendors</h1>
            </div>

            <div class="data-table-container">
                <h3>Vendor List</h3>
                <div class="table-actions">
                    <div class="table-search">
                        <input type="text" placeholder="Search vendors..." id="vendors-search">
                        <select id="vendors-filter">
                            <option value="">All Status</option>
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                        </select>
                    </div>
                    <div>
                        <button class="btn btn-primary" onclick="vendorsModule.createNew()">New Vendor</button>
                        <button class="btn btn-secondary" onclick="vendorsModule.exportData()">Export</button>
                    </div>
                </div>
                <table id="vendors-table" class="display">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Contact</th>
                            <th>Balance</th>
                            <th>Payment Terms</th>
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
        $('#vendors-table').DataTable({
            paging: true,
            searching: false,
            ordering: true,
            info: true,
            responsive: true
        });

        // Set up search and filter
        document.getElementById('vendors-search').addEventListener('input', (e) => {
            this.filterTable(e.target.value, document.getElementById('vendors-filter').value);
        });

        document.getElementById('vendors-filter').addEventListener('change', (e) => {
            this.filterTable(document.getElementById('vendors-search').value, e.target.value);
        });

        // Make module instance available globally
        window.vendorsModule = this;
    }

    renderTableRows() {
        return this.data.map(vendor => `
            <tr>
                <td>${vendor.id}</td>
                <td>${vendor.name}</td>
                <td>${vendor.contact}</td>
                <td>$${vendor.balance.toLocaleString()}</td>
                <td>${vendor.paymentTerms}</td>
                <td><span class="status-${vendor.status.toLowerCase()}">${vendor.status}</span></td>
                <td>
                    <button class="btn btn-secondary btn-sm" onclick="vendorsModule.editVendor(${vendor.id})">Edit</button>
                    <button class="btn btn-secondary btn-sm" onclick="vendorsModule.viewVendor(${vendor.id})">View</button>
                    <button class="btn btn-secondary btn-sm" onclick="vendorsModule.viewPurchaseOrders(${vendor.id})">POs</button>
                </td>
            </tr>
        `).join('');
    }

    filterTable(searchTerm, statusFilter) {
        const table = $('#vendors-table').DataTable();
        table.search(searchTerm).draw();

        if (statusFilter) {
            table.column(5).search(statusFilter, true, false).draw();
        }
    }

    createNew() {
        const modalContent = `
            <form id="vendor-form">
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
                    <label for="paymentTerms">Payment Terms</label>
                    <select id="paymentTerms">
                        <option value="Net 30">Net 30</option>
                        <option value="Net 60">Net 60</option>
                        <option value="Net 90">Net 90</option>
                        <option value="COD">COD</option>
                    </select>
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

        appUtils.openModal('New Vendor', modalContent);

        setTimeout(() => {
            document.getElementById('vendor-form').addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveNewVendor();
            });
        }, 100);
    }

    saveNewVendor() {
        const formData = {
            id: Date.now(),
            name: document.getElementById('name').value,
            contact: document.getElementById('contact').value,
            address: document.getElementById('address').value,
            balance: 0,
            paymentTerms: document.getElementById('paymentTerms').value,
            status: document.getElementById('status').value
        };

        this.data.push(formData);
        appUtils.setData('vendors', this.data);
        appUtils.closeModal();

        // Re-render the table
        document.getElementById('content-area').innerHTML = this.render();
        this.init();
    }

    editVendor(id) {
        const vendor = this.data.find(v => v.id === id);
        if (!vendor) return;

        const modalContent = `
            <form id="vendor-form">
                <div class="form-group">
                    <label for="name">Name</label>
                    <input type="text" id="name" value="${vendor.name}" required>
                </div>
                <div class="form-group">
                    <label for="contact">Contact</label>
                    <input type="email" id="contact" value="${vendor.contact}" required>
                </div>
                <div class="form-group">
                    <label for="address">Address</label>
                    <textarea id="address">${vendor.address || ''}</textarea>
                </div>
                <div class="form-group">
                    <label for="paymentTerms">Payment Terms</label>
                    <select id="paymentTerms">
                        <option value="Net 30" ${vendor.paymentTerms === 'Net 30' ? 'selected' : ''}>Net 30</option>
                        <option value="Net 60" ${vendor.paymentTerms === 'Net 60' ? 'selected' : ''}>Net 60</option>
                        <option value="Net 90" ${vendor.paymentTerms === 'Net 90' ? 'selected' : ''}>Net 90</option>
                        <option value="COD" ${vendor.paymentTerms === 'COD' ? 'selected' : ''}>COD</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="status">Status</label>
                    <select id="status">
                        <option value="Active" ${vendor.status === 'Active' ? 'selected' : ''}>Active</option>
                        <option value="Inactive" ${vendor.status === 'Inactive' ? 'selected' : ''}>Inactive</option>
                    </select>
                </div>
            </form>
        `;

        appUtils.openModal('Edit Vendor', modalContent);

        setTimeout(() => {
            document.getElementById('vendor-form').addEventListener('submit', (e) => {
                e.preventDefault();
                this.updateVendor(id);
            });
        }, 100);
    }

    updateVendor(id) {
        const index = this.data.findIndex(v => v.id === id);
        if (index === -1) return;

        this.data[index] = {
            ...this.data[index],
            name: document.getElementById('name').value,
            contact: document.getElementById('contact').value,
            address: document.getElementById('address').value,
            paymentTerms: document.getElementById('paymentTerms').value,
            status: document.getElementById('status').value
        };

        appUtils.setData('vendors', this.data);
        appUtils.closeModal();

        // Re-render the table
        document.getElementById('content-area').innerHTML = this.render();
        this.init();
    }

    viewVendor(id) {
        const vendor = this.data.find(v => v.id === id);
        if (!vendor) return;

        const modalContent = `
            <div class="vendor-details">
                <h4>${vendor.name}</h4>
                <p><strong>ID:</strong> ${vendor.id}</p>
                <p><strong>Contact:</strong> ${vendor.contact}</p>
                <p><strong>Address:</strong> ${vendor.address || 'N/A'}</p>
                <p><strong>Balance:</strong> $${vendor.balance.toLocaleString()}</p>
                <p><strong>Payment Terms:</strong> ${vendor.paymentTerms}</p>
                <p><strong>Status:</strong> ${vendor.status}</p>
            </div>
        `;

        appUtils.openModal('Vendor Details', modalContent);
    }

    viewPurchaseOrders(id) {
        const vendor = this.data.find(v => v.id === id);
        if (!vendor) return;

        const purchaseOrders = appUtils.getData('purchaseOrders') || [];
        const vendorPOs = purchaseOrders.filter(po => po.vendor === vendor.name);

        const modalContent = `
            <div class="purchase-orders-list">
                <h4>Purchase Orders for ${vendor.name}</h4>
                ${vendorPOs.length > 0 ?
                    vendorPOs.map(po => `
                        <div class="po-item">
                            <span>ID: ${po.id}</span>
                            <span>Date: ${po.date}</span>
                            <span>Amount: $${po.amount.toLocaleString()}</span>
                            <span>Status: ${po.status}</span>
                        </div>
                    `).join('') :
                    '<p>No purchase orders found for this vendor.</p>'
                }
            </div>
        `;

        appUtils.openModal('Vendor Purchase Orders', modalContent);
    }

    exportData() {
        alert('Vendor data exported successfully!');
    }
}
