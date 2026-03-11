document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Icons
    lucide.createIcons();
    
    // 2. DOM Elements
    const slidesWrapper = document.getElementById('slidesWrapper');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const currentSlideNumEl = document.getElementById('currentSlideNum');
    const totalSlideNumEl = document.getElementById('totalSlideNum');
    const progressBar = document.getElementById('progressBar');
    
    // 3. State
    let currentSlideIndex = 0;
    let slides = document.querySelectorAll('.slide');
    let totalSlides = slides.length;
    
    // Initial Setup
    if (totalSlides > 0) {
        // Will be called when slides are populated. 
        // Using a function to re-initialize if slides are injected dynamically.
        initPresentation();
    }

    // Export function to global scope so it can be called if HTML is modified dynamically (helpful during dev)
    window.refreshPresentationEngine = () => {
        slides = document.querySelectorAll('.slide');
        totalSlides = slides.length;
        if(currentSlideIndex >= totalSlides) currentSlideIndex = totalSlides - 1;
        initPresentation();
    };

    function initPresentation() {
        totalSlideNumEl.textContent = totalSlides;
        updateView();
    }

    // 4. Core Logic
    function updateView() {
        // Translate Wrapper
        slidesWrapper.style.transform = `translateX(-${currentSlideIndex * 100}vw)`;
        
        // Update Counter
        currentSlideNumEl.textContent = currentSlideIndex + 1;
        
        // Update Progress Bar
        // Cap at 100% just in case
        let progressPercent = 0;
        if (totalSlides > 1) {
            progressPercent = (currentSlideIndex / (totalSlides - 1)) * 100;
        }
        progressBar.style.width = `${progressPercent}%`;
        
        // Update Navigation Button States
        prevBtn.disabled = currentSlideIndex === 0;
        nextBtn.disabled = currentSlideIndex === totalSlides - 1;
        
        // Handle Active Slide Classes & Animations
        slides.forEach((slide, idx) => {
            if (idx === currentSlideIndex) {
                slide.classList.add('active');
                // Optional: Re-trigger CSS animations if needed
                triggerAnimations(slide);
            } else {
                slide.classList.remove('active');
            }
        });
    }

    function triggerAnimations(slideEl) {
        // Find elements with animation classes to restart them if user navigates back and forth
        const animatedElements = slideEl.querySelectorAll('.animate-slide-up, .animate-fade-in');
        animatedElements.forEach(el => {
            el.style.animation = 'none';
            void el.offsetWidth; // trigger reflow
            el.style.animation = null; 
        });
    }

    function goToNextSlide() {
        if (currentSlideIndex < totalSlides - 1) {
            currentSlideIndex++;
            updateView();
        }
    }

    function goToPrevSlide() {
        if (currentSlideIndex > 0) {
            currentSlideIndex--;
            updateView();
        }
    }

    // 5. Event Listeners
    nextBtn.addEventListener('click', goToNextSlide);
    prevBtn.addEventListener('click', goToPrevSlide);

    // Keyboard Navigation
    document.addEventListener('keydown', (e) => {
        // Ignore key presses if user is typing in an input/textarea (for future demo panels)
        if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;

        if (e.key === 'ArrowRight' || e.key === 'Space') {
            goToNextSlide();
            e.preventDefault(); // prevent default scroll on space
        } else if (e.key === 'ArrowLeft') {
            goToPrevSlide();
        }
    });

    // 6. Interactive Modules Logic
    
    // Slide 2: Icebreaker
    const icebreakerBtns = document.querySelectorAll('.icebreaker-btn');
    const icebreakerResult = document.getElementById('icebreakerResult');
    
    icebreakerBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Give clicked visual feedback
            btn.style.background = 'rgba(99, 102, 241, 0.4)';
            btn.style.borderColor = 'var(--accent-primary)';
            btn.innerHTML = btn.innerHTML.replace('lucide-mic', 'lucide-check-circle')
                                         .replace('lucide-youtube', 'lucide-check-circle')
                                         .replace('lucide-camera', 'lucide-check-circle');
            
            // Note: need to re-render icon if lucide was used natively, but since it's already rendered as svg, 
            // the replace string above might not work. Better approach:
            
            // Show result
            setTimeout(() => {
                icebreakerResult.classList.remove('hidden');
                // trigger animation
                icebreakerResult.style.animation = 'none';
                void icebreakerResult.offsetWidth;
                icebreakerResult.style.animation = null;
                icebreakerResult.classList.add('animate-fade-in');
            }, 300);
        });
    });

    // Slide 6: Human vs AI
    const guessCards = document.querySelectorAll('.image-guess-card');
    const guessResult = document.getElementById('guessResult');
    
    guessCards.forEach(card => {
        card.addEventListener('click', () => {
            const isAI = card.getAttribute('data-is-ai') === 'true';
            
            // Reset others
            guessCards.forEach(c => {
                c.style.borderColor = 'rgba(255, 255, 255, 0.05)';
                c.style.opacity = '0.5';
            });
            
            card.style.opacity = '1';
            guessResult.classList.remove('hidden');
            
            if (isAI) {
                card.style.borderColor = 'var(--accent-success)';
                card.style.boxShadow = '0 0 20px rgba(16, 185, 129, 0.5)';
                guessResult.innerHTML = '<i data-lucide="check-circle" class="icon-inline text-green-500"></i> Correct! This image was generated by AI. Look at the unnatural lighting and shiny surfaces.';
                guessResult.style.borderColor = 'var(--accent-success)';
                guessResult.style.color = 'var(--accent-success)';
            } else {
                card.style.borderColor = 'var(--accent-warning)';
                guessResult.innerHTML = '<i data-lucide="x-circle" class="icon-inline"></i> Not quite! That is a real photograph. Try again!';
                guessResult.style.borderColor = 'var(--accent-warning)';
                guessResult.style.color = 'var(--accent-warning)';
            }
            lucide.createIcons();
            
            // Trigger animation
            guessResult.style.animation = 'none';
            void guessResult.offsetWidth;
            guessResult.style.animation = null;
            guessResult.classList.add('animate-fade-in');
        });
    });

    // Slide 9: Image Slider (will be added to DOM shortly)
    // Using event delegation in case it's injected late, but we'll bind it now.
    document.addEventListener('input', (e) => {
        if (e.target.id === 'deepfakeSlider') {
            const fakeImgBlock = document.getElementById('fakeImgBlock');
            if (fakeImgBlock) {
                fakeImgBlock.style.width = `${e.target.value}%`;
            }
        }
    });

    // 7. Quiz Logic (Slide 11)
    const quizData = [
        {
            q: "1. Can AI think exactly like humans?",
            opts: ["Yes, it has its own thoughts", "No, it just recognizes patterns in data", "Yes, it is alive"],
            correct: 1,
            feedback: "Correct! AI doesn't truly 'think' or feel; it uses math to find patterns in data."
        },
        {
            q: "2. Does AI learn from data?",
            opts: ["Yes, it needs many examples to learn", "No, it knows everything automatically", "No, it guesses randomly"],
            correct: 0,
            feedback: "Spot on! AI models are 'trained' using massive amounts of data examples."
        },
        {
            q: "3. Is AI always correct?",
            opts: ["Yes, computers never make mistakes", "No, it can hallucinate or misunderstand", "Only on Tuesdays"],
            correct: 1,
            feedback: "Exactly! AI can confidently give wrong answers or be biased, so always check its work."
        }
    ];
    let currentQuizIndex = 0;
    const quizQuestionEl = document.getElementById('quizQuestion');
    const quizOptionsEl = document.getElementById('quizOptions');
    const quizFeedbackEl = document.getElementById('quizFeedback');
    const quizNextBtn = document.getElementById('quizNextBtn');
    const quizCurrentNumEl = document.getElementById('quizCurrentNum');
    const quizDotsEl = document.getElementById('quizDots');

    function renderQuiz() {
        if(currentQuizIndex >= quizData.length) {
            quizQuestionEl.innerHTML = "<div class='text-center py-6'><i data-lucide='award' style='width:64px;height:64px;' class='text-accent mb-4'></i><br>🎉 Quiz Complete!</div>";
            quizOptionsEl.innerHTML = "<div class='text-center text-xl text-secondary'>Great job reviewing the basic concepts of AI!</div>";
            quizFeedbackEl.classList.add('hidden');
            quizNextBtn.classList.add('hidden');
            lucide.createIcons();
            return;
        }
        
        const qData = quizData[currentQuizIndex];
        // Question text without the index (we show it in the header now)
        quizQuestionEl.textContent = qData.q.split('. ')[1]; 
        quizOptionsEl.innerHTML = '';
        quizFeedbackEl.classList.add('hidden');
        quizNextBtn.classList.add('hidden');
        
        // Update Header
        if (quizCurrentNumEl) quizCurrentNumEl.textContent = currentQuizIndex + 1;
        
        // Render Progress Dots
        if (quizDotsEl) {
            quizDotsEl.innerHTML = '';
            for (let i = 0; i < quizData.length; i++) {
                const dot = document.createElement('div');
                dot.className = `quiz-dot ${i === currentQuizIndex ? 'active' : (i < currentQuizIndex ? 'completed' : '')}`;
                quizDotsEl.appendChild(dot);
            }
        }
        
        const letters = ['A', 'B', 'C', 'D'];
        qData.opts.forEach((opt, idx) => {
            const btn = document.createElement('button');
            btn.className = 'quiz-opt';
            btn.setAttribute('data-letter', letters[idx]);
            btn.innerHTML = `<span>${opt}</span>`;
            btn.onclick = () => handleQuizClick(btn, idx, qData.correct, qData.feedback);
            quizOptionsEl.appendChild(btn);
        });
    }

    function handleQuizClick(btn, selectedIdx, correctIdx, feedbackStr) {
        // Disable all
        const allBtns = quizOptionsEl.querySelectorAll('.quiz-opt');
        allBtns.forEach(b => b.style.pointerEvents = 'none');
        
        if (selectedIdx === correctIdx) {
            btn.classList.add('correct');
            quizFeedbackEl.className = 'quiz-feedback-box font-bold bg-green-900/20 text-accent-success border-accent-success';
            quizFeedbackEl.innerHTML = `<i data-lucide="sparkles"></i> <div>${feedbackStr}</div>`;
        } else {
            btn.classList.add('incorrect');
            allBtns[correctIdx].classList.add('correct'); // reveal correct
            quizFeedbackEl.className = 'quiz-feedback-box font-bold bg-red-900/20 text-red-500 border-red-500';
            quizFeedbackEl.innerHTML = `<i data-lucide="alert-circle"></i> <div>Not quite. The correct answer was <strong>${['A', 'B', 'C'][correctIdx]}</strong>.</div>`;
        }
        
        lucide.createIcons();
        quizFeedbackEl.classList.remove('hidden');
        quizNextBtn.classList.remove('hidden');
    }

    if (quizNextBtn) {
        quizNextBtn.addEventListener('click', () => {
            currentQuizIndex++;
            renderQuiz();
        });
    }
    // init quiz
    if (quizQuestionEl) renderQuiz();


    // 8. Demo Modal System
    const demoModal = document.getElementById('demoModal');
    const demoTitle = document.getElementById('demoTitle');
    const demoPromptText = document.getElementById('demoPromptText');
    const demoTypingIndicator = document.getElementById('demoTypingIndicator');
    const demoOutputContent = document.getElementById('demoOutputContent');
    const demoFollowUp = document.getElementById('demoFollowUp');
    const closeDemoBtn = document.getElementById('closeDemoBtn');
    
    function openDemoModal(title, prompt, responseHtml, delay = 1500, followUpHtml = null) {
        demoTitle.textContent = title;
        demoPromptText.textContent = prompt;
        demoOutputContent.innerHTML = '';
        demoFollowUp.classList.add('hidden');
        demoFollowUp.innerHTML = '';
        
        demoModal.classList.remove('hidden');
        demoTypingIndicator.classList.remove('hidden');
        
        // Simulate thinking delay
        setTimeout(() => {
            demoTypingIndicator.classList.add('hidden');
            demoOutputContent.innerHTML = responseHtml;
            demoOutputContent.classList.add('animate-fade-in');
            
            if (followUpHtml) {
                setTimeout(() => {
                    demoFollowUp.innerHTML = followUpHtml;
                    demoFollowUp.classList.remove('hidden');
                    demoFollowUp.classList.add('animate-slide-up');
                }, 1000);
            }
        }, delay);
    }

    if (closeDemoBtn) {
        closeDemoBtn.addEventListener('click', () => {
            demoModal.classList.add('hidden');
        });
    }
    
    
    // Wire up Slide 7 Chatbot Trigger
    const btnDemoChatbot = document.getElementById('btnDemoChatbot');
    if (btnDemoChatbot) {
        btnDemoChatbot.addEventListener('click', () => {
            openDemoModal(
                "AI Chatbot",
                "Explain photosynthesis for a 13 year old.",
                "<p><strong>Photosynthesis</strong> is basically how plants make their own food! 🌱</p><p class='mt-2'>Unlike us, plants can't eat burgers. Instead, they use sunlight ☀️, water 💧, and carbon dioxide from the air 💨 to create sugars for energy. As a bonus, they release oxygen for us to breathe!</p>",
                2000,
                "🤔 Would this help you study faster?"
            );
        });
    }

    // Wire up Slide 7 Image Gen Trigger
    const btnDemoImage = document.getElementById('btnDemoImage');
    if (btnDemoImage) {
        btnDemoImage.addEventListener('click', () => {
            openDemoModal(
                "AI Image Generator",
                "A futuristic glowing artificial intelligence brain, vivid neon colors, 4k.",
                "<div class='text-center'><img src='assets/ai_brain_network.png' class='generated-demo-img' alt='Generated AI Brain'></div>",
                3000,
                "✨ Tools like DALL-E and Midjourney can create incredible images from text!"
            );
        });
    }

});
