# Scientific Calculator

A beautiful, feature-rich scientific calculator built with React Native and Expo, featuring smooth animations and an intuitive user interface.

## Features

### 🧮 Basic Calculator
- Standard arithmetic operations (+, -, ×, ÷)
- Decimal point support
- Percentage calculations
- Sign toggle (+/-)
- Clear function

### 🔬 Scientific Functions
- Trigonometric functions (sin, cos, tan)
- Logarithmic functions (ln, log)
- Square root (√)
- Square (x²)
- Power operations (^)
- Reciprocal (1/x)
- Factorial (!)
- Mathematical constants (π, e)

### 💾 Memory Operations
- Memory Store (MS)
- Memory Recall (MR)
- Memory Clear (MC)

### 📱 Advanced UI Features
- **Smooth Animations**: Button press animations with haptic feedback
- **Dark/Light Mode**: Automatic theme switching
- **Scientific Mode Toggle**: Switch between basic and scientific layouts
- **Calculation History**: View and manage previous calculations
- **Statistics**: Track calculation usage patterns
- **Responsive Design**: Optimized for different screen sizes

### 🎨 Design Highlights
- Modern, clean interface with rounded corners
- Smooth spring animations using React Native Reanimated
- Haptic feedback for better user experience
- Color-coded buttons (numbers, operators, functions, scientific)
- Shadow effects and depth
- Animated display with value change effects

## Technical Stack

- **React Native** with Expo
- **TypeScript** for type safety
- **React Native Reanimated** for smooth animations
- **Expo Haptics** for tactile feedback
- **React Navigation** for tab navigation

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Run on your preferred platform:
   ```bash
   npm run ios     # iOS Simulator
   npm run android # Android Emulator
   npm run web     # Web Browser
   ```

## Usage

### Basic Mode
- Tap numbers and operators to perform calculations
- Use the equals button (=) to execute calculations
- Toggle between basic and scientific modes using the toggle button

### Scientific Mode
- Access advanced mathematical functions
- All basic calculator functions remain available
- Functions automatically switch to result display

### History Tab
- View your calculation history
- See usage statistics
- Clear or export history (features ready for implementation)

## Architecture

The app follows a clean, modular architecture:

- `hooks/use-calculator.ts` - Calculator logic and state management
- `components/calculator-button.tsx` - Animated button component
- `components/calculator-display.tsx` - Display with history and animations
- `constants/theme.ts` - Color schemes and theming
- `app/(tabs)/` - Screen components with tab navigation

## Customization

The calculator is highly customizable through the theme system. You can easily modify:
- Colors for different button types
- Animation timing and effects
- Button sizes and layouts
- Typography and spacing

## Contributing

Feel free to contribute by:
- Adding new mathematical functions
- Improving animations and UI
- Adding persistent history storage
- Implementing export functionality
- Adding unit tests

## License

This project is open source and available under the MIT License.