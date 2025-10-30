// Finance Module
export default class Finance {
    constructor() {
        this.data = appUtils.getData('finance') || {};
    }

    render() {
        const totalRevenue = this.calculateTotalRevenue();
        const totalExpenses = this.calculateTotalExpenses();
        const netProfit = totalRevenue - totalExpenses;

        return `
            <div class="module-header">
                <h1 class="module-title">Finance</h1>
                <div class="subsection-tabs">
                    <button class="btn btn-secondary ${this.currentSubsection === 'overview' ? 'active' : ''}" onclick="financeModule.setSubsection('overview')">Overview</button>
                    <button class="btn btn-secondary ${this.currentSubsection === 'ledger' ? 'active' : ''}" onclick="financeModule.setSubsection('ledger')">General Ledger</button>
                    <button class="btn btn-secondary ${this.currentSubsection === 'journals' ? 'active' : ''}" onclick="financeModule.setSubsection('journals')">Journals</button>
                    <button class="btn btn-secondary ${this.currentSubsection === 'reports' ? 'active' : ''}" onclick="financeModule.setSubsection('reports')">Reports</button>
                </div>
            </div>

            ${this.currentSubsection === 'overview' ? this.renderOverview(totalRevenue, totalExpenses, netProfit) : ''}
            ${this.currentSubsection === 'ledger' ? this.renderLedger() : ''}
            ${this.currentSubsection === 'journals' ? this.renderJournals() : ''}
            ${this.currentSubsection === 'reports' ? this.renderReports() : ''}
        `;
    }

    renderOverview(totalRevenue, totalExpenses, netProfit) {
        return `
            <div class="kpi-grid">
                <div class="kpi-card">
                    <div class="kpi-icon">
                        <i class="fas fa-dollar-sign"></i>
                    </div>
                    <div class="kpi-content">
                        <h3>$${totalRevenue.toLocaleString()}</h3>
                        <p>Total Revenue</p>
                    </div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-icon">
                        <i class="fas fa-minus-circle"></i>
                    </div>
                    <div class="kpi-content">
                        <h3>$${totalExpenses.toLocaleString()}</h3>
                        <p>Total Expenses</p>
                    </div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-icon">
                        <i class="fas fa-chart-line"></i>
                    </div>
                    <div class="kpi-content">
                        <h3 class="${netProfit >= 0 ? 'positive' : 'negative'}">$${netProfit.toLocaleString()}</h3>
                        <p>Net Profit</p>
                    </div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-icon">
                        <i class="fas fa-balance-scale"></i>
                    </div>
                    <div class="kpi-content">
                        <h3>$${this.calculateBalance().toLocaleString()}</h3>
                        <p>Account Balance</p>
                    </div>
                </div>
            </div>

            <div class="chart-container">
                <h3>Revenue vs Expenses</h3>
                <canvas id="financeChart" width="400" height="200"></canvas>
            </div>

            <div class="data-table-container">
                <h3>Recent Transactions</h3>
                <table id="transactions-table" class="display">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Description</th>
                            <th>Account</th>
                            <th>Debit</th>
                            <th>Credit</th>
                            <th>Balance</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${this.renderTransactionRows()}
                    </tbody>
                </table>
            </div>
        `;
    }

    renderLedger() {
        return `
            <div class="data-table-container">
                <h3>Chart of Accounts</h3>
                <div class="table-actions">
                    <div>
                        <button class="btn btn-primary" onclick="financeModule.createAccount()">New Account</button>
                        <button class="btn btn-secondary" onclick="financeModule.exportData()">Export</button>
                    </div>
                </div>
                <table id="accounts-table" class="display">
                    <thead>
                        <tr>
                            <th>Account No.</th>
                            <th>Name</th>
                            <th>Type</th>
                            <th>Balance</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${this.renderAccountRows()}
                    </tbody>
                </table>
            </div>
        `;
    }

    renderJournals() {
        return `
            <div class="data-table-container">
                <h3>General Journal Entries</h3>
                <div class="table-actions">
                    <div>
                        <button class="btn btn-primary" onclick="financeModule.createJournalEntry()">New Entry</button>
                        <button class="btn btn-secondary" onclick="financeModule.postEntries()">Post Entries</button>
                    </div>
                </div>
                <table id="journals-table" class="display">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Document No.</th>
                            <th>Description</th>
                            <th>Account</th>
                            <th>Debit</th>
                            <th>Credit</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${this.renderJournalRows()}
                    </tbody>
                </table>
            </div>
        `;
    }

    renderReports() {
        return `
            <div class="action-tiles">
                <div class="action-tile" onclick="financeModule.generateReport('income-statement')">
                    <i class="fas fa-file-alt"></i>
                    <h4>Income Statement</h4>
                    <p>View profit and loss report</p>
                </div>
                <div class="action-tile" onclick="financeModule.generateReport('balance-sheet')">
                    <i class="fas fa-balance-scale"></i>
                    <h4>Balance Sheet</h4>
                    <p>View assets, liabilities, and equity</p>
                </div>
                <div class="action-tile" onclick="financeModule.generateReport('trial-balance')">
                    <i class="fas fa-list"></i>
                    <h4>Trial Balance</h4>
                    <p>View account balances</p>
                </div>
                <div class="action-tile" onclick="financeModule.generateReport('cash-flow')">
                    <i class="fas fa-money-bill-wave"></i>
                    <h4>Cash Flow</h4>
                    <p>View cash flow statement</p>
                </div>
            </div>

            <div class="data-table-container" id="report-container" style="display: none;">
                <h3 id="report-title"></h3>
                <div id="report-content"></div>
                <div class="table-actions">
                    <button class="btn btn-secondary" onclick="financeModule.exportReport()">Export Report</button>
                </div>
            </div>
        `;
    }

    init() {
        this.currentSubsection = 'overview';

        // Initialize DataTable if present
        if ($('#transactions-table').length) {
            $('#transactions-table').DataTable({
                paging: true,
                searching: true,
                ordering: true,
                info: true,
                responsive: true
            });
        }

        if ($('#accounts-table').length) {
            $('#accounts-table').DataTable({
                paging: true,
                searching: true,
                ordering: true,
                info: true,
                responsive: true
            });
        }

        if ($('#journals-table').length) {
            $('#journals-table').DataTable({
                paging: true,
                searching: true,
                ordering: true,
                info: true,
                responsive: true
            });
        }

        // Render charts if in overview
        if (this.currentSubsection === 'overview') {
            this.renderCharts();
        }

        // Make module instance available globally
        window.financeModule = this;
    }

    setSubsection(subsection) {
        this.currentSubsection = subsection;
        // Re-render the module
        document.getElementById('content-area').innerHTML = this.render();
        this.init();
    }

    calculateTotalRevenue() {
        // Mock calculation
        return 150000;
    }

    calculateTotalExpenses() {
        // Mock calculation
        return 120000;
    }

    calculateBalance() {
        // Mock calculation
        return 50000;
    }

    renderCharts() {
        const ctx = document.getElementById('financeChart');
        if (ctx) {
            new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                    datasets: [{
                        label: 'Revenue',
                        data: [12000, 19000, 15000, 25000, 22000, 30000],
                        backgroundColor: '#0078D4'
                    }, {
                        label: 'Expenses',
                        data: [10000, 15000, 12000, 20000, 18000, 25000],
                        backgroundColor: '#D13438'
                    }]
                },
                options: {
                    responsive: true,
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
    }

    renderTransactionRows() {
        const transactions = this.data.transactions || [
            { date: '2023-01-15', description: 'Sales Invoice #001', account: 'Revenue', debit: 0, credit: 5000, balance: 5000 },
            { date: '2023-01-16', description: 'Office Supplies', account: 'Expenses', debit: 500, credit: 0, balance: 4500 },
            { date: '2023-01-20', description: 'Customer Payment', account: 'Cash', debit: 0, credit: 3000, balance: 7500 },
        ];

        return transactions.map(t => `
            <tr>
                <td>${t.date}</td>
                <td>${t.description}</td>
                <td>${t.account}</td>
                <td>$${t.debit.toLocaleString()}</td>
                <td>$${t.credit.toLocaleString()}</td>
                <td>$${t.balance.toLocaleString()}</td>
            </tr>
        `).join('');
    }

    renderAccountRows() {
        const accounts = this.data.accounts || [
            { number: '1000', name: 'Cash', type: 'Asset', balance: 50000 },
            { number: '2000', name: 'Accounts Receivable', type: 'Asset', balance: 15000 },
            { number: '3000', name: 'Revenue', type: 'Revenue', balance: 150000 },
            { number: '4000', name: 'Expenses', type: 'Expense', balance: 120000 },
        ];

        return accounts.map(a => `
            <tr>
                <td>${a.number}</td>
                <td>${a.name}</td>
                <td>${a.type}</td>
                <td>$${a.balance.toLocaleString()}</td>
                <td>
                    <button class="btn btn-secondary btn-sm" onclick="financeModule.viewAccount('${a.number}')">View</button>
                </td>
            </tr>
        `).join('');
    }

    viewAccount(accountNumber) {
        const accounts = this.data.accounts || [
            { number: '1000', name: 'Cash', type: 'Asset', balance: 50000 },
            { number: '2000', name: 'Accounts Receivable', type: 'Asset', balance: 15000 },
            { number: '3000', name: 'Revenue', type: 'Revenue', balance: 150000 },
            { number: '4000', name: 'Expenses', type: 'Expense', balance: 120000 },
        ];

        const account = accounts.find(a => a.number === accountNumber);
        if (!account) return;

        const modalContent = `
            <div class="account-details">
                <p><strong>Account Number:</strong> ${account.number}</p>
                <p><strong>Name:</strong> ${account.name}</p>
                <p><strong>Type:</strong> ${account.type}</p>
                <p><strong>Balance:</strong> $${account.balance.toLocaleString()}</p>
            </div>
        `;

        appUtils.openModal(`View Account: ${account.name}`, modalContent);
    }

    renderJournalRows() {
        const journals = this.data.journals || [
            { date: '2023-01-15', documentNo: 'JV001', description: 'Monthly Depreciation', account: 'Accumulated Depreciation', debit: 1000, credit: 0, status: 'Posted' },
            { date: '2023-01-16', documentNo: 'JV002', description: 'Office Rent', account: 'Rent Expense', debit: 2000, credit: 0, status: 'Open' },
        ];

        return journals.map(j => `
            <tr>
                <td>${j.date}</td>
                <td>${j.documentNo}</td>
                <td>${j.description}</td>
                <td>${j.account}</td>
                <td>$${j.debit.toLocaleString()}</td>
                <td>$${j.credit.toLocaleString()}</td>
                <td><span class="status-${j.status.toLowerCase()}">${j.status}</span></td>
            </tr>
        `).join('');
    }

    createAccount() {
        const modalContent = `
            <form id="account-form">
                <div class="form-group">
                    <label for="accountNumber">Account Number</label>
                    <input type="text" id="accountNumber" required>
                </div>
                <div class="form-group">
                    <label for="accountName">Account Name</label>
                    <input type="text" id="accountName" required>
                </div>
                <div class="form-group">
                    <label for="accountType">Account Type</label>
                    <select id="accountType" required>
                        <option value="Asset">Asset</option>
                        <option value="Liability">Liability</option>
                        <option value="Equity">Equity</option>
                        <option value="Revenue">Revenue</option>
                        <option value="Expense">Expense</option>
                    </select>
                </div>
            </form>
        `;

        appUtils.openModal('New Account', modalContent);

        setTimeout(() => {
            document.getElementById('account-form').addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveNewAccount();
            });
        }, 100);
    }

    saveNewAccount() {
        const account = {
            number: document.getElementById('accountNumber').value,
            name: document.getElementById('accountName').value,
            type: document.getElementById('accountType').value,
            balance: 0
        };

        if (!this.data.accounts) this.data.accounts = [];
        this.data.accounts.push(account);
        appUtils.setData('finance', this.data);
        appUtils.closeModal();

        // Re-render
        document.getElementById('content-area').innerHTML = this.render();
        this.init();
    }

    createJournalEntry() {
        alert('Journal entry creation would open a detailed form here');
    }

    postEntries() {
        alert('Selected entries have been posted');
    }

    generateReport(type) {
        const reportContainer = document.getElementById('report-container');
        const reportTitle = document.getElementById('report-title');
        const reportContent = document.getElementById('report-content');

        reportContainer.style.display = 'block';

        switch (type) {
            case 'income-statement':
                reportTitle.textContent = 'Income Statement';
                reportContent.innerHTML = `
                    <table class="report-table">
                        <tr><td>Revenue</td><td>$${this.calculateTotalRevenue().toLocaleString()}</td></tr>
                        <tr><td>Expenses</td><td>$${this.calculateTotalExpenses().toLocaleString()}</td></tr>
                        <tr><td><strong>Net Profit</strong></td><td><strong>$${(this.calculateTotalRevenue() - this.calculateTotalExpenses()).toLocaleString()}</strong></td></tr>
                    </table>
                `;
                break;
            case 'balance-sheet':
                reportTitle.textContent = 'Balance Sheet';
                reportContent.innerHTML = `
                    <h4>Assets</h4>
                    <table class="report-table">
                        <tr><td>Cash</td><td>$${this.calculateBalance().toLocaleString()}</td></tr>
                        <tr><td>Accounts Receivable</td><td>$15,000</td></tr>
                        <tr><td><strong>Total Assets</strong></td><td><strong>$${ (this.calculateBalance() + 15000).toLocaleString()}</strong></td></tr>
                    </table>
                    <h4>Liabilities & Equity</h4>
                    <table class="report-table">
                        <tr><td>Equity</td><td>$${ (this.calculateBalance() + 15000 - 50000).toLocaleString()}</td></tr>
                        <tr><td><strong>Total Liabilities & Equity</strong></td><td><strong>$${ (this.calculateBalance() + 15000).toLocaleString()}</strong></td></tr>
                    </table>
                `;
                break;
            case 'trial-balance':
                reportTitle.textContent = 'Trial Balance';
                reportContent.innerHTML = this.renderAccountRows();
                break;
            case 'cash-flow':
                reportTitle.textContent = 'Cash Flow Statement';
                reportContent.innerHTML = '<p>Cash flow report content would be displayed here</p>';
                break;
        }
    }

    exportReport() {
        alert('Report exported successfully!');
    }

    exportData() {
        alert('Financial data exported successfully!');
    }
}
