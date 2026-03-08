// Character sets
const characterSets = {
    uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lowercase: 'abcdefghijklmnopqrstuvwxyz',
    numbers: '0123456789',
    symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?'
};

// DOM elements
const passwordInput = document.getElementById('passwordInput');
const copyBtn = document.getElementById('copyBtn');
const generateBtn = document.getElementById('generateBtn');
const refreshBtn = document.getElementById('refreshBtn');
const passwordLength = document.getElementById('passwordLength');
const lengthValue = document.getElementById('lengthValue');
const strengthFill = document.getElementById('strengthFill');
const strengthText = document.getElementById('strengthText');
const customPattern = document.getElementById('customPattern');
const historyList = document.getElementById('historyList');
const checkboxes = {
    uppercase: document.getElementById('uppercase'),
    lowercase: document.getElementById('lowercase'),
    numbers: document.getElementById('numbers'),
    symbols: document.getElementById('symbols')
};

// State
let passwordHistory = JSON.parse(localStorage.getItem('passwordHistory')) || [];

// Event listeners
generateBtn.addEventListener('click', generatePassword);
refreshBtn.addEventListener('click', generatePassword);
copyBtn.addEventListener('click', copyToClipboard);
passwordLength.addEventListener('input', updateLengthDisplay);

// Generate password on initial load
document.addEventListener('DOMContentLoaded', () => {
    loadHistory();
    generatePassword();
});

// Update length display
function updateLengthDisplay() {
    lengthValue.textContent = passwordLength.value;
}

// Build character set from options
function getCharacterSet() {
    const pattern = customPattern.value.trim();
    
    if (pattern) {
        return pattern;
    }

    let charset = '';
    if (checkboxes.uppercase.checked) charset += characterSets.uppercase;
    if (checkboxes.lowercase.checked) charset += characterSets.lowercase;
    if (checkboxes.numbers.checked) charset += characterSets.numbers;
    if (checkboxes.symbols.checked) charset += characterSets.symbols;

    return charset || characterSets.lowercase; // Default fallback
}

// Generate password
function generatePassword() {
    const charset = getCharacterSet();
    const length = parseInt(passwordLength.value);

    if (charset.length === 0) {
        alert('Please select at least one character type or enter a custom pattern!');
        return;
    }

    if (length < 4) {
        alert('Password length must be at least 4 characters');
        return;
    }

    let password = '';
    for (let i = 0; i < length; i++) {
        password += charset.charAt(Math.floor(Math.random() * charset.length));
    }

    passwordInput.value = password;
    updateStrength(password);
    addToHistory(password);
}

// Calculate password strength
function calculateStrength(password) {
    let strength = 0;
    const length = password.length;

    // Length check
    if (length >= 8) strength += 20;
    if (length >= 12) strength += 10;
    if (length >= 16) strength += 10;

    // Character type checks
    if (/[a-z]/.test(password)) strength += 15;
    if (/[A-Z]/.test(password)) strength += 15;
    if (/[0-9]/.test(password)) strength += 15;
    if (/[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/.test(password)) strength += 15;

    return Math.min(strength, 100);
}

// Update strength meter
function updateStrength(password) {
    const strength = calculateStrength(password);
    const percentage = strength;

    strengthFill.style.width = percentage + '%';

    let strengthLevel = 'Very Weak';
    let color = '#f44336'; // Red

    if (strength >= 80) {
        strengthLevel = 'Very Strong';
        color = '#4caf50'; // Green
        strengthFill.style.backgroundPosition = '-100% center';
    } else if (strength >= 60) {
        strengthLevel = 'Strong';
        color = '#8bc34a'; // Light Green
        strengthFill.style.backgroundPosition = '-50% center';
    } else if (strength >= 40) {
        strengthLevel = 'Moderate';
        color = '#ff9800'; // Orange
        strengthFill.style.backgroundPosition = '-25% center';
    } else if (strength >= 20) {
        strengthLevel = 'Weak';
        color = '#ff5722'; // Deep Orange
        strengthFill.style.backgroundPosition = '-10% center';
    }

    strengthText.textContent = `Password strength: ${strengthLevel} (${strength}%)`;
    strengthText.style.color = color;
}

// Copy to clipboard
function copyToClipboard() {
    const password = passwordInput.value;

    if (!password) {
        alert('Please generate a password first!');
        return;
    }

    navigator.clipboard.writeText(password).then(() => {
        // Show feedback
        const originalText = copyBtn.innerHTML;
        copyBtn.textContent = '✓ Copied!';
        copyBtn.classList.add('copied');

        setTimeout(() => {
            copyBtn.innerHTML = originalText;
            copyBtn.classList.remove('copied');
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy:', err);
        alert('Failed to copy password');
    });
}

// Add to history
function addToHistory(password) {
    const timestamp = new Date().toLocaleTimeString();
    const entry = { password, timestamp };

    passwordHistory.unshift(entry);
    if (passwordHistory.length > 10) {
        passwordHistory.pop();
    }

    localStorage.setItem('passwordHistory', JSON.stringify(passwordHistory));
    loadHistory();
}

// Load and display history
function loadHistory() {
    historyList.innerHTML = '';

    if (passwordHistory.length === 0) {
        historyList.innerHTML = '<p class="empty-msg">No generated passwords yet</p>';
        return;
    }

    passwordHistory.forEach((entry, index) => {
        const item = document.createElement('div');
        item.className = 'history-item';
        item.innerHTML = `
            <span>${entry.password}</span>
            <button onclick="copyHistoryItem(${index})" title="Copy this password">Copy</button>
        `;
        historyList.appendChild(item);
    });
}

// Copy from history
function copyHistoryItem(index) {
    const password = passwordHistory[index].password;
    navigator.clipboard.writeText(password).then(() => {
        alert('Password copied!');
    }).catch(err => {
        console.error('Failed to copy:', err);
    });
}

// Keyboard shortcut
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        generatePassword();
    }
});
