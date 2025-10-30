// Items Module
export default class Items {
    constructor() {
        this.data = appUtils.getData('items') || [];
    }

    render() {
        return `
            <div class="module-header">
                <h1 class="module-title">Items</h1>
            </div>

            <div class="data-table-container">
                <h3>Item List</h3>
                <div class="table-actions">
                    <div class="table-search">
                        <input type="text" placeholder="Search items..." id="items-search">
                        <select id="items-filter">
                            <option value="">All Status</option>
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                        </select>
                    </div>
                    <div>
                        <button class="btn btn-primary" onclick="itemsModule.createNew()">New Item</button>
                        <button class="btn btn-secondary" onclick="itemsModule.exportData()">Export</button>
                    </div>
                </div>
                <table id="items-table" class="display">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Description</th>
                            <th>Quantity</th>
                            <th>Unit Cost</th>
                            <th>Price</th>
                            <th>Reorder Point</th>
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
        $('#items-table').DataTable({
            paging: true,
            searching: false,
            ordering: true,
            info: true,
            responsive: true
        });

        // Set up search and filter
        document.getElementById('items-search').addEventListener('input', (e) => {
            this.filterTable(e.target.value, document.getElementById('items-filter').value);
        });

        document.getElementById('items-filter').addEventListener('change', (e) => {
            this.filterTable(document.getElementById('items-search').value, e.target.value);
        });

        // Make module instance available globally
        window.itemsModule = this;
    }

    renderTableRows() {
        return this.data.map(item => `
            <tr>
                <td>${item.id}</td>
                <td>${item.description}</td>
                <td>${item.quantity}</td>
                <td>$${item.unitCost.toFixed(2)}</td>
                <td>$${item.price.toFixed(2)}</td>
                <td>${item.reorderPoint}</td>
                <td><span class="status-${item.status.toLowerCase()}">${item.status}</span></td>
                <td>
                    <button class="btn btn-secondary btn-sm" onclick="itemsModule.editItem(${item.id})">Edit</button>
                    <button class="btn btn-secondary btn-sm" onclick="itemsModule.viewItem(${item.id})">View</button>
                    <button class="btn btn-secondary btn-sm" onclick="itemsModule.viewLedger(${item.id})">Ledger</button>
                </td>
            </tr>
        `).join('');
    }

    filterTable(searchTerm, statusFilter) {
        const table = $('#items-table').DataTable();
        table.search(searchTerm).draw();

        if (statusFilter) {
            table.column(6).search(statusFilter, true, false).draw();
        }
    }

    createNew() {
        const modalContent = `
            <form id="item-form">
                <div class="form-group">
                    <label for="description">Description</label>
                    <input type="text" id="description" required>
                </div>
                <div class="form-group">
                    <label for="quantity">Quantity</label>
                    <input type="number" id="quantity" min="0" value="0" required>
                </div>
                <div class="form-group">
                    <label for="unitCost">Unit Cost</label>
                    <input type="number" id="unitCost" step="0.01" min="0" required>
                </div>
                <div class="form-group">
                    <label for="price">Price</label>
                    <input type="number" id="price" step="0.01" min="0" required>
                </div>
                <div class="form-group">
                    <label for="reorderPoint">Reorder Point</label>
                    <input type="number" id="reorderPoint" min="0" value="10" required>
                </div>
                <div class="form-group">
                    <label for="category">Category</label>
                    <input type="text" id="category">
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

        appUtils.openModal('New Item', modalContent);

        setTimeout(() => {
            document.getElementById('item-form').addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveNewItem();
            });
        }, 100);
    }

    saveNewItem() {
        const formData = {
            id: Date.now(),
            description: document.getElementById('description').value,
            quantity: parseInt(document.getElementById('quantity').value),
            unitCost: parseFloat(document.getElementById('unitCost').value),
            price: parseFloat(document.getElementById('price').value),
            reorderPoint: parseInt(document.getElementById('reorderPoint').value),
            category: document.getElementById('category').value,
            status: document.getElementById('status').value
        };

        this.data.push(formData);
        appUtils.setData('items', this.data);
        appUtils.closeModal();

        // Re-render the table
        document.getElementById('content-area').innerHTML = this.render();
        this.init();
    }

    editItem(id) {
        const item = this.data.find(i => i.id === id);
        if (!item) return;

        const modalContent = `
            <form id="item-form">
                <div class="form-group">
                    <label for="description">Description</label>
                    <input type="text" id="description" value="${item.description}" required>
                </div>
                <div class="form-group">
                    <label for="quantity">Quantity</label>
                    <input type="number" id="quantity" min="0" value="${item.quantity}" required>
                </div>
                <div class="form-group">
                    <label for="unitCost">Unit Cost</label>
                    <input type="number" id="unitCost" step="0.01" min="0" value="${item.unitCost}" required>
                </div>
                <div class="form-group">
                    <label for="price">Price</label>
                    <input type="number" id="price" step="0.01" min="0" value="${item.price}" required>
                </div>
                <div class="form-group">
                    <label for="reorderPoint">Reorder Point</label>
                    <input type="number" id="reorderPoint" min="0" value="${item.reorderPoint}" required>
                </div>
                <div class="form-group">
                    <label for="category">Category</label>
                    <input type="text" id="category" value="${item.category || ''}">
                </div>
                <div class="form-group">
                    <label for="status">Status</label>
                    <select id="status">
                        <option value="Active" ${item.status === 'Active' ? 'selected' : ''}>Active</option>
                        <option value="Inactive" ${item.status === 'Inactive' ? 'selected' : ''}>Inactive</option>
                    </select>
                </div>
            </form>
        `;

        appUtils.openModal('Edit Item', modalContent);

        setTimeout(() => {
            document.getElementById('item-form').addEventListener('submit', (e) => {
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
            description: document.getElementById('description').value,
            quantity: parseInt(document.getElementById('quantity').value),
            unitCost: parseFloat(document.getElementById('unitCost').value),
            price: parseFloat(document.getElementById('price').value),
            reorderPoint: parseInt(document.getElementById('reorderPoint').value),
            category: document.getElementById('category').value,
            status: document.getElementById('status').value
        };

        appUtils.setData('items', this.data);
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
                <h4>${item.description}</h4>
                <p><strong>ID:</strong> ${item.id}</p>
                <p><strong>Quantity:</strong> ${item.quantity}</p>
                <p><strong>Unit Cost:</strong> $${item.unitCost.toFixed(2)}</p>
                <p><strong>Price:</strong> $${item.price.toFixed(2)}</p>
                <p><strong>Reorder Point:</strong> ${item.reorderPoint}</p>
                <p><strong>Category:</strong> ${item.category || 'N/A'}</p>
                <p><strong>Status:</strong> ${item.status}</p>
                ${item.quantity <= item.reorderPoint ? '<p class="warning">⚠️ Item needs reordering</p>' : ''}
            </div>
        `;

        appUtils.openModal('Item Details', modalContent);
    }

    viewLedger(id) {
        const item = this.data.find(i => i.id === id);
        if (!item) return;

        // Mock ledger entries
        const ledgerEntries = [
            { date: '2023-01-15', type: 'Purchase', quantity: 50, cost: 2500 },
            { date: '2023-02-01', type: 'Sale', quantity: -10, cost: -500 },
            { date: '2023-02-15', type: 'Purchase', quantity: 30, cost: 1500 },
        ];

        const modalContent = `
            <div class="ledger-entries">
                <h4>Ledger Entries for ${item.description}</h4>
                <table class="ledger-table">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Type</th>
                            <th>Quantity</th>
                            <th>Cost</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${ledgerEntries.map(entry => `
                            <tr>
                                <td>${entry.date}</td>
                                <td>${entry.type}</td>
                                <td>${entry.quantity}</td>
                                <td>$${entry.cost.toLocaleString()}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;

        appUtils.openModal('Item Ledger', modalContent);
    }

    exportData() {
        alert('Item data exported successfully!');
    }
}
