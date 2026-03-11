// State
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;

// DOM Elements
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const currentSlideNum = document.getElementById('currentSlideNum');
const totalSlidesNum = document.getElementById('totalSlidesNum');
const progressBar = document.getElementById('progressBar');

// Initialize
function init() {
    totalSlidesNum.textContent = totalSlides;
    updatePresentation();
    
    // Keyboard Navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === ' ') {
            nextSlide();
        } else if (e.key === 'ArrowLeft') {
            prevSlide();
        }
    });
}

// Navigation Logic
function nextSlide() {
    if (currentSlide < totalSlides - 1) {
        currentSlide++;
        updatePresentation();
    }
}

function prevSlide() {
    if (currentSlide > 0) {
        currentSlide--;
        updatePresentation();
    }
}

function updatePresentation() {
    // Update Slides
    slides.forEach((slide, index) => {
        slide.classList.remove('active', 'previous', 'next');
        
        if (index === currentSlide) {
            slide.classList.add('active');
        } else if (index < currentSlide) {
            slide.classList.add('previous');
        } else {
            slide.classList.add('next');
        }
    });

    // Update Controls
    prevBtn.disabled = currentSlide === 0;
    nextBtn.disabled = currentSlide === totalSlides - 1;
    currentSlideNum.textContent = currentSlide + 1;

    // Update Progress
    const progressPerc = ((currentSlide + 1) / totalSlides) * 100;
    progressBar.style.width = `${progressPerc}%`;

    // Stop ongoing animations when switching slides
    stopTyping();
}


// --- INTERACTIVE FEATURES & DEMO SYSTEMS ---

// Typing Utility
let typeTimeout;
let isTyping = false;

function typewriterEffect(elementId, text, speed = 30, callback = null) {
    const el = document.getElementById(elementId);
    if (!el) return;
    
    el.innerHTML = '';
    isTyping = true;
    let i = 0;

    // Use a cursor span inside the container usually, but let's just use CSS next to the target
    const parentContainer = el.closest('.message-bubble') || el.closest('.output-body');
    if(parentContainer) {
        const cursor = parentContainer.querySelector('.cursor');
        if(cursor) cursor.classList.remove('hidden');
    }

    function typeChar() {
        if (!isTyping) return; // allows interruption

        if (i < text.length) {
            // Handle simple HTML tags for bolding
            if (text.substring(i, i+8) === '<strong>') {
                el.innerHTML += '<strong>';
                i += 8;
            } else if (text.substring(i, i+9) === '</strong>') {
                el.innerHTML += '</strong>';
                i += 9;
            } else if (text.substring(i, i+4) === '<br>') {
                el.innerHTML += '<br>';
                i += 4;
            } else {
                el.innerHTML += text.charAt(i);
                i++;
            }
            typeTimeout = setTimeout(typeChar, speed + (Math.random() * 20)); // slight randomness
        } else {
            isTyping = false;
            if(parentContainer) {
                const cursor = parentContainer.querySelector('.cursor');
                if(cursor) cursor.classList.add('hidden');
            }
            if (callback) callback();
        }
    }
    typeChar();
}

function stopTyping() {
    isTyping = false;
    clearTimeout(typeTimeout);
}

// Slide 2: Warmup Choice
function handleWarmupChoice(card) {
    const cards = document.querySelectorAll('#warmup-choices .choice-card');
    cards.forEach(c => c.style.opacity = '0.5');
    card.style.opacity = '1';
    card.style.transform = 'scale(1.05)';
    card.style.borderColor = 'var(--primary-light)';
    
    document.getElementById('warmup-feedback').classList.remove('hidden');
}

// Slide 3: Demo 1
function runDemo1() {
    const btn = document.getElementById('run-demo-1');
    btn.disabled = true;
    btn.innerHTML = '<i class="ri-loader-4-line ri-spin"></i> Thinking...';
    
    const outputContainer = document.getElementById('demo-1-output');
    outputContainer.classList.remove('hidden');
    
    const text = "Sure! Imagine plants are like tiny chefs. <br><br>They take <strong>sunlight</strong> (oven heat), <strong>water</strong> (from the sink), and <strong>carbon dioxide</strong> (air) to bake their own food (sugar). The leftover ingredient they throw away is oxygen, which we breathe!";
    
    setTimeout(() => {
        btn.innerHTML = '<i class="ri-play-fill"></i> Run Demo';
        btn.disabled = false;
        
        typewriterEffect('typing-1', text, 30, () => {
            document.getElementById('demo-1-feedback').classList.remove('hidden');
        });
    }, 800);
}

// Slide 5: Demo 2
function runDemo2() {
    const btn = document.getElementById('run-demo-2');
    btn.disabled = true;
    
    const outputContainer = document.getElementById('demo-2-output');
    outputContainer.classList.remove('hidden');
    
    const text = "<strong>AI is a powerful tool.</strong> While it helps many people complete tasks more efficiently, it is especially useful for studying and learning. Although it can be misused, its benefits in education are significant.";
    
    typewriterEffect('typing-2', text, 20);
}

// Slide 6: Brainstorming Idea Generator
function runIdeaGenerator(btn) {
    btn.disabled = true;
    btn.innerHTML = '<i class="ri-loader-4-line ri-spin"></i> Generating...';
    
    const resultsContainer = document.getElementById('idea-results');
    resultsContainer.classList.remove('hidden');
    
    const items = resultsContainer.querySelectorAll('.hidden-item');
    
    setTimeout(() => {
        btn.innerHTML = 'Complete <i class="ri-check-line"></i>';
        
        items.forEach((item, index) => {
            setTimeout(() => {
                item.classList.remove('hidden-item');
                item.classList.add('visible');
            }, index * 400); // cascade reveal
        });
    }, 1000);
}

// Slide 8: Demo 3 - Img Gen
let imgProgressInterval;
function runDemo3() {
    const btn = document.getElementById('run-demo-3');
    btn.disabled = true;
    
    const placeholder = document.getElementById('image-placeholder');
    const loading = document.getElementById('image-loading');
    const result = document.getElementById('image-result');
    const progressFill = document.getElementById('img-progress');
    const typeLabel = document.querySelector('.type-loading');
    
    placeholder.classList.add('hidden');
    loading.classList.remove('hidden');
    
    let perc = 0;
    const stages = ["Synthesizing pixels...", "Adding cinematic lighting...", "Rendering robot teacher...", "Finalizing details..."];
    let stageIdx = 0;

    clearInterval(imgProgressInterval);
    imgProgressInterval = setInterval(() => {
        perc += 5;
        progressFill.style.width = `${perc}%`;
        
        if (perc % 25 === 0 && stageIdx < stages.length) {
            typeLabel.textContent = stages[stageIdx];
            stageIdx++;
        }

        if (perc >= 100) {
            clearInterval(imgProgressInterval);
            setTimeout(() => {
                loading.classList.add('hidden');
                result.classList.remove('hidden');
                btn.innerHTML = 'Regenerate <i class="ri-refresh-line"></i>';
                btn.disabled = false;
                // Reset for next time if they click again
                perc = 0; progressFill.style.width = '0%';
            }, 500);
        }
    }, 150);
}

// Slide 11: Activity
function runActivityDemo(type, btnObj) {
    // Reset buttons
    document.querySelectorAll('.activity-btn').forEach(b => b.classList.remove('active'));
    btnObj.classList.add('active');
    
    const outputCont = document.getElementById('activity-output');
    outputCont.classList.remove('hidden');
    
    let responseText = "";
    
    if(type === 'blackhole') {
        responseText = "Imagine placing a really heavy bowling ball on a trampoline. The fabric sinks down, right? A black hole is like an incredibly heavy bowling ball in space that creates a 'sink' so deep, not even light can crawl out of it!";
    } else if (type === 'story') {
        responseText = "Unit-7 looked at the rusted flower. It was the only thing in the junkyard with color. He carefully scooped it up with his titanium claw and placed it in his core-chamber. For the first time, his internal temperature felt... warm.";
    } else if (type === 'memory') {
        responseText = "Use the <strong>Method of Loci</strong> (Memory Palace):<br><br>1. Imagine your bedroom.<br>2. Place the items you need to remember in specific spots (e.g., a giant apple on your bed, a historical date painted on your mirror).<br>3. When you need to remember, mentally walk back into the room!";
    }

    typewriterEffect('activity-typing', responseText, 25);
}

// Start
init();
