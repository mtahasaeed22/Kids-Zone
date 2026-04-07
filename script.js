
// Kids Zone - Interactive JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const dropdowns = document.querySelectorAll('.dropdown');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            this.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // Dropdown Toggle for Mobile
    dropdowns.forEach(dropdown => {
        const link = dropdown.querySelector('a');
        link.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                dropdown.classList.toggle('active');
            }
        });
    });

    // Close mobile menu when clicking on a link
    const navItems = document.querySelectorAll('.nav-links a');
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            if (window.innerWidth <= 768 && !this.parentElement.classList.contains('dropdown')) {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            }
        });
    });

    // Scroll Animation
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all cards
    const cards = document.querySelectorAll('.activity-card, .category-card, .game-card, .abc-card, .number-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });

    // Play sound on card click (ABC cards)
    const abcCards = document.querySelectorAll('.abc-card');
    abcCards.forEach(card => {
        card.addEventListener('click', function() {
            const letter = this.querySelector('.abc-letter').textContent;
            const word = this.querySelector('.abc-word').textContent;
            speakText(`${letter} for ${word}`);
            
            // Add bounce animation
            this.style.animation = 'bounce 0.5s';
            setTimeout(() => {
                this.style.animation = '';
            }, 500);
        });
    });

    // Number cards click
    const numberCards = document.querySelectorAll('.number-card');
    numberCards.forEach(card => {
        card.addEventListener('click', function() {
            const digit = this.querySelector('.number-digit').textContent;
            const spelling = this.querySelector('.number-spelling').textContent;
            speakText(`${digit} - ${spelling}`);
        });
    });

    // Color cards click
    const colorCards = document.querySelectorAll('.color-card');
    colorCards.forEach(card => {
        card.addEventListener('click', function() {
            const colorName = this.querySelector('h3').textContent;
            speakText(`This is ${colorName} color`);
        });
    });

    // Animal cards click
    const animalCards = document.querySelectorAll('.animal-card');
    animalCards.forEach(card => {
        card.addEventListener('click', function() {
            const animalName = this.querySelector('h3').textContent;
            speakText(`This is a ${animalName}`);
        });
    });

    // Vegetable cards click
    const vegetableCards = document.querySelectorAll('.vegetable-card');
    vegetableCards.forEach(card => {
        card.addEventListener('click', function() {
            const vegName = this.querySelector('h3').textContent;
            speakText(`This is ${vegName}`);
        });
    });

    // Day cards click
    const dayCards = document.querySelectorAll('.day-card');
    dayCards.forEach(card => {
        card.addEventListener('click', function() {
            const dayName = this.querySelector('h3').textContent;
            speakText(dayName);
        });
    });

    // Month cards click
    const monthCards = document.querySelectorAll('.month-card');
    monthCards.forEach(card => {
        card.addEventListener('click', function() {
            const monthName = this.querySelector('h3').textContent;
            speakText(monthName);
        });
    });

    // Confetti effect for correct answers
    function createConfetti() {
        const colors = ['#FF6B6B', '#4ECDC4', '#FFE66D', '#AA96DA', '#F38181', '#95E1D3'];
        const confettiCount = 50;
        
        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = '-10px';
            confetti.style.borderRadius = '50%';
            confetti.style.zIndex = '9999';
            confetti.style.pointerEvents = 'none';
            document.body.appendChild(confetti);

            const duration = Math.random() * 3 + 2;
            const delay = Math.random() * 2;
            
            confetti.animate([
                { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
                { transform: `translateY(${window.innerHeight}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
            ], {
                duration: duration * 1000,
                delay: delay * 1000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            }).onfinish = () => confetti.remove();
        }
    }

    // Text to Speech function
    function speakText(text) {
        if ('speechSynthesis' in window) {
            // Cancel any ongoing speech
            window.speechSynthesis.cancel();
            
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.rate = 0.8;
            utterance.pitch = 1.2;
            utterance.volume = 1;
            
            // Try to find a child-friendly voice
            const voices = window.speechSynthesis.getVoices();
            const preferredVoice = voices.find(voice => 
                voice.name.includes('Female') || 
                voice.name.includes('Samantha') || 
                voice.name.includes('Victoria')
            );
            
            if (preferredVoice) {
                utterance.voice = preferredVoice;
            }
            
            window.speechSynthesis.speak(utterance);
        }
    }

    // Make speakText globally available
    window.speakText = speakText;
    window.createConfetti = createConfetti;

    // Navbar scroll effect
    let lastScroll = 0;
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.style.padding = '10px 0';
        } else {
            navbar.style.padding = '15px 0';
        }
        
        lastScroll = currentScroll;
    });

    // Add hover sound effect to buttons
    const buttons = document.querySelectorAll('.btn, .category-card, .game-card');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            // Subtle scale effect is handled by CSS
        });
    });

    // Easter egg - Konami code
    let konamiCode = [];
    const correctCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    
    document.addEventListener('keydown', function(e) {
        konamiCode.push(e.key);
        konamiCode = konamiCode.slice(-10);
        
        if (konamiCode.join(',') === correctCode.join(',')) {
            createConfetti();
            speakText('Congratulations! You found the secret code!');
            document.body.style.animation = 'rainbow-bg 5s linear infinite';
        }
    });

    console.log('🎉 Kids Zone loaded! Have fun learning!');
});

// Addition Game Logic
function initAdditionGame() {
    let num1, num2, correctAnswer;
    let score = 0;
    let attempts = 0;

    function generateQuestion() {
        num1 = Math.floor(Math.random() * 20) + 1;
        num2 = Math.floor(Math.random() * 20) + 1;
        correctAnswer = num1 + num2;
        
        document.getElementById('num1').textContent = num1;
        document.getElementById('num2').textContent = num2;
        document.getElementById('answer').value = '';
        document.getElementById('result').textContent = '';
        document.getElementById('answer').focus();
    }

    function checkAnswer() {
        const userAnswer = parseInt(document.getElementById('answer').value);
        const resultDiv = document.getElementById('result');
        
        if (isNaN(userAnswer)) {
            resultDiv.textContent = 'Please enter a number!';
            resultDiv.className = 'game-result incorrect';
            return;
        }
        
        attempts++;
        
        if (userAnswer === correctAnswer) {
            score++;
            resultDiv.textContent = '🎉 Correct! Well done!';
            resultDiv.className = 'game-result correct';
            document.getElementById('score').textContent = score;
            window.createConfetti();
            window.speakText('Correct! Well done!');
            
            setTimeout(generateQuestion, 2000);
        } else {
            resultDiv.textContent = `❌ Oops! Try again!`;
            resultDiv.className = 'game-result incorrect';
            window.speakText('Oops! Try again!');
        }
        
        document.getElementById('attempts').textContent = attempts;
    }

    // Allow Enter key to submit
    document.getElementById('answer')?.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            checkAnswer();
        }
    });

    // Initialize first question
    generateQuestion();
    
    // Make checkAnswer globally available
    window.checkAdditionAnswer = checkAnswer;
    window.generateAdditionQuestion = generateQuestion;
}

// Subtraction Game Logic
function initSubtractionGame() {
    let num1, num2, correctAnswer;
    let score = 0;
    let attempts = 0;

    function generateQuestion() {
        num1 = Math.floor(Math.random() * 20) + 10;
        num2 = Math.floor(Math.random() * num1);
        correctAnswer = num1 - num2;
        
        document.getElementById('num1').textContent = num1;
        document.getElementById('num2').textContent = num2;
        document.getElementById('answer').value = '';
        document.getElementById('result').textContent = '';
        document.getElementById('answer').focus();
    }

    function checkAnswer() {
        const userAnswer = parseInt(document.getElementById('answer').value);
        const resultDiv = document.getElementById('result');
        
        if (isNaN(userAnswer)) {
            resultDiv.textContent = 'Please enter a number!';
            resultDiv.className = 'game-result incorrect';
            return;
        }
        
        attempts++;
        
        if (userAnswer === correctAnswer) {
            score++;
            resultDiv.textContent = '🎉 Correct! Amazing!';
            resultDiv.className = 'game-result correct';
            document.getElementById('score').textContent = score;
            window.createConfetti();
            window.speakText('Correct! Amazing!');
            
            setTimeout(generateQuestion, 2000);
        } else {
            resultDiv.textContent = `❌ Not quite! Try again!`;
            resultDiv.className = 'game-result incorrect';
            window.speakText('Not quite! Try again!');
        }
        
        document.getElementById('attempts').textContent = attempts;
    }

    // Allow Enter key to submit
    document.getElementById('answer')?.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            checkAnswer();
        }
    });

    // Initialize first question
    generateQuestion();
    
    // Make checkAnswer globally available
    window.checkSubtractionAnswer = checkAnswer;
    window.generateSubtractionQuestion = generateQuestion;
}

// Initialize games when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('addition-game')) {
        initAdditionGame();
    }
    if (document.getElementById('subtraction-game')) {
        initSubtractionGame();
    }
});

// Contact Form Handler
function handleContactForm(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    if (name && email && message) {
        alert(`Thank you ${name}! Your message has been sent. We'll get back to you soon!`);
        document.getElementById('contact-form').reset();
    } else {
        alert('Please fill in all fields!');
    }
}

// Add rainbow background animation
const style = document.createElement('style');
style.textContent = `
    @keyframes rainbow-bg {
        0% { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); }
        20% { background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); }
        40% { background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%); }
        60% { background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%); }
        80% { background: linear-gradient(135deg, #fa709a 0%, #fee140 100%); }
        100% { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); }
    }
`;
document.head.appendChild(style);
