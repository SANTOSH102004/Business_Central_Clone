// Settings Module
export default class Settings {
    constructor() {
        this.settings = this.loadSettings();
    }

    render() {
        return `
            <div class="module-header">
                <h1 class="module-title">Settings</h1>
                <div class="subsection-tabs">
                    <button class="btn btn-secondary ${this.currentSubsection === 'company' ? 'active' : ''}" onclick="settingsModule.setSubsection('company')">Company Info</button>
                    <button class="btn btn-secondary ${this.currentSubsection === 'users' ? 'active' : ''}" onclick="settingsModule.setSubsection('users')">Users & Roles</button>
                    <button class="btn btn-secondary ${this.currentSubsection === 'system' ? 'active' : ''}" onclick="settingsModule.setSubsection('system')">System</button>
                    <button class="btn btn-secondary ${this.currentSubsection === 'appearance' ? 'active' : ''}" onclick="settingsModule.setSubsection('appearance')">Appearance</button>
                </div>
            </div>

            ${this.currentSubsection === 'company' ? this.renderCompanySettings() : ''}
            ${this.currentSubsection === 'users' ? this.renderUserSettings() : ''}
            ${this.currentSubsection === 'system' ? this.renderSystemSettings() : ''}
            ${this.currentSubsection === 'appearance' ? this.renderAppearanceSettings() : ''}
        `;
    }

    renderCompanySettings() {
        return `
            <div class="settings-section">
                <h3>Company Information</h3>
                <form id="company-form">
                    <div class="form-group">
                        <label for="companyName">Company Name</label>
                        <input type="text" id="companyName" value="${this.settings.companyName || ''}" required>
                    </div>
                    <div class="form-group">
                        <label for="address">Address</label>
                        <textarea id="address">${this.settings.address || ''}</textarea>
                    </div>
                    <div class="form-group">
                        <label for="phone">Phone</label>
                        <input type="tel" id="phone" value="${this.settings.phone || ''}">
                    </div>
                    <div class="form-group">
                        <label for="email">Email</label>
                        <input type="email" id="email" value="${this.settings.email || ''}">
                    </div>
                    <div class="form-group">
                        <label for="taxId">Tax ID</label>
                        <input type="text" id="taxId" value="${this.settings.taxId || ''}">
                    </div>
                    <div class="form-group">
                        <label for="fiscalYearStart">Fiscal Year Start</label>
                        <select id="fiscalYearStart">
                            <option value="January" ${this.settings.fiscalYearStart === 'January' ? 'selected' : ''}>January</option>
                            <option value="April" ${this.settings.fiscalYearStart === 'April' ? 'selected' : ''}>April</option>
                            <option value="July" ${this.settings.fiscalYearStart === 'July' ? 'selected' : ''}>July</option>
                            <option value="October" ${this.settings.fiscalYearStart === 'October' ? 'selected' : ''}>October</option>
                        </select>
                    </div>
                    <button type="submit" class="btn btn-primary">Save Company Info</button>
                </form>
            </div>
        `;
    }

    renderUserSettings() {
        return `
            <div class="settings-section">
                <h3>Users & Roles</h3>
                <div class="table-actions">
                    <button class="btn btn-primary" onclick="settingsModule.addUser()">Add User</button>
                </div>
                <table id="users-table" class="display">
                    <thead>
                        <tr>
                            <th>Username</th>
                            <th>Full Name</th>
                            <th>Role</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${this.renderUserRows()}
                    </tbody>
                </table>
            </div>
        `;
    }

    renderSystemSettings() {
        return `
            <div class="settings-section">
                <h3>System Settings</h3>
                <form id="system-form">
                    <div class="form-group">
                        <label for="currency">Default Currency</label>
                        <select id="currency">
                            <option value="USD" ${this.settings.currency === 'USD' ? 'selected' : ''}>USD ($)</option>
                            <option value="EUR" ${this.settings.currency === 'EUR' ? 'selected' : ''}>EUR (€)</option>
                            <option value="GBP" ${this.settings.currency === 'GBP' ? 'selected' : ''}>GBP (£)</option>
                            <option value="CAD" ${this.settings.currency === 'CAD' ? 'selected' : ''}>CAD (C$)</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="dateFormat">Date Format</label>
                        <select id="dateFormat">
                            <option value="MM/DD/YYYY" ${this.settings.dateFormat === 'MM/DD/YYYY' ? 'selected' : ''}>MM/DD/YYYY</option>
                            <option value="DD/MM/YYYY" ${this.settings.dateFormat === 'DD/MM/YYYY' ? 'selected' : ''}>DD/MM/YYYY</option>
                            <option value="YYYY-MM-DD" ${this.settings.dateFormat === 'YYYY-MM-DD' ? 'selected' : ''}>YYYY-MM-DD</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="timezone">Timezone</label>
                        <select id="timezone">
                            <option value="UTC" ${this.settings.timezone === 'UTC' ? 'selected' : ''}>UTC</option>
                            <option value="EST" ${this.settings.timezone === 'EST' ? 'selected' : ''}>Eastern Time</option>
                            <option value="PST" ${this.settings.timezone === 'PST' ? 'selected' : ''}>Pacific Time</option>
                            <option value="GMT" ${this.settings.timezone === 'GMT' ? 'selected' : ''}>GMT</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="autoBackup">Auto Backup</label>
                        <input type="checkbox" id="autoBackup" ${this.settings.autoBackup ? 'checked' : ''}>
                        <label for="autoBackup" class="checkbox-label">Enable automatic daily backups</label>
                    </div>
                    <div class="form-group">
                        <label for="sessionTimeout">Session Timeout (minutes)</label>
                        <input type="number" id="sessionTimeout" min="5" max="480" value="${this.settings.sessionTimeout || 60}">
                    </div>
                    <button type="submit" class="btn btn-primary">Save System Settings</button>
                </form>
            </div>
        `;
    }

    renderAppearanceSettings() {
        return `
            <div class="settings-section">
                <h3>Appearance</h3>
                <form id="appearance-form">
                    <div class="form-group">
                        <label for="theme">Theme</label>
                        <select id="theme">
                            <option value="light" ${this.settings.theme === 'light' ? 'selected' : ''}>Light</option>
                            <option value="dark" ${this.settings.theme === 'dark' ? 'selected' : ''}>Dark</option>
                            <option value="auto" ${this.settings.theme === 'auto' ? 'selected' : ''}>Auto (System)</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="sidebarCollapsed">Sidebar</label>
                        <input type="checkbox" id="sidebarCollapsed" ${this.settings.sidebarCollapsed ? 'checked' : ''}>
                        <label for="sidebarCollapsed" class="checkbox-label">Collapse sidebar by default</label>
                    </div>
                    <div class="form-group">
                        <label for="compactMode">Compact Mode</label>
                        <input type="checkbox" id="compactMode" ${this.settings.compactMode ? 'checked' : ''}>
                        <label for="compactMode" class="checkbox-label">Use compact layout</label>
                    </div>
                    <div class="form-group">
                        <label for="animations">Animations</label>
                        <input type="checkbox" id="animations" ${this.settings.animations !== false ? 'checked' : ''}>
                        <label for="animations" class="checkbox-label">Enable UI animations</label>
                    </div>
                    <button type="submit" class="btn btn-primary">Save Appearance Settings</button>
                </form>
            </div>
        `;
    }

    init() {
        this.currentSubsection = 'company';

        // Initialize DataTable for users if present
        if ($('#users-table').length) {
            $('#users-table').DataTable({
                paging: true,
                searching: true,
                ordering: true,
                info: true,
                responsive: true
            });
        }

        // Set up form submissions
        this.setupFormHandlers();

        // Make module instance available globally
        window.settingsModule = this;
    }

    setSubsection(subsection) {
        this.currentSubsection = subsection;
        // Re-render the module
        document.getElementById('content-area').innerHTML = this.render();
        this.init();
    }

    setupFormHandlers() {
        // Company form
        const companyForm = document.getElementById('company-form');
        if (companyForm) {
            companyForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveCompanySettings();
            });
        }

        // System form
        const systemForm = document.getElementById('system-form');
        if (systemForm) {
            systemForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveSystemSettings();
            });
        }

        // Appearance form
        const appearanceForm = document.getElementById('appearance-form');
        if (appearanceForm) {
            appearanceForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveAppearanceSettings();
            });
        }
    }

    loadSettings() {
        // Load settings from localStorage or use defaults
        const saved = localStorage.getItem('businessCentralSettings');
        return saved ? JSON.parse(saved) : {
            companyName: 'Demo Company',
            address: '123 Business St, City, State 12345',
            phone: '(555) 123-4567',
            email: 'info@democompany.com',
            taxId: '12-3456789',
            fiscalYearStart: 'January',
            currency: 'USD',
            dateFormat: 'MM/DD/YYYY',
            timezone: 'UTC',
            autoBackup: true,
            sessionTimeout: 60,
            theme: 'light',
            sidebarCollapsed: false,
            compactMode: false,
            animations: true,
            users: [
                { id: 1, username: 'admin', fullName: 'System Administrator', role: 'Administrator', status: 'Active' },
                { id: 2, username: 'manager', fullName: 'Sales Manager', role: 'Manager', status: 'Active' },
                { id: 3, username: 'user', fullName: 'Sales Representative', role: 'User', status: 'Active' }
            ]
        };
    }

    saveSettings() {
        localStorage.setItem('businessCentralSettings', JSON.stringify(this.settings));
    }

    saveCompanySettings() {
        this.settings.companyName = document.getElementById('companyName').value;
        this.settings.address = document.getElementById('address').value;
        this.settings.phone = document.getElementById('phone').value;
        this.settings.email = document.getElementById('email').value;
        this.settings.taxId = document.getElementById('taxId').value;
        this.settings.fiscalYearStart = document.getElementById('fiscalYearStart').value;

        this.saveSettings();
        alert('Company settings saved successfully!');
    }

    saveSystemSettings() {
        this.settings.currency = document.getElementById('currency').value;
        this.settings.dateFormat = document.getElementById('dateFormat').value;
        this.settings.timezone = document.getElementById('timezone').value;
        this.settings.autoBackup = document.getElementById('autoBackup').checked;
        this.settings.sessionTimeout = parseInt(document.getElementById('sessionTimeout').value);

        this.saveSettings();
        alert('System settings saved successfully!');
    }

    saveAppearanceSettings() {
        this.settings.theme = document.getElementById('theme').value;
        this.settings.sidebarCollapsed = document.getElementById('sidebarCollapsed').checked;
        this.settings.compactMode = document.getElementById('compactMode').checked;
        this.settings.animations = document.getElementById('animations').checked;

        this.saveSettings();
        this.applyTheme();
        alert('Appearance settings saved successfully!');
    }

    applyTheme() {
        const body = document.body;
        body.classList.remove('theme-light', 'theme-dark', 'theme-auto');

        if (this.settings.theme === 'dark') {
            body.classList.add('theme-dark');
        } else if (this.settings.theme === 'auto') {
            body.classList.add('theme-auto');
            // In a real app, you'd check system preference here
        } else {
            body.classList.add('theme-light');
        }
    }

    renderUserRows() {
        return (this.settings.users || []).map(user => `
            <tr>
                <td>${user.username}</td>
                <td>${user.fullName}</td>
                <td>${user.role}</td>
                <td><span class="status-${user.status.toLowerCase()}">${user.status}</span></td>
                <td>
                    <button class="btn btn-secondary btn-sm" onclick="settingsModule.editUser(${user.id})">Edit</button>
                    <button class="btn btn-secondary btn-sm" onclick="settingsModule.toggleUserStatus(${user.id})">${user.status === 'Active' ? 'Deactivate' : 'Activate'}</button>
                </td>
            </tr>
        `).join('');
    }

    addUser() {
        const username = prompt('Enter username:');
        if (!username) return;

        const fullName = prompt('Enter full name:');
        if (!fullName) return;

        const role = prompt('Enter role (Administrator/Manager/User):');
        if (!role) return;

        const newUser = {
            id: Date.now(),
            username,
            fullName,
            role,
            status: 'Active'
        };

        if (!this.settings.users) this.settings.users = [];
        this.settings.users.push(newUser);
        this.saveSettings();

        // Re-render
        document.getElementById('content-area').innerHTML = this.render();
        this.init();
    }

    editUser(id) {
        const user = this.settings.users.find(u => u.id === id);
        if (!user) return;

        const newFullName = prompt('Edit full name:', user.fullName);
        if (newFullName) {
            user.fullName = newFullName;
            this.saveSettings();
            // Re-render
            document.getElementById('content-area').innerHTML = this.render();
            this.init();
        }
    }

    toggleUserStatus(id) {
        const user = this.settings.users.find(u => u.id === id);
        if (user) {
            user.status = user.status === 'Active' ? 'Inactive' : 'Active';
            this.saveSettings();
            // Re-render
            document.getElementById('content-area').innerHTML = this.render();
            this.init();
        }
    }
}
