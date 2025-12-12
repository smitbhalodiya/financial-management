# 💰 Financial Manager

A modern, responsive financial management web application built with HTML, CSS, JavaScript, and TailwindCSS. Track your income, expenses, and budget categories with a beautiful, intuitive interface.

![Financial Manager](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## Deployed Link
[Financial Manager](https://smitbhalodiya.github.io/financial-management/)

## ✨ Features

- **📊 Transaction Management**
  - Add income and expenses with descriptions, amounts, and categories
  - View all transactions in a clean, organized list
  - Delete transactions with confirmation
  - Filter transactions by type (income/expense) or category

- **🎯 Budget Categories**
  - Pre-defined categories for common expenses
  - Create custom categories with monthly budgets
  - Visual budget tracking with progress bars
  - Budget alerts when spending exceeds limits

- **💵 Financial Summary**
  - Real-time calculation of total income
  - Real-time calculation of total expenses
  - Current balance display with color indicators
  - Category-wise spending breakdown

- **💾 Data Persistence**
  - Automatic saving to browser localStorage
  - Data persists across sessions
  - No backend required

- **📱 Responsive Design**
  - Mobile-first approach
  - Works seamlessly on desktop, tablet, and mobile
  - Modern glassmorphism UI
  - Smooth animations and transitions

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- No installation or build process required!

### Installation

1. Clone the repository:
```bash
git clone https://github.com/smitbhalodiya/financial-management.git
cd financial-management
```

2. Open `index.html` in your web browser:
```bash
# On macOS
open index.html

# On Linux
xdg-open index.html

# On Windows
start index.html
```

That's it! The app is ready to use.

## 📖 Usage

### Adding Transactions

1. Fill in the transaction form at the top:
   - **Description**: What is this transaction for? (e.g., "Salary", "Groceries")
   - **Amount**: How much? (e.g., 1500.00)
   - **Type**: Is it income or an expense?
   - **Category**: Select the appropriate category

2. Click "Add Transaction" to save

### Managing Categories

1. Click the "Manage Categories" button in the header
2. Add new categories with custom budgets
3. View and delete custom categories (default categories cannot be deleted)

### Viewing Budget Overview

- Scroll to the bottom to see budget progress for each category
- Green progress bars indicate healthy spending
- Yellow indicates approaching budget limit (>80%)
- Red indicates over-budget spending

### Filtering Transactions

Use the dropdown filters above the transaction list to:
- View all transactions, only income, or only expenses
- Filter by specific categories

## 🛠️ Technology Stack

- **HTML5** - Semantic structure
- **TailwindCSS v3.x** - Utility-first CSS framework (via CDN)
- **Vanilla JavaScript** - No frameworks, pure JS
- **localStorage API** - Client-side data persistence
- **Google Fonts (Inter)** - Modern typography

## 📁 Project Structure

```
financial-management/
├── index.html          # Main HTML structure
├── styles.css          # Custom CSS and animations
├── app.js             # Application logic
└── README.md          # Documentation
```

## 🎨 Design Features

- **Glassmorphism** - Modern frosted glass effect
- **Gradient Backgrounds** - Beautiful purple-pink gradients
- **Smooth Animations** - Micro-interactions for better UX
- **Custom Scrollbar** - Styled to match the theme
- **Hover Effects** - Interactive elements with visual feedback
- **Responsive Grid** - Adapts to any screen size

## 💡 Default Categories

### Income Categories
- Salary
- Freelance
- Investment

### Expense Categories
- Food & Dining
- Transportation
- Entertainment
- Shopping
- Bills & Utilities
- Healthcare
- Education
- Other

## 🔒 Data Privacy

All data is stored locally in your browser using localStorage. No data is sent to any server. Your financial information stays completely private on your device.

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- TailwindCSS for the amazing utility-first CSS framework
- Google Fonts for the beautiful Inter typeface
- The open-source community for inspiration

## 📧 Contact

Your Name - [@yourtwitter](https://twitter.com/yourtwitter)

Project Link: [https://github.com/smitbhalodiya/financial-management](https://github.com/smitbhalodiya/financial-management)

---

Made with ❤️ and ☕
