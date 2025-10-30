// Simple Router for Dynamic Module Loading
class Router {
    constructor() {
        this.routes = {};
        this.currentModule = null;
    }

    // Register a route with its module
    addRoute(route, module) {
        this.routes[route] = module;
    }

    // Navigate to a route
    navigate(route) {
        if (this.routes[route]) {
            this.loadModule(route);
        } else {
            console.error(`Route ${route} not found`);
        }
    }

    // Load and render a module
    async loadModule(route) {
        const contentArea = document.getElementById('content-area');
        const currentModuleSpan = document.getElementById('current-module');

        // Show loading animation
        contentArea.innerHTML = '<div class="loading"><div class="spinner"></div></div>';

        try {
            // Dynamically import the module
            const module = await import(`./modules/${this.routes[route]}.js`);
            const moduleInstance = new module.default();

            // Render the module
            contentArea.innerHTML = moduleInstance.render();

            // Initialize the module
            if (moduleInstance.init) {
                moduleInstance.init();
            }

            // Update breadcrumb
            currentModuleSpan.textContent = route.charAt(0).toUpperCase() + route.slice(1);

            this.currentModule = route;
        } catch (error) {
            console.error(`Error loading module ${route}:`, error);
            contentArea.innerHTML = '<div class="error">Error loading module</div>';
        }
    }

    // Get current module
    getCurrentModule() {
        return this.currentModule;
    }
}

// Export the Router class
export default Router;
