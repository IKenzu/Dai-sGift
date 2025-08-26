// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all features
    initConfetti();
    initWishCarousel();
    initInteractiveGame();
    initColorChanger();
    initPlayButton();
    initScrollAnimations();
    initFloatingElements();
    initParallaxEffects();
    
    // Add birthday celebration on load
    setTimeout(() => {
        createBirthdayConfetti();
        playBirthdaySound();
    }, 1000);
});

// Confetti System
function initConfetti() {
    const confettiContainer = document.querySelector('.confetti-container');
    
    // Create confetti pieces
    for (let i = 0; i < 50; i++) {
        createConfettiPiece(confettiContainer);
    }
}

function createConfettiPiece(container) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    
    // Random properties
    const colors = ['#87CEEB', '#7FFFD4', '#FFB6C1', '#DDA0DD', '#FFD700'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    const randomX = Math.random() * window.innerWidth;
    const randomDelay = Math.random() * 3;
    const randomDuration = 3 + Math.random() * 4;
    
    confetti.style.left = randomX + 'px';
    confetti.style.background = randomColor;
    confetti.style.animationDelay = randomDelay + 's';
    confetti.style.animationDuration = randomDuration + 's';
    
    container.appendChild(confetti);
    
    // Remove confetti after animation
    setTimeout(() => {
        if (confetti.parentNode) {
            confetti.parentNode.removeChild(confetti);
        }
    }, (randomDelay + randomDuration) * 1000);
}

function createBirthdayConfetti() {
    const colors = ['#87CEEB', '#7FFFD4', '#FFB6C1', '#DDA0DD'];
    
    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            createSingleConfetti(colors[Math.floor(Math.random() * colors.length)]);
        }, i * 50);
    }
}

function createSingleConfetti(color) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    confetti.style.left = Math.random() * window.innerWidth + 'px';
    confetti.style.background = color;
    confetti.style.animationDuration = (2 + Math.random() * 2) + 's';
    
    document.querySelector('.confetti-container').appendChild(confetti);
    
    setTimeout(() => {
        if (confetti.parentNode) {
            confetti.parentNode.removeChild(confetti);
        }
    }, 4000);
}

// Wish Carousel
function initWishCarousel() {
    const wishMessages = document.querySelectorAll('.wish-message');
    const wishBtns = document.querySelectorAll('.wish-btn');
    let currentWish = 0;
    
    function showWish(index) {
        wishMessages.forEach((msg, i) => {
            msg.classList.toggle('active', i === index);
        });
        
        wishBtns.forEach((btn, i) => {
            btn.classList.toggle('active', i === index);
        });
    }
    
    // Auto-rotate wishes
    setInterval(() => {
        currentWish = (currentWish + 1) % wishMessages.length;
        showWish(currentWish);
    }, 4000);
    
    // Manual navigation
    wishBtns.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            currentWish = index;
            showWish(currentWish);
        });
    });
}

// Interactive SKZ Game
function initInteractiveGame() {
    const skzMembers = document.querySelectorAll('.skz-member');
    const memberInfo = {
        'bangchan': { name: 'Bang Chan', role: 'Leader, Producer' },
        'leeknow': { name: 'Lee Know', role: 'Main Dancer' },
        'changbin': { name: 'Changbin', role: 'Main Rapper' },
        'hyunjin': { name: 'Hyunjin', role: 'Main Dancer, Visual' }
    };
    
    skzMembers.forEach(member => {
        member.addEventListener('click', function() {
            const memberKey = this.dataset.member;
            const info = memberInfo[memberKey];
            
            // Add found class
            this.classList.add('found');
            
            // Show member info
            showMemberInfo(info.name, info.role);
            
            // Create celebration effect
            createCelebrationEffect(this);
            
            // Reset after delay
            setTimeout(() => {
                this.classList.remove('found');
            }, 2000);
        });
    });
    
    // Initialize gallery interactions
    initGalleryInteractions();
    
    // Add image loading effects
    initImageLoadingEffects();
}

function initGalleryInteractions() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const memberKey = this.dataset.member;
            const memberName = this.querySelector('.gallery-overlay h4').textContent;
            const memberRole = this.querySelector('.gallery-overlay p').textContent;
            
            // Create special celebration for gallery items
            createGalleryCelebration(this, memberName, memberRole);
            
            // Add pulse effect
            this.style.animation = 'galleryPulse 0.6s ease-in-out';
            setTimeout(() => {
                this.style.animation = '';
            }, 600);
        });
    });
}

function createGalleryCelebration(element, name, role) {
    // Create floating celebration text
    const celebration = document.createElement('div');
    celebration.innerHTML = `✨ ${name} ✨<br><small>${role}</small>`;
    celebration.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #87CEEB, #7FFFD4);
        color: #0a0a0a;
        padding: 20px 30px;
        border-radius: 20px;
        font-weight: 600;
        text-align: center;
        z-index: 1001;
        animation: galleryCelebration 2s ease-out forwards;
        box-shadow: 0 10px 30px rgba(135, 206, 235, 0.6);
        font-size: 1.2rem;
    `;
    
    document.body.appendChild(celebration);
    
    // Create sparkles around the element
    createSparkleEffect(element);
    
    setTimeout(() => {
        if (celebration.parentNode) {
            celebration.parentNode.removeChild(celebration);
        }
    }, 2000);
}

function createSparkleEffect(element) {
    const rect = element.getBoundingClientRect();
    
    for (let i = 0; i < 12; i++) {
        const sparkle = document.createElement('div');
        sparkle.innerHTML = '✨';
        sparkle.style.cssText = `
            position: fixed;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top + rect.height / 2}px;
            font-size: 1.5rem;
            pointer-events: none;
            z-index: 999;
            animation: sparkleFloat 1.5s ease-out forwards;
        `;
        
        const angle = (i * 30) * (Math.PI / 180);
        const distance = 80;
        const endX = Math.cos(angle) * distance;
        const endY = Math.sin(angle) * distance;
        
        sparkle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${endX}px, ${endY}px) scale(0)`, opacity: 0 }
        ], {
            duration: 1500,
            easing: 'ease-out'
        });
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.parentNode.removeChild(sparkle);
            }
        }, 1500);
    }
}

function initImageLoadingEffects() {
    const images = document.querySelectorAll('.gallery-image img, .floating-image img');
    
    images.forEach(img => {
        // Add loading state
        img.style.opacity = '0';
        
        // When image loads
        img.addEventListener('load', function() {
            this.style.animation = 'fadeInImage 0.8s ease-in forwards';
            
            // Add subtle glow effect
            setTimeout(() => {
                this.style.filter = 'brightness(1)';
                this.style.opacity = '1';
                
                // Add special effect for floating images
                if (this.parentElement.classList.contains('floating-image')) {
                    this.parentElement.style.animation = 'float 8s ease-in-out infinite, floatingPulse 3s ease-in-out infinite';
                    
                    // Create a subtle sparkle effect
                    createFloatingSparkle(this.parentElement);
                }
            }, 800);
        });
        
        // Handle loading errors
        img.addEventListener('error', function() {
            this.style.opacity = '1';
            this.style.filter = 'grayscale(1) brightness(0.5)';
            this.alt = 'Imagen no disponible';
            
            // Add fallback text for floating images
            if (this.parentElement.classList.contains('floating-image')) {
                this.style.display = 'none';
                const fallback = document.createElement('div');
                fallback.innerHTML = '✨';
                fallback.style.cssText = `
                    width: 100%;
                    height: 100%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 2rem;
                    color: #87CEEB;
                    background: rgba(135, 206, 235, 0.2);
                    border-radius: 50%;
                `;
                this.parentElement.appendChild(fallback);
            }
        });
    });
}

function showMemberInfo(name, role) {
    // Create floating info card
    const infoCard = document.createElement('div');
    infoCard.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #87CEEB, #7FFFD4);
        color: #0a0a0a;
        padding: 20px;
        border-radius: 15px;
        font-weight: 600;
        z-index: 1000;
        animation: popIn 0.5s ease-out;
        box-shadow: 0 10px 30px rgba(135, 206, 235, 0.5);
    `;
    
    infoCard.innerHTML = `
        <h3 style="margin: 0 0 10px 0; color: #0a0a0a;">${name}</h3>
        <p style="margin: 0; font-size: 0.9rem;">${role}</p>
    `;
    
    document.body.appendChild(infoCard);
    
    // Remove after delay
    setTimeout(() => {
        infoCard.style.animation = 'popOut 0.5s ease-in';
        setTimeout(() => {
            if (infoCard.parentNode) {
                infoCard.parentNode.removeChild(infoCard);
            }
        }, 500);
    }, 2000);
}

function createCelebrationEffect(element) {
    const rect = element.getBoundingClientRect();
    
    for (let i = 0; i < 8; i++) {
        const sparkle = document.createElement('div');
        sparkle.style.cssText = `
            position: fixed;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top + rect.height / 2}px;
            width: 4px;
            height: 4px;
            background: #FFD700;
            border-radius: 50%;
            pointer-events: none;
            z-index: 999;
        `;
        
        const angle = (i * 45) * (Math.PI / 180);
        const distance = 50;
        const endX = Math.cos(angle) * distance;
        const endY = Math.sin(angle) * distance;
        
        sparkle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${endX}px, ${endY}px) scale(0)`, opacity: 0 }
        ], {
            duration: 1000,
            easing: 'ease-out'
        });
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.parentNode.removeChild(sparkle);
            }
        }, 1000);
    }
}

// Color Changer
function initColorChanger() {
    const colorBtns = document.querySelectorAll('.color-btn');
    const root = document.documentElement;
    
    colorBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const color = this.dataset.color;
            
            // Remove active class from all buttons
            colorBtns.forEach(b => b.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Change page colors
            changePageColors(color);
        });
    });
}

function changePageColors(color) {
    const root = document.documentElement;
    
    // Create color variations
    const colorObj = hexToRgb(color);
    const lighterColor = `rgba(${colorObj.r}, ${colorObj.g}, ${colorObj.b}, 0.3)`;
    const darkerColor = `rgba(${colorObj.r}, ${colorObj.g}, ${colorObj.b}, 0.8)`;
    
    // Apply colors to CSS variables
    root.style.setProperty('--primary-blue', color);
    root.style.setProperty('--primary-aqua', lighterColor);
    
    // Add transition effect
    document.body.style.transition = 'all 0.5s ease';
    
    // Create ripple effect
    createColorRipple(color);
}

function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : null;
}

function createColorRipple(color) {
    const ripple = document.createElement('div');
    ripple.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        width: 0;
        height: 0;
        background: ${color};
        border-radius: 50%;
        transform: translate(-50%, -50%);
        pointer-events: none;
        z-index: 999;
        opacity: 0.3;
    `;
    
    document.body.appendChild(ripple);
    
    ripple.animate([
        { width: '0px', height: '0px', opacity: 0.3 },
        { width: '100vw', height: '100vh', opacity: 0 }
    ], {
        duration: 1000,
        easing: 'ease-out'
    });
    
    setTimeout(() => {
        if (ripple.parentNode) {
            ripple.parentNode.removeChild(ripple);
        }
    }, 1000);
}

// Play Button Effect
function initPlayButton() {
    const playButton = document.querySelector('#playButton');
    const audio = document.querySelector('#songAudio');
    let isPlaying = false;
    
    playButton.addEventListener('click', function() {
        // Add click effect
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
        
        // Open YouTube video in new tab
        window.open('https://www.youtube.com/watch?v=HJlc_tFkB3M', '_blank');
        
        // Create music notes
        createMusicNotes();
        
        // Show playing message
        showPlayingMessage();
        
        // Add celebration effect
        createSongCelebration();
    });
    
    // Handle audio end
    audio.addEventListener('ended', function() {
        isPlaying = false;
        playButton.innerHTML = '<i class="fas fa-play"></i><span>Reproducir</span>';
    });
    
    // Handle audio errors
    audio.addEventListener('error', function() {
        console.log('Error loading audio');
        // Fallback to demo audio or show message
        showAudioError();
    });
}

function createMusicNotes() {
    const notes = ['♪', '♫', '♬', '♩'];
    
    for (let i = 0; i < 6; i++) {
        setTimeout(() => {
            const note = document.createElement('div');
            note.textContent = notes[Math.floor(Math.random() * notes.length)];
            note.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                font-size: 2rem;
                color: #87CEEB;
                pointer-events: none;
                z-index: 999;
                animation: floatUp 2s ease-out forwards;
            `;
            
            document.body.appendChild(note);
            
            setTimeout(() => {
                if (note.parentNode) {
                    note.parentNode.removeChild(note);
                }
            }, 2000);
        }, i * 200);
    }
}

function showPlayingMessage() {
    const message = document.createElement('div');
    message.textContent = '🎵 ¡Abriendo Nice Guy en YouTube! 🎵';
    message.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, #87CEEB, #7FFFD4);
        color: #0a0a0a;
        padding: 15px 25px;
        border-radius: 25px;
        font-weight: 600;
        z-index: 1000;
        animation: slideUp 0.5s ease-out;
        box-shadow: 0 5px 20px rgba(135, 206, 235, 0.5);
    `;
    
    document.body.appendChild(message);
    
    setTimeout(() => {
        message.style.animation = 'slideDown 0.5s ease-in';
        setTimeout(() => {
            if (message.parentNode) {
                message.parentNode.removeChild(message);
            }
        }, 500);
    }, 3000);
}

function showAudioError() {
    const message = document.createElement('div');
    message.textContent = '⚠️ Error al cargar el audio. Usando demo...';
    message.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, #FFB6C1, #DDA0DD);
        color: #0a0a0a;
        padding: 15px 25px;
        border-radius: 25px;
        font-weight: 600;
        z-index: 1000;
        animation: slideUp 0.5s ease-out;
        box-shadow: 0 5px 20px rgba(255, 182, 193, 0.5);
    `;
    
    document.body.appendChild(message);
    
    setTimeout(() => {
        message.style.animation = 'slideDown 0.5s ease-in';
        setTimeout(() => {
            if (message.parentNode) {
                message.parentNode.removeChild(message);
            }
        }, 500);
    }, 4000);
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
            }
        });
    }, observerOptions);
    
    // Observe all fact cards
    document.querySelectorAll('.fact-card').forEach(card => {
        observer.observe(card);
    });
}

// Floating Elements Animation
function initFloatingElements() {
    const floatingItems = document.querySelectorAll('.floating-item');
    
    floatingItems.forEach((item, index) => {
        const speed = parseFloat(item.dataset.speed);
        const delay = index * 0.5;
        
        item.style.animationDelay = delay + 's';
        item.style.animationDuration = (6 / speed) + 's';
    });
}

// Parallax Effects
function initParallaxEffects() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.floating-elements, .stars');
        
        parallaxElements.forEach(element => {
            const speed = 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}

// Birthday Sound Effect (Visual)
function playBirthdaySound() {
    // Create visual sound wave effect
    const soundWave = document.createElement('div');
    soundWave.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 0;
        height: 0;
        border: 3px solid #87CEEB;
        border-radius: 50%;
        pointer-events: none;
        z-index: 998;
        animation: soundWave 2s ease-out infinite;
    `;
    
    document.body.appendChild(soundWave);
    
    // Create multiple waves
    for (let i = 1; i <= 3; i++) {
        setTimeout(() => {
            const wave = soundWave.cloneNode(true);
            wave.style.animationDelay = (i * 0.3) + 's';
            document.body.appendChild(wave);
            
            setTimeout(() => {
                if (wave.parentNode) {
                    wave.parentNode.removeChild(wave);
                }
            }, 2000);
        }, i * 300);
    }
    
    setTimeout(() => {
        if (soundWave.parentNode) {
            soundWave.parentNode.removeChild(soundWave);
        }
    }, 2000);
}

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes popIn {
        from { transform: translate(-50%, -50%) scale(0); opacity: 0; }
        to { transform: translate(-50%, -50%) scale(1); opacity: 1; }
    }
    
    @keyframes popOut {
        from { transform: translate(-50%, -50%) scale(1); opacity: 1; }
        to { transform: translate(-50%, -50%) scale(0); opacity: 0; }
    }
    
    @keyframes floatUp {
        from { transform: translate(-50%, -50%) scale(1); opacity: 1; }
        to { transform: translate(-50%, -50%) scale(0) translateY(-100px); opacity: 0; }
    }
    
    @keyframes slideUp {
        from { transform: translateX(-50%) translateY(100px); opacity: 0; }
        to { transform: translateX(-50%) translateY(0); opacity: 1; }
    }
    
    @keyframes slideDown {
        from { transform: translateX(-50%) translateY(0); opacity: 1; }
        to { transform: translateX(-50%) translateY(100px); opacity: 0; }
    }
    
    @keyframes fadeInUp {
        from { transform: translateY(30px); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
    }
    
    @keyframes soundWave {
        0% { width: 0; height: 0; opacity: 1; }
        100% { width: 200px; height: 200px; opacity: 0; }
    }
    
    @keyframes galleryCelebration {
        0% { transform: translate(-50%, -50%) scale(0) rotate(-180deg); opacity: 0; }
        50% { transform: translate(-50%, -50%) scale(1.2) rotate(0deg); opacity: 1; }
        100% { transform: translate(-50%, -50%) scale(1) rotate(0deg); opacity: 0; }
    }
    
    @keyframes galleryPulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.1); }
    }
    
    @keyframes sparkleFloat {
        0% { transform: translate(0, 0) scale(1); opacity: 1; }
        100% { transform: translate(var(--endX), var(--endY)) scale(0); opacity: 0; }
    }
`;

document.head.appendChild(style);

// Add touch support for mobile
document.addEventListener('touchstart', function() {}, {passive: true});

// Performance optimization
let ticking = false;
function updateOnScroll() {
    if (!ticking) {
        requestAnimationFrame(() => {
            // Update parallax effects here if needed
            ticking = false;
        });
        ticking = true;
    }
}

window.addEventListener('scroll', updateOnScroll, {passive: true});

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Create final celebration effect
    setTimeout(() => {
        createFinalCelebration();
    }, 2000);
});

function createFinalCelebration() {
    // Create a big celebration effect
    const celebration = document.createElement('div');
    celebration.innerHTML = '🎉🎂🎉';
    celebration.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 4rem;
        z-index: 1001;
        animation: finalCelebration 3s ease-out forwards;
        pointer-events: none;
    `;
    
    document.body.appendChild(celebration);
    
    setTimeout(() => {
        if (celebration.parentNode) {
            celebration.parentNode.removeChild(celebration);
        }
    }, 3000);
}

// Function to create floating sparkle effect
function createFloatingSparkle(element) {
    const rect = element.getBoundingClientRect();
    
    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.innerHTML = '✨';
            sparkle.style.cssText = `
                position: fixed;
                left: ${rect.left + rect.width / 2}px;
                top: ${rect.top + rect.height / 2}px;
                font-size: 1rem;
                pointer-events: none;
                z-index: 999;
                animation: sparkleFloat 2s ease-out forwards;
                color: #87CEEB;
            `;
            
            document.body.appendChild(sparkle);
            
            setTimeout(() => {
                if (sparkle.parentNode) {
                    sparkle.parentNode.removeChild(sparkle);
                }
            }, 2000);
        }, i * 300);
    }
}

// Function to create song celebration effect
function createSongCelebration() {
    // Create BOYNEXTDOOR celebration text
    const celebration = document.createElement('div');
    celebration.innerHTML = '🎵 BOYNEXTDOOR 🎵<br><small>Nice Guy</small>';
    celebration.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #FF0000, #87CEEB);
        color: white;
        padding: 25px 35px;
        border-radius: 25px;
        font-weight: 700;
        text-align: center;
        z-index: 1001;
        animation: songCelebration 3s ease-out forwards;
        box-shadow: 0 15px 40px rgba(255, 0, 0, 0.6);
        font-size: 1.4rem;
        text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
    `;
    
    document.body.appendChild(celebration);
    
    // Create music notes around the celebration
    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            const note = document.createElement('div');
            note.innerHTML = ['♪', '♫', '♬', '♩'][i % 4];
            note.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                font-size: 2rem;
                color: #87CEEB;
                pointer-events: none;
                z-index: 1000;
                animation: musicNoteFloat 2s ease-out forwards;
            `;
            
            document.body.appendChild(note);
            
            setTimeout(() => {
                if (note.parentNode) {
                    note.parentNode.removeChild(note);
                }
            }, 2000);
        }, i * 200);
    }
    
    setTimeout(() => {
        if (celebration.parentNode) {
            celebration.parentNode.removeChild(celebration);
        }
    }, 3000);
}

// Add final celebration animation
const finalStyle = document.createElement('style');
finalStyle.textContent = `
    @keyframes finalCelebration {
        0% { transform: translate(-50%, -50%) scale(0) rotate(0deg); opacity: 0; }
        50% { transform: translate(-50%, -50%) scale(1.5) rotate(180deg); opacity: 1; }
        100% { transform: translate(-50%, -50%) scale(1) rotate(360deg); opacity: 0; }
    }
    
    .loaded .container {
        animation: fadeIn 1s ease-out;
    }
    
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
    
    @keyframes songCelebration {
        0% { transform: translate(-50%, -50%) scale(0) rotate(-180deg); opacity: 0; }
        50% { transform: translate(-50%, -50%) scale(1.2) rotate(0deg); opacity: 1; }
        100% { transform: translate(-50%, -50%) scale(1) rotate(0deg); opacity: 0; }
    }
    
    @keyframes musicNoteFloat {
        0% { transform: translate(-50%, -50%) scale(1) rotate(0deg); opacity: 1; }
        100% { transform: translate(-50%, -50%) scale(0) rotate(360deg) translateY(-100px); opacity: 0; }
    }
`;

document.head.appendChild(finalStyle);
