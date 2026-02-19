// Neural Network Canvas Animation
const canvas = document.getElementById('neuralCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Particle system for neural network effect
class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.radius = Math.random() * 2 + 1;
        
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 212, 255, 0.8)';
        ctx.fill();
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#00d4ff';
    }
}

// Create particles
const particles = [];
const particleCount = 80;

for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
}

// Draw connections between nearby particles
function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 150) {
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.strokeStyle = `rgba(0, 212, 255, ${1 - distance / 150})`;
                ctx.lineWidth = 0.5;
                ctx.stroke();
            }
        }
    }
}

// Animation loop
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });
    
    drawConnections();
    requestAnimationFrame(animate);
}

animate();

// Resize canvas on window resize
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// Slide Management
let currentSlide = 1;
const totalSlides = 4;
let autoProgressEnabled = true;

function showSlide(slideNumber) {
    document.querySelectorAll('.slide').forEach(slide => {
        slide.classList.remove('active');
    });
    
    const targetSlide = document.getElementById(`slide${slideNumber}`);
    if (targetSlide) {
        targetSlide.classList.add('active');
    }
}

function nextSlide() {
    if (currentSlide < totalSlides) {
        currentSlide++;
        showSlide(currentSlide);
    }
}

// Slide 1: Auto transition after 6 seconds
setTimeout(() => {
    if (autoProgressEnabled && currentSlide === 1) {
        nextSlide();
    }
}, 6000);

// Slide 2: Button interactions
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const responseMessage = document.getElementById('responseMessage');

yesBtn.addEventListener('click', () => {
    autoProgressEnabled = false;
    responseMessage.innerHTML = '<span class="glow-text" style="font-size: 2.5rem;">Excellent! See you there! 🎉</span>';
    responseMessage.style.animation = 'fadeIn 0.5s ease-out';
    
    // Hide buttons
    yesBtn.style.display = 'none';
    noBtn.style.display = 'none';
    
    // Transition to slide 3 (Welcome/Invitation) after 2 seconds
    setTimeout(() => {
        currentSlide = 3;
        showSlide(3);
    }, 2000);
});

noBtn.addEventListener('click', () => {
    autoProgressEnabled = false;
    responseMessage.innerHTML = '<span style="color: #b3e5fc; font-size: 2rem;">Thank you for your time.</span>';
    responseMessage.style.animation = 'fadeIn 0.5s ease-out';
    
    // Hide buttons
    yesBtn.style.display = 'none';
    noBtn.style.display = 'none';
    
    // Transition to slide 4 (Thank You page) after 2 seconds
    setTimeout(() => {
        currentSlide = 4;
        showSlide(4);
    }, 2000);
});

// Auto-start: Show first slide
showSlide(1);

// Add particle interaction on mouse move
canvas.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX;
    const mouseY = e.clientY;
    
    particles.forEach(particle => {
        const dx = mouseX - particle.x;
        const dy = mouseY - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 100) {
            particle.vx += dx * 0.0001;
            particle.vy += dy * 0.0001;
        }
    });
});
