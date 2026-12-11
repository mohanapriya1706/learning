// Calculator plan (HTML, CSS, JavaScript)

// Layout (HTML): One display element and a grid of buttons: digits 0-9, ., operators + − × ÷, =, C.
// Styling (CSS): Use CSS Grid for the buttons. Style the display, hover and active states.
// State variables (JS): currentInput, previousInput, operator.
// Event handling: Attach click listeners to the buttons, using data- attributes to tell number, operator, equals and clear apart.
// Core functions:
// appendNumber() builds the current number and blocks multiple decimals.
// chooseOperator() stores the current value and operator, and chains calculations.
// calculate() uses a switch on the operator.
// clear() resets state.
// updateDisplay() refreshes the screen.
// Edge cases: Division by zero, leading zeros, pressing an operator twice, = with no operator.
// Extras: Backspace, keyboard support, percent, and a history list.


