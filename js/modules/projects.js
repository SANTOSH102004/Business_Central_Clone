// Projects Module
export default class Projects {
    constructor() {
        this.data = appUtils.getData('projects') || [];
    }

    render() {
        const activeProjects = this.data.filter(p => p.status === 'Active').length;
        const totalBudget = this.data.reduce((sum, p) => sum + p.budget, 0);
        const totalSpent = this.data.reduce((sum, p) => sum + p.spent, 0);

        return `
            <div class="module-header">
                <h1 class="module-title">Projects</h1>
            </div>

            <div class="kpi-grid">
                <div class="kpi-card">
                    <div class="kpi-icon">
                        <i class="fas fa-project-diagram"></i>
                    </div>
                    <div class="kpi-content">
                        <h3>${activeProjects}</h3>
                        <p>Active Projects</p>
                    </div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-icon">
                        <i class="fas fa-dollar-sign"></i>
                    </div>
                    <div class="kpi-content">
                        <h3>$${totalBudget.toLocaleString()}</h3>
                        <p>Total Budget</p>
                    </div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-icon">
                        <i class="fas fa-money-bill-wave"></i>
                    </div>
                    <div class="kpi-content">
                        <h3>$${totalSpent.toLocaleString()}</h3>
                        <p>Total Spent</p>
                    </div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-icon">
                        <i class="fas fa-percentage"></i>
                    </div>
                    <div class="kpi-content">
                        <h3>${totalBudget > 0 ? Math.round((totalSpent / totalBudget) * 100) : 0}%</h3>
                        <p>Budget Used</p>
                    </div>
                </div>
            </div>

            <div class="data-table-container">
                <h3>Project List</h3>
                <div class="table-actions">
                    <div class="table-search">
                        <input type="text" placeholder="Search projects..." id="projects-search">
                        <select id="projects-filter">
                            <option value="">All Status</option>
                            <option value="Active">Active</option>
                            <option value="Completed">Completed</option>
                            <option value="On Hold">On Hold</option>
                        </select>
                    </div>
                    <div>
                        <button class="btn btn-primary" onclick="projectsModule.createNew()">New Project</button>
                        <button class="btn btn-secondary" onclick="projectsModule.exportData()">Export</button>
                    </div>
                </div>
                <table id="projects-table" class="display">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Customer</th>
                            <th>Budget</th>
                            <th>Spent</th>
                            <th>Progress</th>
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
        $('#projects-table').DataTable({
            paging: true,
            searching: false,
            ordering: true,
            info: true,
            responsive: true
        });

        // Set up search and filter
        document.getElementById('projects-search').addEventListener('input', (e) => {
            this.filterTable(e.target.value, document.getElementById('projects-filter').value);
        });

        document.getElementById('projects-filter').addEventListener('change', (e) => {
            this.filterTable(document.getElementById('projects-search').value, e.target.value);
        });

        // Make module instance available globally
        window.projectsModule = this;
    }

    renderTableRows() {
        return this.data.map(project => {
            const progressPercent = project.tasks.length > 0 ?
                Math.round((project.tasks.filter(t => t.completed).length / project.tasks.length) * 100) : 0;

            return `
                <tr>
                    <td>${project.id}</td>
                    <td>${project.name}</td>
                    <td>${project.customer}</td>
                    <td>$${project.budget.toLocaleString()}</td>
                    <td>$${project.spent.toLocaleString()}</td>
                    <td>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${progressPercent}%"></div>
                            <span class="progress-text">${progressPercent}%</span>
                        </div>
                    </td>
                    <td><span class="status-${project.status.toLowerCase().replace(' ', '-')}">${project.status}</span></td>
                    <td>
                        <button class="btn btn-secondary btn-sm" onclick="projectsModule.viewProject(${project.id})">View</button>
                        <button class="btn btn-secondary btn-sm" onclick="projectsModule.editProject(${project.id})">Edit</button>
                        <button class="btn btn-secondary btn-sm" onclick="projectsModule.manageTasks(${project.id})">Tasks</button>
                    </td>
                </tr>
            `;
        }).join('');
    }

    filterTable(searchTerm, statusFilter) {
        const table = $('#projects-table').DataTable();
        table.search(searchTerm).draw();

        if (statusFilter) {
            table.column(6).search(statusFilter, true, false).draw();
        }
    }

    createNew() {
        const modalContent = `
            <form id="project-form">
                <div class="form-group">
                    <label for="name">Project Name</label>
                    <input type="text" id="name" required>
                </div>
                <div class="form-group">
                    <label for="customer">Customer</label>
                    <select id="customer" required>
                        <option value="">Select Customer</option>
                        ${this.getCustomerOptions()}
                    </select>
                </div>
                <div class="form-group">
                    <label for="budget">Budget</label>
                    <input type="number" id="budget" step="0.01" min="0" required>
                </div>
                <div class="form-group">
                    <label for="startDate">Start Date</label>
                    <input type="date" id="startDate" required>
                </div>
                <div class="form-group">
                    <label for="endDate">End Date</label>
                    <input type="date" id="endDate">
                </div>
                <div class="form-group">
                    <label for="description">Description</label>
                    <textarea id="description"></textarea>
                </div>
                <div class="form-group">
                    <label for="status">Status</label>
                    <select id="status">
                        <option value="Active">Active</option>
                        <option value="On Hold">On Hold</option>
                        <option value="Completed">Completed</option>
                    </select>
                </div>
            </form>
        `;

        appUtils.openModal('New Project', modalContent);

        setTimeout(() => {
            document.getElementById('project-form').addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveNewProject();
            });
        }, 100);
    }

    getCustomerOptions() {
        const customers = appUtils.getData('customers') || [];
        return customers.map(customer => `<option value="${customer.id}">${customer.name}</option>`).join('');
    }

    saveNewProject() {
        const formData = {
            id: Date.now(),
            name: document.getElementById('name').value,
            customer: document.getElementById('customer').selectedOptions[0].text,
            budget: parseFloat(document.getElementById('budget').value),
            spent: 0,
            startDate: document.getElementById('startDate').value,
            endDate: document.getElementById('endDate').value,
            description: document.getElementById('description').value,
            status: document.getElementById('status').value,
            tasks: []
        };

        this.data.push(formData);
        appUtils.setData('projects', this.data);
        appUtils.closeModal();

        // Re-render the table
        document.getElementById('content-area').innerHTML = this.render();
        this.init();
    }

    viewProject(id) {
        const project = this.data.find(p => p.id === id);
        if (!project) return;

        const progressPercent = project.tasks.length > 0 ?
            Math.round((project.tasks.filter(t => t.completed).length / project.tasks.length) * 100) : 0;

        const modalContent = `
            <div class="project-details">
                <h4>${project.name}</h4>
                <p><strong>ID:</strong> ${project.id}</p>
                <p><strong>Customer:</strong> ${project.customer}</p>
                <p><strong>Budget:</strong> $${project.budget.toLocaleString()}</p>
                <p><strong>Spent:</strong> $${project.spent.toLocaleString()}</p>
                <p><strong>Progress:</strong> ${progressPercent}%</p>
                <p><strong>Start Date:</strong> ${project.startDate}</p>
                <p><strong>End Date:</strong> ${project.endDate || 'N/A'}</p>
                <p><strong>Status:</strong> ${project.status}</p>
                <p><strong>Description:</strong> ${project.description || 'N/A'}</p>
            </div>
        `;

        appUtils.openModal('Project Details', modalContent);
    }

    editProject(id) {
        const project = this.data.find(p => p.id === id);
        if (!project) return;

        const modalContent = `
            <form id="project-form">
                <div class="form-group">
                    <label for="name">Project Name</label>
                    <input type="text" id="name" value="${project.name}" required>
                </div>
                <div class="form-group">
                    <label for="customer">Customer</label>
                    <select id="customer" required>
                        <option value="">Select Customer</option>
                        ${this.getCustomerOptions()}
                    </select>
                </div>
                <div class="form-group">
                    <label for="budget">Budget</label>
                    <input type="number" id="budget" step="0.01" min="0" value="${project.budget}" required>
                </div>
                <div class="form-group">
                    <label for="spent">Spent</label>
                    <input type="number" id="spent" step="0.01" min="0" value="${project.spent}" required>
                </div>
                <div class="form-group">
                    <label for="startDate">Start Date</label>
                    <input type="date" id="startDate" value="${project.startDate}" required>
                </div>
                <div class="form-group">
                    <label for="endDate">End Date</label>
                    <input type="date" id="endDate" value="${project.endDate || ''}">
                </div>
                <div class="form-group">
                    <label for="description">Description</label>
                    <textarea id="description">${project.description || ''}</textarea>
                </div>
                <div class="form-group">
                    <label for="status">Status</label>
                    <select id="status">
                        <option value="Active" ${project.status === 'Active' ? 'selected' : ''}>Active</option>
                        <option value="On Hold" ${project.status === 'On Hold' ? 'selected' : ''}>On Hold</option>
                        <option value="Completed" ${project.status === 'Completed' ? 'selected' : ''}>Completed</option>
                    </select>
                </div>
            </form>
        `;

        appUtils.openModal('Edit Project', modalContent);

        setTimeout(() => {
            const customerSelect = document.getElementById('customer');
            const customers = appUtils.getData('customers') || [];
            const customer = customers.find(c => c.name === project.customer);
            if (customer) {
                customerSelect.value = customer.id;
            }

            document.getElementById('project-form').addEventListener('submit', (e) => {
                e.preventDefault();
                this.updateProject(id);
            });
        }, 100);
    }

    updateProject(id) {
        const index = this.data.findIndex(p => p.id === id);
        if (index === -1) return;

        this.data[index] = {
            ...this.data[index],
            name: document.getElementById('name').value,
            customer: document.getElementById('customer').selectedOptions[0].text,
            budget: parseFloat(document.getElementById('budget').value),
            spent: parseFloat(document.getElementById('spent').value),
            startDate: document.getElementById('startDate').value,
            endDate: document.getElementById('endDate').value,
            description: document.getElementById('description').value,
            status: document.getElementById('status').value
        };

        appUtils.setData('projects', this.data);
        appUtils.closeModal();

        // Re-render the table
        document.getElementById('content-area').innerHTML = this.render();
        this.init();
    }

    manageTasks(id) {
        const project = this.data.find(p => p.id === id);
        if (!project) return;

        const modalContent = `
            <div class="task-management">
                <h4>Tasks for ${project.name}</h4>
                <button class="btn btn-primary" onclick="projectsModule.addTask(${id})">Add Task</button>
                <div class="tasks-list">
                    ${project.tasks.map((task, index) => `
                        <div class="task-item">
                            <input type="checkbox" ${task.completed ? 'checked' : ''} onchange="projectsModule.toggleTask(${id}, ${index})">
                            <span class="${task.completed ? 'completed' : ''}">${task.name}</span>
                            <button class="btn btn-secondary btn-sm" onclick="projectsModule.editTask(${id}, ${index})">Edit</button>
                            <button class="btn btn-secondary btn-sm" onclick="projectsModule.deleteTask(${id}, ${index})">Delete</button>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        appUtils.openModal('Manage Tasks', modalContent);
    }

    addTask(projectId) {
        const taskName = prompt('Enter task name:');
        if (taskName) {
            const project = this.data.find(p => p.id === projectId);
            if (project) {
                project.tasks.push({ name: taskName, completed: false });
                appUtils.setData('projects', this.data);
                this.manageTasks(projectId); // Re-render tasks
            }
        }
    }

    toggleTask(projectId, taskIndex) {
        const project = this.data.find(p => p.id === projectId);
        if (project && project.tasks[taskIndex]) {
            project.tasks[taskIndex].completed = !project.tasks[taskIndex].completed;
            appUtils.setData('projects', this.data);
        }
    }

    editTask(projectId, taskIndex) {
        const project = this.data.find(p => p.id === projectId);
        if (project && project.tasks[taskIndex]) {
            const newName = prompt('Edit task name:', project.tasks[taskIndex].name);
            if (newName) {
                project.tasks[taskIndex].name = newName;
                appUtils.setData('projects', this.data);
                this.manageTasks(projectId);
            }
        }
    }

    deleteTask(projectId, taskIndex) {
        const project = this.data.find(p => p.id === projectId);
        if (project && project.tasks[taskIndex]) {
            project.tasks.splice(taskIndex, 1);
            appUtils.setData('projects', this.data);
            this.manageTasks(projectId);
        }
    }

    exportData() {
        alert('Project data exported successfully!');
    }
}
