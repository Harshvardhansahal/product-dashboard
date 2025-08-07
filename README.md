
# React Product Dashboard

>A modern dashboard app built with React and Vite, featuring interactive charts, filters, KPI cards, and a mock API for demo data.

## Features

- **Bar and Pie Charts**: Visualize product data with interactive charts.
- **Filters**: Filter products by category, price, and more.
- **KPI Cards**: Display key metrics at a glance.
- **Data Table**: View and sort product details.
- **Mock API**: Uses `db.json` for local data simulation.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16+ recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1. **Clone the repository**
   ```powershell
   git clone <your-repo-url>
   cd product-dashboard
   ```

2. **Install dependencies**
   ```powershell
   npm install
   # or
   yarn
   ```

3. **Start the mock API server**
   ```powershell
   npx json-server --watch db.json --port 3001
   ```
   This will serve mock data from `db.json` at `http://localhost:3001`.

4. **Run the development server**
   ```powershell
   npm run dev
   # or
   yarn dev
   ```
   The app will be available at `http://localhost:5173` (default Vite port).

## Project Structure

- `src/` - Main source code
  - `components/` - Dashboard components (charts, table, filters, KPI cards)
  - `assets/` - Static assets
  - `App.jsx` - Main app component
- `db.json` - Mock API data
- `public/` - Static files
- `index.html` - App entry point

## Usage

1. Open the dashboard in your browser.
2. Use filters to refine product data.
3. View KPIs and charts for insights.
4. Data is fetched from the mock API (`db.json`).

## Customization

- Update `db.json` to change product data.
- Modify or add components in `src/components/` for new features.

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Dependencies

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [json-server](https://github.com/typicode/json-server) (for mock API)
- Chart libraries (e.g., [Recharts](https://recharts.org/) or similar)


