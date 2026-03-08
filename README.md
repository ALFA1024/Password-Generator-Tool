# Password Generator Tool

A modern, feature-rich password generator web application built with HTML, CSS, and JavaScript.

## Features

### Core Functionality
- **Random Password Generation**: Generate secure passwords instantly
- **Customizable Length**: Set password length from 4 to 128 characters
- **Character Type Options**: 
  - Uppercase letters (A-Z)
  - Lowercase letters (a-z)
  - Numbers (0-9)
  - Special symbols (!@#$%^&*...)

### Advanced Features
- **Real-time Strength Meter**: Visual strength indicator with percentage score
- **Custom Pattern Support**: Define your own set of characters to use
- **One-Click Copy**: Copy generated password to clipboard with visual feedback
- **Password History**: Keep track of last 10 generated passwords (saved locally)
- **Quick Refresh**: Generate new password with same settings using the refresh button
- **Keyboard Shortcut**: Press Ctrl+Enter (or Cmd+Enter on Mac) to generate

### User Interface
- Modern, responsive design that works on desktop and mobile
- Clean, intuitive layout
- Gradient background and smooth animations
- Color-coded strength meter (Red → Orange → Green)
- Real-time length display

## How to Use

1. **Open** `index.html` in your web browser
2. **Select Character Types**: Check which character types to include
   - Or create a custom pattern by entering characters directly
3. **Set Length**: Adjust the slider to your desired password length
4. **Generate**: Click "Generate Password" button
5. **Copy**: Click "Copy" button to copy the password to your clipboard
6. **View History**: See your recently generated passwords at the bottom

## Strength Meter Scoring

The strength meter evaluates passwords based on:
- **Length**: +20 points for 8+ chars, +10 for 12+, +10 for 16+
- **Lowercase**: +15 points for containing a-z
- **Uppercase**: +15 points for containing A-Z
- **Numbers**: +15 points for containing 0-9
- **Symbols**: +15 points for containing special characters

Score Range:
- 0-20%: Very Weak (🔴)
- 20-40%: Weak (🔴)
- 40-60%: Moderate (🟠)
- 60-80%: Strong (🟢)
- 80-100%: Very Strong (🟢)

## Technical Details

### Files
- `index.html`: Structure and layout
- `styles.css`: Styling and responsive design
- `script.js`: Password generation logic and UI interactions

### Browser Compatibility
Works on all modern browsers that support:
- ES6 JavaScript
- LocalStorage API
- Clipboard API

### Data Privacy
- All passwords are generated locally in your browser
- Password history is stored in your browser's LocalStorage
- No data is sent to any server

## Keyboard Shortcuts
- **Ctrl+Enter** (Windows/Linux) or **Cmd+Enter** (Mac): Generate password

## Future Enhancements
Possible additions:
- Export password list as file
- Password strength requirements (minimum length, character types)
- Dark mode theme
- Pronounceable password option
- Multiple language support
