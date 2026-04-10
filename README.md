# Scientific Calculator App

A responsive and interactive scientific calculator web application built with vanilla HTML, CSS, and JavaScript. Supports both basic arithmetic operations and advanced scientific functions with a clean, modern UI.

## Features

### Basic Mode
- Standard arithmetic operations: addition (+), subtraction (-), multiplication (×), division (÷)
- Percentage calculations (%)
- Clear (C) and backspace (⌫) functions
- Decimal point support

### Scientific Mode
- Trigonometric functions: sin, cos, tan
- Logarithmic functions: log (base 10)
- Roots: square root (√), nth root
- Exponential functions: powers (x^y), exponential (e^x)
- Factorial calculations (x!)
- Mathematical constants: π (pi), e (Euler's number)
- Parentheses for complex expressions

### User Interface
- Smooth mode switching between Basic and Scientific
- Responsive design that adapts to different screen sizes
- Gradient background with modern styling
- Hover effects and animations
- Fixed layout to prevent shifts when switching modes

### Input Methods
- Click buttons for intuitive interaction
- Keyboard support for numbers, operators, and special keys
- Cursor positioning for editing expressions
- Enter key to calculate results
- 'C' key for quick clear

## Screenshots

### Basic Mode
![Basic Mode](screenshots/Basic%20Mode.png)

### Scientific Mode
![Scientific Mode](screenshots/Sci%20Mode.png)

## Tech Stack

- **HTML5**: Semantic markup and structure
- **CSS3**: Responsive design, animations, and modern styling
- **JavaScript**: DOM manipulation, event handling, and mathematical computations

## Usage

1. Clone the repository:
   ```bash
   git clone https://github.com/yasser-codes/scientific-calculator-app.git
   ```

2. Navigate to the project directory:
   ```bash
   cd scientific-calculator-app
   ```

3. Open `index.html` in your web browser:
   - Double-click the file, or
   - Use a local server (e.g., `python -m http.server` or Live Server extension in VS Code)

4. Start calculating! Switch between Basic and Scientific modes using the dropdown.

## Keyboard Shortcuts

- **Numbers (0-9)**: Direct input
- **Operators (+, -, *, /)**: Arithmetic operations
- **Enter**: Calculate result
- **Backspace**: Delete last character
- **C**: Clear display
- **%**: Percentage
- **.**: Decimal point

## Project Structure

```
scientific-calculator-app/
├── index.html          # Main HTML file
├── style.css           # CSS styles and responsive design
├── script.js           # JavaScript logic and functions
├── README.md           # Project documentation
├── favicon.png         # App icon
└── screenshots/        # Screenshots for documentation
    ├── Basic Mode.png
    └── Sci Mode.png
```

## Learnings & Implementation Details

This project demonstrates:
- **DOM Manipulation**: Dynamic UI updates and event handling
- **Mathematical Functions**: Implementation of scientific calculations using JavaScript Math object and custom functions
- **Responsive Design**: CSS Grid and Flexbox for adaptive layouts
- **User Experience**: Smooth transitions, keyboard accessibility, and intuitive interface
- **Code Organization**: Separation of concerns between HTML, CSS, and JavaScript
- **Error Handling**: Safe expression evaluation with try-catch blocks

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.


---

Built with ❤️ using vanilla web technologies.  

