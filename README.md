# Microsoft Business Central Clone

A web-based clone of Microsoft Business Central, an Enterprise Resource Planning (ERP) system. This project demonstrates a modular frontend application with features for managing sales, purchasing, customers, vendors, inventory, finance, projects, and reports. It's built using vanilla JavaScript, HTML, and CSS, with a simple Node.js server for serving static files.

## Features

- **Dashboard**: Key Performance Indicators (KPIs), charts, and action tiles for quick insights.
- **Sales Management**: Overview, quotes, orders, and invoices with CRUD operations.
- **Purchasing**: Purchase orders, receipts, and invoice management.
- **Customer & Vendor Management**: Lists, profiles, and CRUD operations for customers and vendors.
- **Inventory & Items**: Item catalog, warehouse overview, and inventory ledger.
- **Finance**: General ledger, journals, and financial reports.
- **Projects**: Job cards and task tracking.
- **Reports**: Combined reports with mock export functionality.
- **Settings**: Company information, user roles, and theme toggle.
- **Responsive Design**: Built with Fluent Design principles for a modern, responsive UI.
- **Data Simulation**: Uses JSON files for mock data (customers, invoices, etc.).

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd microsoft-business-central-clone
   ```

2. Ensure Node.js is installed (version 14 or higher).

3. No additional dependencies are required as the project uses CDN links for libraries.

## Usage

### Running the Application

1. Start the server:
   ```
   node server.js
   ```

2. Open your browser and navigate to `http://localhost:3000`.

3. Alternatively, open `index.html` directly in your browser for a static view (note: some features may require the server for proper routing).

### Navigation

- Use the sidebar to navigate between modules (Dashboard, Sales, Purchasing, etc.).
- Each module loads dynamically with tables, forms, and interactive elements.
- Search functionality is available in the top bar.
- Modals handle CRUD operations for data management.

## Technologies

- **Frontend**: HTML5, CSS3, JavaScript (ES6 Modules)
- **Libraries**: Chart.js (charts), DataTables.js (tables), jQuery (DOM manipulation), Font Awesome (icons)
- **Backend**: Node.js (simple HTTP server for static file serving)
- **Data**: JSON files for mock data storage
- **Styling**: Custom CSS with responsive design

## Project Structure

```
microsoft-business-central-clone/
├── index.html              # Main HTML file
├── server.js               # Node.js server
├── css/
│   └── style.css           # Main stylesheet
├── js/
│   ├── main.js             # App initialization
│   ├── router.js           # Dynamic module loading
│   └── modules/            # Feature modules
│       ├── dashboard.js
│       ├── sales.js
│       ├── customers.js
│       └── ... (other modules)
├── data/                   # Mock JSON data
│   ├── customers.json
│   ├── invoices.json
│   └── ...
├── assets/                 # Images and icons
│   ├── logo.png
│   └── icons/
└── TODO.md                 # Development tasks
```

## Contributing

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature-name`.
3. Make your changes and commit: `git commit -m 'Add feature'`.
4. Push to the branch: `git push origin feature-name`.
5. Open a pull request.

## License

This project is for educational and demonstration purposes. It is not affiliated with Microsoft Corporation.

## Notes

- This is a frontend-focused demo with simulated data. Real-world ERP systems would require a robust backend database and authentication.
- All data is stored in JSON files and resets on server restart.
- For production use, consider implementing proper security, data persistence, and backend APIs.
