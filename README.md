# In Your Words: Advanced Care Planning App

A gentle, user-friendly web application that helps people create advanced directives and living wills in an emotionally resonant and clinically useful way.

## Features

- **22 guided scenes** across 5 modules
- **Emotionally engaging** questions that capture attention
- **Educational content** with micro-animations and clear explanations
- **Values-based** decision making
- **Legal compliance** for advanced directives
- **Shareable documents** for healthcare providers and loved ones

## Modules

1. **Engage & Reflect** (Scenes 1-4): Helps users reflect on what matters most
2. **Who Will Speak for You?** (Scenes 5-8): Identifies and guides decision makers
3. **Ground in Medical Reality** (Scenes 9-11): Educates about CPR, ventilators, and nutrition
4. **Overall Care Values** (Scenes 12-14): Captures general care preferences
5. **Final Document & Sharing** (Scenes 15-18): Generates and shares the completed directive

## Getting Started

### Prerequisites

- Node.js (for running the development server)
- A modern web browser

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to `http://localhost:3000` (or the port shown in the terminal)

## Project Structure

```
care-planning-app/
├── index.html          # Main HTML file
├── styles/
│   └── main.css        # Main stylesheet
├── js/
│   ├── app.js          # Main application logic
│   ├── sceneManager.js # Scene rendering logic
│   ├── stateManager.js # State management
│   └── scenes.js       # Scene definitions
├── package.json        # Project dependencies
└── README.md          # This file
```

## Technology Stack

- **Vanilla JavaScript** (ES6 modules)
- **CSS3** with custom properties
- **HTML5**

## Future Enhancements

- PDF generation for legal documents
- Backend integration for saving and retrieving plans
- Email sharing functionality
- State-specific legal compliance
- Accessibility improvements (ARIA labels, keyboard navigation)
- Print-friendly styles
- Multi-language support

## License

MIT
