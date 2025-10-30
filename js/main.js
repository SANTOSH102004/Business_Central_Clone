// Main Application Entry Point
import Router from './router.js';

// Global variables
let router;
let currentData = {};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

function initApp() {
    // Initialize router
    router = new Router();

    // Make router globally available
    window.router = router;

    // Register routes
    registerRoutes();

    // Set up event listeners
    setupEventListeners();

    // Load default module (Dashboard)
    router.navigate('dashboard');

    // Load initial data
    loadInitialData();
}

// Register all routes
function registerRoutes() {
    router.addRoute('dashboard', 'dashboard');
    router.addRoute('sales', 'sales');
    router.addRoute('sales-quotes', 'sales');
    router.addRoute('sales-orders', 'sales');
    router.addRoute('sales-invoices', 'sales');
    router.addRoute('customers', 'customers');
    router.addRoute('vendors', 'vendors');
    router.addRoute('items', 'items');
    router.addRoute('inventory', 'inventory');
    router.addRoute('purchasing', 'purchasing');
    router.addRoute('purchase-orders', 'purchasing');
    router.addRoute('purchase-invoices', 'purchasing');
    router.addRoute('finance', 'finance');
    router.addRoute('projects', 'projects');
    router.addRoute('reports', 'reports');
    router.addRoute('settings', 'settings');
}

// Set up event listeners
function setupEventListeners() {
    // Sidebar navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', function() {
            const module = this.getAttribute('data-module');
            if (module) {
                router.navigate(module);
            }
        });
    });

    // Sidebar group toggles
    document.querySelectorAll('.nav-group-header').forEach(header => {
        header.addEventListener('click', function() {
            const group = this.parentElement;
            group.classList.toggle('expanded');
        });
    });

    // Menu toggle for mobile
    document.getElementById('menu-toggle').addEventListener('click', function() {
        document.querySelector('.sidebar').classList.toggle('show');
    });

    // Global search
    document.getElementById('global-search').addEventListener('input', function(e) {
        handleGlobalSearch(e.target.value);
    });

    // Modal close
    document.querySelector('.close-modal').addEventListener('click', closeModal);
    document.getElementById('modal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeModal();
        }
    });

    // Profile menu (mock)
    document.querySelector('.profile-menu').addEventListener('click', function() {
        // Mock profile menu toggle
        console.log('Profile menu clicked');
    });

    // Notification button (mock)
    document.querySelector('.notification-btn').addEventListener('click', function() {
        // Mock notifications
        console.log('Notifications clicked');
    });
}

// Load initial dummy data
async function loadInitialData() {
    try {
        // Load data from JSON files
        currentData.customers = await fetchData('data/customers.json');
        currentData.vendors = await fetchData('data/vendors.json');
        currentData.items = await fetchData('data/items.json');
        currentData.invoices = await fetchData('data/invoices.json');
        currentData.purchaseOrders = await fetchData('data/purchase_orders.json');
        currentData.projects = await fetchData('data/projects.json');
        currentData.finance = await fetchData('data/finance.json');
    } catch (error) {
        console.error('Error loading initial data:', error);
    }
}

// Mock API function to fetch data
async function fetchData(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error(`Error fetching ${url}:`, error);
        return []; // Return empty array as fallback
    }
}

// Handle global search
function handleGlobalSearch(query) {
    // Implement global search across modules
    console.log('Global search:', query);
    // This could search across customers, items, etc.
}

// Modal functions
function openModal(title, content) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = content;
    document.getElementById('modal').style.display = 'block';
}

function closeModal() {
    document.getElementById('modal').style.display = 'none';
}

// Utility functions for modules
window.appUtils = {
    openModal,
    closeModal,
    getData: (key) => currentData[key] || [],
    setData: (key, data) => { currentData[key] = data; },
    router
};
