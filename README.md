# Expense Tracker - Personal Finance Management App

A modern, professional expense tracking application built with Next.js 14, TypeScript, and Tailwind CSS. This app helps you manage your personal finances with an intuitive interface and comprehensive analytics.

## 🚀 Features

### Core Functionality
- **Add & Edit Expenses**: Easy-to-use form with validation for recording expenses
- **Expense Categories**: Pre-defined categories (Food, Transportation, Entertainment, Shopping, Bills, Other)
- **Data Persistence**: All data stored locally using localStorage
- **Search & Filter**: Powerful filtering by category, date range, and search terms
- **Export Data**: Export expenses to CSV format for external analysis

### Dashboard & Analytics
- **Summary Cards**: Total spent, monthly spending, weekly trends, and average expenses
- **Visual Charts**: Interactive bar charts, pie charts, and trend lines using Recharts
- **Category Breakdown**: Visual breakdown of spending by category with progress bars
- **Recent Expenses**: Quick view of your most recent transactions

### User Experience
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI**: Clean, professional interface with intuitive navigation
- **Loading States**: Smooth loading indicators and error handling
- **Form Validation**: Real-time validation with helpful error messages
- **Demo Data**: Sample data generator to test features quickly

## 🛠️ Technology Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript for type safety
- **Styling**: Tailwind CSS for modern, responsive design
- **Charts**: Recharts for data visualization
- **Forms**: React Hook Form with Zod validation
- **Date Picker**: React DatePicker for date selection
- **Icons**: Lucide React for consistent iconography
- **State Management**: React Context API with custom hooks

## 📦 Installation & Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 How to Use

### Getting Started
1. **Load Demo Data** (optional): Click "Load Demo Data" in the sidebar to populate the app with sample expenses
2. **Add Your First Expense**: Click "Add Expense" in the navigation or use the "Add Expense" page
3. **Explore the Dashboard**: View your spending analytics and trends on the Dashboard page

### Adding Expenses
1. Navigate to the "Add Expense" page
2. Fill out the expense form:
   - **Amount**: Enter the expense amount in USD
   - **Category**: Select from pre-defined categories
   - **Description**: Brief description of the expense
   - **Date**: Select the expense date (defaults to today)
3. Click "Add Expense" to save

### Managing Expenses
- **View All Expenses**: Go to the "Expenses" page to see all your recorded expenses
- **Search & Filter**: Use the search bar and filters to find specific expenses
- **Edit Expenses**: Click the edit icon (pencil) next to any expense
- **Delete Expenses**: Click the delete icon (trash) and confirm deletion
- **Export Data**: Click "Export CSV" to download your expenses

### Dashboard Features
- **Summary Cards**: Get insights into your spending patterns
- **Category Breakdown**: See which categories you spend the most on
- **Recent Expenses**: Quick view of your latest transactions
- **Interactive Charts**: Switch between bar, pie, and trend charts

## 📱 Mobile Experience

The app is fully responsive and optimized for mobile devices:
- **Mobile Navigation**: Collapsible sidebar with hamburger menu
- **Touch-Friendly**: Large buttons and touch targets
- **Responsive Charts**: Charts adapt to smaller screens
- **Mobile Forms**: Optimized form inputs for mobile keyboards

## 💾 Data Management

### Local Storage
- All data is stored locally in your browser using localStorage
- Data persists between browser sessions
- No external servers or databases required
- Your financial data stays private on your device

### Data Export
- Export all expenses to CSV format
- Includes all expense fields: date, amount, category, description
- Compatible with Excel, Google Sheets, and other spreadsheet applications

### Demo Data
- Use "Load Demo Data" to add realistic sample expenses
- Includes 50 sample expenses across all categories
- Covers the last 3 months with varied amounts and descriptions
- Perfect for testing all features and seeing how the app works

## 🔧 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

## 🎨 Key Features Demonstration

### Dashboard Analytics
- View comprehensive spending summaries
- Interactive charts with multiple visualization options
- Category-based spending breakdown
- Monthly and weekly spending trends

### Expense Management
- Intuitive form with real-time validation
- Comprehensive filtering and search capabilities
- Easy edit and delete functionality
- Bulk export to CSV format

### User Experience
- Fully responsive design for all devices
- Clean, modern interface with professional styling
- Loading states and error handling throughout
- Accessible navigation and interactions

## 🔒 Privacy & Security

- **Local Storage Only**: All data stays on your device
- **No External APIs**: No data sent to external servers
- **No User Tracking**: No analytics or tracking implemented
- **Secure by Design**: No authentication needed as data is local

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**
