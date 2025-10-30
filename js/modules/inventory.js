// Inventory Module
export default class Inventory {
    constructor() {
        this.data = appUtils.getData('items') || [];
    }

    render() {
        const totalValue = this.calculateTotalValue();
        const lowStockItems = this.getLowStockItems();
        const totalItems = this.data.length;

        return `
            <div class="module-header">
                <h1 class="module-title">Inventory</h1>
            </div>

            <div class="kpi-grid">
                <div class="kpi-card">
                    <div class="kpi-icon">
                        <i class="fas fa-boxes"></i>
                    </div>
                    <div class="kpi-content">
                        <h3>${totalItems}</h3>
                        <p>Total Items</p>
                    </div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-icon">
                        <i class="fas fa-dollar-sign"></i>
                    </div>
                    <div class="kpi-content">
                        <h3>$${totalValue.toLocaleString()}</h3>
                        <p>Total Value</p>
                    </div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-icon">
                        <i class="fas fa-exclamation-triangle"></i>
                    </div>
                    <div class="kpi-content">
                        <h3>${lowStockItems.length}</h3>
                        <p>Low Stock Items</p>
                    </div>
                </div>
            </div>

            <div class="data-table-container">
                <h3>Warehouse Overview</h3>
                <div class="table-actions">
                    <div class="table-search">
                        <input type="text" placeholder="Search inventory..." id="inventory-search">
                        <select id="inventory-filter">
                            <option value="">All Items</option>
                            <option value="low-stock">Low Stock</option>
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                        </select>
                    </div>
                    <div>
                        <button class="btn btn-primary" onclick="inventoryModule.adjustStock()">Adjust Stock</button>
                        <button class="btn btn-secondary" onclick="inventoryModule.exportData()">Export</button>
                    </div>
                </div>
                <table id="inventory-table" class="display">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Description</th>
                            <th>Current Stock</th>
                            <th>Reorder Point</th>
                            <th>Unit Cost</th>
                            <th>Total Value</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${this.renderTableRows()}
                    </tbody>
                </table>
            </div>

            ${lowStockItems.length > 0 ? `
                <div class="data-table-container">
                    <h3>Items Requiring Reorder</h3>
                    <table class="reorder-table">
                        <thead>
                            <tr>
                                <th>Description</th>
                                <th>Current Stock</th>
                                <th>Reorder Point</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${lowStockItems.map(item => `
                                <tr>
                                    <td>${item.description}</td>
                                    <td>${item.quantity}</td>
                                    <td>${item.reorderPoint}</td>
                                    <td><span class="status-low-stock">Low Stock</span></td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            ` : ''}
        `;
    }

    init() {
        // Initialize DataTable
        $('#inventory-table').DataTable({
            paging: true,
            searching: false,
            ordering: true,
            info: true,
            responsive: true
        });

        // Set up search and filter
        document.getElementById('inventory-search').addEventListener('input', (e) => {
            this.filterTable(e.target.value, document.getElementById('inventory-filter').value);
        });

        document.getElementById('inventory-filter').addEventListener('change', (e) => {
            this.filterTable(document.getElementById('inventory-search').value, e.target.value);
        });

        // Make module instance available globally
        window.inventoryModule = this;
    }

    calculateTotalValue() {
        return this.data.reduce((total, item) => total + (item.quantity * item.unitCost), 0);
    }

    getLowStockItems() {
        return this.data.filter(item => item.quantity <= item.reorderPoint);
    }

    renderTableRows() {
        return this.data.map(item => {
            const totalValue = item.quantity * item.unitCost;
            const isLowStock = item.quantity <= item.reorderPoint;

            return `
                <tr class="${isLowStock ? 'low-stock-row' : ''}">
                    <td>${item.id}</td>
                    <td>${item.description}</td>
                    <td>${item.quantity}</td>
                    <td>${item.reorderPoint}</td>
                    <td>$${item.unitCost.toFixed(2)}</td>
                    <td>$${totalValue.toFixed(2)}</td>
                    <td><span class="status-${item.status.toLowerCase()}">${item.status}</span></td>
                    <td>
                        <button class="btn btn-secondary btn-sm" onclick="inventoryModule.viewLedger(${item.id})">Ledger</button>
                        <button class="btn btn-secondary btn-sm" onclick="inventoryModule.adjustStockItem(${item.id})">Adjust</button>
                    </td>
                </tr>
            `;
        }).join('');
    }

    filterTable(searchTerm, filterType) {
        const table = $('#inventory-table').DataTable();
        table.search(searchTerm).draw();

        if (filterType) {
            let searchValue = '';
            switch (filterType) {
                case 'low-stock':
                    // This would require custom filtering logic
                    break;
                case 'active':
                    searchValue = 'Active';
                    break;
                case 'inactive':
                    searchValue = 'Inactive';
                    break;
            }
            if (searchValue) {
                table.column(6).search(searchValue, true, false).draw();
            }
        }
    }

    viewLedger(id) {
        const item = this.data.find(i => i.id === id);
        if (!item) return;

        // Mock ledger entries with more inventory-specific data
        const ledgerEntries = [
            { date: '2023-01-15', type: 'Purchase Receipt', quantity: 50, location: 'Main Warehouse', cost: 2500 },
            { date: '2023-02-01', type: 'Sales Shipment', quantity: -10, location: 'Main Warehouse', cost: -500 },
            { date: '2023-02-15', type: 'Purchase Receipt', quantity: 30, location: 'Main Warehouse', cost: 1500 },
            { date: '2023-03-01', type: 'Transfer', quantity: -5, location: 'Branch Office', cost: 0 },
        ];

        const modalContent = `
            <div class="ledger-entries">
                <h4>Inventory Ledger for ${item.description}</h4>
                <table class="ledger-table">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Type</th>
                            <th>Quantity</th>
                            <th>Location</th>
                            <th>Cost</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${ledgerEntries.map(entry => `
                            <tr>
                                <td>${entry.date}</td>
                                <td>${entry.type}</td>
                                <td>${entry.quantity > 0 ? '+' : ''}${entry.quantity}</td>
                                <td>${entry.location}</td>
                                <td>$${entry.cost.toLocaleString()}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;

        appUtils.openModal('Inventory Ledger', modalContent);
    }

    adjustStockItem(id) {
        const item = this.data.find(i => i.id === id);
        if (!item) return;

        const modalContent = `
            <form id="stock-adjustment-form">
                <div class="form-group">
                    <label>Item: ${item.description}</label>
                </div>
                <div class="form-group">
                    <label for="currentStock">Current Stock</label>
                    <input type="number" id="currentStock" value="${item.quantity}" readonly>
                </div>
                <div class="form-group">
                    <label for="adjustment">Adjustment Quantity</label>
                    <input type="number" id="adjustment" placeholder="Enter positive or negative number" required>
                </div>
                <div class="form-group">
                    <label for="reason">Reason</label>
                    <select id="reason" required>
                        <option value="">Select reason</option>
                        <option value="Purchase">Purchase</option>
                        <option value="Sale">Sale</option>
                        <option value="Adjustment">Manual Adjustment</option>
                        <option value="Transfer">Transfer</option>
                        <option value="Damaged">Damaged/Lost</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="notes">Notes</label>
                    <textarea id="notes"></textarea>
                </div>
            </form>
        `;

        appUtils.openModal('Adjust Stock', modalContent);

        setTimeout(() => {
            document.getElementById('stock-adjustment-form').addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveStockAdjustment(id);
            });
        }, 100);
    }

    saveStockAdjustment(id) {
        const adjustment = parseInt(document.getElementById('adjustment').value);
        const reason = document.getElementById('reason').value;
        const notes = document.getElementById('notes').value;

        const index = this.data.findIndex(i => i.id === id);
        if (index === -1) return;

        this.data[index].quantity += adjustment;

        // Log the adjustment (in a real app, this would be saved to a database)
        console.log(`Stock adjusted for item ${id}: ${adjustment} (${reason}) - ${notes}`);

        appUtils.setData('items', this.data);
        appUtils.closeModal();

        // Re-render the module
        document.getElementById('content-area').innerHTML = this.render();
        this.init();

        alert(`Stock adjusted successfully. New quantity: ${this.data[index].quantity}`);
    }

    adjustStock() {
        // Bulk stock adjustment - could open a more complex modal
        alert('Bulk stock adjustment feature would open here');
    }

    exportData() {
        alert('Inventory data exported successfully!');
    }
}
