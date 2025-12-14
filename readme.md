# 💰 EXPENSES_APP

A modern, intuitive expense tracking mobile application built with React Native and Expo. Track your daily expenses, categorize transactions, and gain insights into your spending habits - all in one beautiful app.

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)

---

## 📱 Features

- ✨ **Track Expenses** - Easily add, edit, and delete expense entries
- 📊 **Category Management** - Organize expenses by custom categories
- 📈 **Visual Analytics** - View spending patterns with charts and graphs
- 💳 **Transaction History** - Complete record of all your transactions
- 🎨 **Modern UI** - Clean, intuitive interface with smooth animations
- 🔒 **Secure Storage** - Your financial data stays private on your device
- 🌙 **Dark Mode Ready** - Easy on the eyes in any lighting condition
- 📱 **Cross-Platform** - Works on both iOS and Android

---

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** or **yarn** - Comes with Node.js
- **Git** - [Download here](https://git-scm.com/)
- **Expo CLI** (optional) - `npm install -g expo-cli`

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Ranjithkumar-67/EXPENSES_APP.git
   cd EXPENSES_APP
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   expo start
   ```

4. **Run on your device**
   - Install **Expo Go** app from [Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent) or [App Store](https://apps.apple.com/app/expo-go/id982107779)
   - Scan the QR code displayed in your terminal with Expo Go
   - The app will load on your device!

---

## 📦 Building for Production

### Build APK (Android)

1. **Install EAS CLI**
   ```bash
   npm install -g eas-cli
   ```

2. **Login to Expo**
   ```bash
   eas login
   ```

3. **Build APK**
   ```bash
   eas build --platform android --profile preview
   ```

4. **Download your APK**
   - Wait for the build to complete (10-20 minutes)
   - Download the APK from the provided link
   - Install on your Android device

### Build for iOS

```bash
eas build --platform ios --profile preview
```

---

## 📂 Project Structure

```
EXPENSES_APP/
├── app/                    # Main application screens (file-based routing)
│   ├── (tabs)/            # Tab navigation screens
│   ├── _layout.tsx        # Root layout
│   └── index.tsx          # Entry point
├── components/            # Reusable UI components
│   ├── ExpenseItem.tsx    # Individual expense card
│   ├── CategoryPicker.tsx # Category selection
│   └── ...
├── contexts/              # React Context providers
│   ├── ExpenseContext.tsx # Global expense state
│   └── ...
├── constants/             # App constants and configurations
│   ├── Colors.ts          # Color palette
│   └── ...
├── assets/               # Images, fonts, and static files
│   └── images/
├── app.json              # Expo configuration
├── eas.json              # EAS Build configuration
├── tsconfig.json         # TypeScript configuration
└── package.json          # Project dependencies
```

---

## 🛠️ Tech Stack

- **Framework:** React Native with Expo
- **Language:** TypeScript
- **Navigation:** Expo Router (file-based routing)
- **State Management:** React Context API
- **Styling:** React Native StyleSheet
- **Build System:** EAS Build
- **Version Control:** Git

---

## 🎯 Usage

### Adding an Expense

1. Tap the **"+"** button on the home screen
2. Enter expense details:
   - Amount
   - Category
   - Description
   - Date
3. Tap **"Save"** to add the expense

### Viewing Analytics

1. Navigate to the **"Analytics"** tab
2. View spending by:
   - Category breakdown
   - Daily/Weekly/Monthly trends
   - Total expenses

### Managing Categories

1. Go to **"Settings"**
2. Select **"Manage Categories"**
3. Add, edit, or delete expense categories

---

## 🧪 Development

### Running Tests

```bash
npm test
```

### Type Checking

```bash
npx tsc --noEmit
```

### Linting

```bash
npx eslint .
```

### Code Formatting

```bash
npx prettier --write .
```

---

## 🐛 Troubleshooting

### Common Issues

**Issue:** `npm install` fails
```bash
# Solution: Clear cache and reinstall
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

**Issue:** App won't start
```bash
# Solution: Reset Metro bundler cache
npx expo start -c
```

**Issue:** Build fails on EAS
```bash
# Solution: Check eas.json configuration
eas build:configure
```

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Contribution Guidelines

- Follow the existing code style
- Write meaningful commit messages
- Add comments for complex logic
- Test your changes thoroughly
- Update documentation if needed

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👤 Author

**Ranjithkumar**

- GitHub: [@Ranjithkumar-67](https://github.com/Ranjithkumar-67)
- Repository: [EXPENSES_APP](https://github.com/Ranjithkumar-67/EXPENSES_APP)

---

## 🙏 Acknowledgments

- Built with [React Native](https://reactnative.dev/)
- Powered by [Expo](https://expo.dev/)
- Icons from [Expo Vector Icons](https://icons.expo.fyi/)

---

## 📞 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/Ranjithkumar-67/EXPENSES_APP/issues) page
2. Create a new issue with detailed description
3. Star ⭐ the repository if you find it helpful!

---

## 🗺️ Roadmap

- [ ] Cloud backup and sync
- [ ] Multi-currency support
- [ ] Budget planning features
- [ ] Export to CSV/PDF
- [ ] Recurring expense tracking
- [ ] Receipt photo attachment
- [ ] Spending notifications
- [ ] Dark mode implementation

---

## 📊 Project Stats

![GitHub last commit](https://img.shields.io/github/last-commit/Ranjithkumar-67/EXPENSES_APP?style=flat-square)
![GitHub issues](https://img.shields.io/github/issues/Ranjithkumar-67/EXPENSES_APP?style=flat-square)
![GitHub stars](https://img.shields.io/github/stars/Ranjithkumar-67/EXPENSES_APP?style=flat-square)

---

## 💡 Tips

- **Backup Regularly:** Export your data periodically
- **Categorize Wisely:** Use clear category names for better insights
- **Daily Tracking:** Add expenses as they happen for accuracy
- **Review Monthly:** Check your spending patterns regularly

---

<div align="center">

### ⭐ Star this repository if you find it helpful!

**Made with ❤️ using React Native and Expo**

[Report Bug](https://github.com/Ranjithkumar-67/EXPENSES_APP/issues) · [Request Feature](https://github.com/Ranjithkumar-67/EXPENSES_APP/issues)

</div>
