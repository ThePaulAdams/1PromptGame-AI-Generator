// Main application JavaScript
class GameGenerator {
    constructor() {
        this.initializeElements();
        this.bindEvents();
        this.currentGameCode = null;
    }

    initializeElements() {
        this.promptInput = document.getElementById('promptInput');
        this.generateBtn = document.getElementById('generateBtn');
        this.loadingSection = document.getElementById('loadingSection');
        this.resultSection = document.getElementById('resultSection');
        this.errorSection = document.getElementById('errorSection');
        this.gameFrame = document.getElementById('gameFrame');
        this.codeSection = document.getElementById('codeSection');
        this.codeDisplay = document.getElementById('codeDisplay');
        this.toggleCodeBtn = document.getElementById('toggleCodeBtn');
        this.copyCodeBtn = document.getElementById('copyCodeBtn');
        this.newGameBtn = document.getElementById('newGameBtn');
        this.retryBtn = document.getElementById('retryBtn');
        this.errorMessage = document.getElementById('errorMessage');
    }

    bindEvents() {
        this.generateBtn.addEventListener('click', () => this.generateGame());
        this.promptInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.generateGame();
            }
        });
        this.toggleCodeBtn.addEventListener('click', () => this.toggleCodeView());
        this.copyCodeBtn.addEventListener('click', () => this.copyCode());
        this.newGameBtn.addEventListener('click', () => this.resetToInput());
        this.retryBtn.addEventListener('click', () => this.generateGame());
    }

    async generateGame() {
        const prompt = this.promptInput.value.trim();
        
        if (!prompt) {
            this.showError('Please enter a theme or idea for your game.');
            return;
        }

        this.showLoading();
        this.hideError();
        this.hideResult();

        try {
            const response = await fetch('/game/generate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ prompt })
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Failed to generate game');
            }

            const data = await response.json();
            this.currentGameCode = data.code;
            
            this.displayGame(data.code);
            this.showResult();
            
        } catch (error) {
            console.error('Error generating game:', error);
            this.showError(error.message || 'Failed to generate game. Please try again.');
        } finally {
            this.hideLoading();
        }
    }

    displayGame(code) {
        // Create HTML content with p5.js library and the generated code
        const htmlContent = `
<!DOCTYPE html>
<html>
<head>
    <title>Generated Game</title>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.7.0/p5.min.js"></script>
    <style>
        body {
            margin: 0;
            padding: 0;
            background: #000;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            font-family: 'Courier New', monospace;
        }
        canvas {
            border: 2px solid #00d4ff;
            box-shadow: 0 0 20px rgba(0, 212, 255, 0.5);
        }
    </style>
</head>
<body>
    <script>
        ${code}
    </script>
</body>
</html>`;

        // Create a blob URL for the HTML content
        const blob = new Blob([htmlContent], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        
        // Set the iframe source
        this.gameFrame.src = url;
        
        // Display the code
        this.codeDisplay.textContent = code;
    }

    toggleCodeView() {
        const isHidden = this.codeSection.classList.contains('hidden');
        
        if (isHidden) {
            this.codeSection.classList.remove('hidden');
            this.toggleCodeBtn.querySelector('.toggle-text').textContent = 'Hide Code';
        } else {
            this.codeSection.classList.add('hidden');
            this.toggleCodeBtn.querySelector('.toggle-text').textContent = 'Show Code';
        }
    }

    async copyCode() {
        if (!this.currentGameCode) return;
        
        try {
            await navigator.clipboard.writeText(this.currentGameCode);
            
            // Show temporary success message
            const originalText = this.copyCodeBtn.querySelector('.copy-text').textContent;
            this.copyCodeBtn.querySelector('.copy-text').textContent = 'Copied!';
            
            setTimeout(() => {
                this.copyCodeBtn.querySelector('.copy-text').textContent = originalText;
            }, 2000);
            
        } catch (error) {
            console.error('Failed to copy code:', error);
            this.showError('Failed to copy code to clipboard.');
        }
    }

    resetToInput() {
        this.hideResult();
        this.hideError();
        this.promptInput.value = '';
        this.promptInput.focus();
        this.currentGameCode = null;
    }

    showLoading() {
        this.loadingSection.classList.remove('hidden');
        this.generateBtn.disabled = true;
        this.generateBtn.style.opacity = '0.6';
    }

    hideLoading() {
        this.loadingSection.classList.add('hidden');
        this.generateBtn.disabled = false;
        this.generateBtn.style.opacity = '1';
    }

    showResult() {
        this.resultSection.classList.remove('hidden');
    }

    hideResult() {
        this.resultSection.classList.add('hidden');
        this.codeSection.classList.add('hidden');
        this.toggleCodeBtn.querySelector('.toggle-text').textContent = 'Show Code';
    }

    showError(message) {
        this.errorMessage.textContent = message;
        this.errorSection.classList.remove('hidden');
    }

    hideError() {
        this.errorSection.classList.add('hidden');
    }
}

// Initialize the application when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new GameGenerator();
    
    // Add some visual feedback for the input
    const promptInput = document.getElementById('promptInput');
    promptInput.addEventListener('focus', () => {
        promptInput.style.borderColor = '#00d4ff';
        promptInput.style.boxShadow = '0 0 15px rgba(0, 212, 255, 0.3)';
    });
    
    promptInput.addEventListener('blur', () => {
        promptInput.style.borderColor = '#333333';
        promptInput.style.boxShadow = 'none';
    });
}); 