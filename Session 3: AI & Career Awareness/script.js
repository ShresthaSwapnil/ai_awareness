document.addEventListener('DOMContentLoaded', () => {
    // --- Presentation Engine ---
    const slides = document.querySelectorAll('.slide');
    const totalSlides = slides.length;
    let currentSlide = 0;

    // UI Elements
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const progressBar = document.getElementById('progressBar');
    const slideCounter = document.getElementById('slideCounter');

    // Initialize Presentation
    function updatePresentation() {
        // Update slides visibility
        slides.forEach((slide, index) => {
            if (index === currentSlide) {
                slide.classList.add('active');
            } else {
                slide.classList.remove('active');
            }
        });

        // Update progress bar
        const progress = ((currentSlide) / (totalSlides - 1)) * 100;
        progressBar.style.width = `${progress}%`;

        // Update counter
        slideCounter.textContent = `${currentSlide + 1} / ${totalSlides}`;

        // Disable/Enable buttons
        prevBtn.style.opacity = currentSlide === 0 ? '0.3' : '1';
        prevBtn.style.pointerEvents = currentSlide === 0 ? 'none' : 'auto';
        
        nextBtn.style.opacity = currentSlide === totalSlides - 1 ? '0.3' : '1';
        nextBtn.style.pointerEvents = currentSlide === totalSlides - 1 ? 'none' : 'auto';
    }

    function goToNextSlide() {
        if (currentSlide < totalSlides - 1) {
            currentSlide++;
            updatePresentation();
        }
    }

    function goToPrevSlide() {
        if (currentSlide > 0) {
            currentSlide--;
            updatePresentation();
        }
    }

    // Event Listeners for Navigation
    nextBtn.addEventListener('click', goToNextSlide);
    prevBtn.addEventListener('click', goToPrevSlide);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === ' ') {
            goToNextSlide();
        } else if (e.key === 'ArrowLeft') {
            goToPrevSlide();
        }
    });

    // Initialize first state
    updatePresentation();

    // --- Interactivity Logic ---

    // Generic Choice Reveal Logic (Slide 2 & Slide 11)
    function setupRevealButtons(btnSelector, revealBoxId, textSelector) {
        const buttons = document.querySelectorAll(btnSelector);
        const revealBox = document.getElementById(revealBoxId);
        if(!revealBox) return;
        const revealText = revealBox.querySelector(textSelector);

        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove selected from all
                buttons.forEach(b => b.classList.remove('selected'));
                // Add to clicked
                btn.classList.add('selected');
                
                // Show reveal box
                revealBox.classList.remove('hidden');
                
                // Set text
                revealText.textContent = btn.getAttribute('data-reveal');
            });
        });
    }

    setupRevealButtons('.choice-btn', 'slide2-reveal', '.reveal-text');
    setupRevealButtons('.idea-btn', 'slide11-reveal', '.reveal-text');

    // --- Demo Panel Logic (Slide 9) ---
    const demoTabs = document.querySelectorAll('.demo-tab');
    const demoPanels = document.querySelectorAll('.demo-panel');

    demoTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active from all tabs and panels
            demoTabs.forEach(t => t.classList.remove('active'));
            demoPanels.forEach(p => p.classList.remove('active'));

            // Set active
            tab.classList.add('active');
            const targetId = tab.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // Animate Demo Buttons within panels
    
    // Medical Demo
    const medicalBtn = document.querySelector('#demo-medical .animate-demo-btn');
    const scanContainer = document.querySelector('.scan-container');
    const diagnosisResult = document.querySelector('.diagnosis-result');

    if(medicalBtn) {
        medicalBtn.addEventListener('click', () => {
            medicalBtn.disabled = true;
            medicalBtn.textContent = 'Analyzing...';
            scanContainer.classList.add('scanning');
            diagnosisResult.classList.remove('show');

            setTimeout(() => {
                scanContainer.classList.remove('scanning');
                diagnosisResult.classList.remove('hidden');
                // slight delay to allow display block to apply before transform transition
                setTimeout(() => diagnosisResult.classList.add('show'), 50);
                
                medicalBtn.textContent = 'Analysis Complete';
                medicalBtn.style.background = '#27c93f';
            }, 2000);
        });
    }

    // Art Demo
    const artBtn = document.querySelector('#demo-art .animate-demo-btn');
    const artLoader = document.querySelector('.art-loader');
    const artResult = document.querySelector('.art-result');

    if(artBtn) {
        artBtn.addEventListener('click', () => {
            artBtn.disabled = true;
            artLoader.classList.remove('hidden');
            artResult.classList.add('hidden');

            setTimeout(() => {
                artLoader.classList.add('hidden');
                artResult.classList.remove('hidden');
                artBtn.textContent = 'Art Generated!';
                artBtn.style.background = '#27c93f';
            }, 1500);
        });
    }

    // Coding Demo
    const codeBtn = document.querySelector('#demo-coding .animate-demo-btn');
    const aiSuggestion = document.querySelector('.ai-suggestion');

    if(codeBtn) {
        codeBtn.addEventListener('click', () => {
            codeBtn.disabled = true;
            codeBtn.textContent = 'Thinking...';
            
            setTimeout(() => {
                aiSuggestion.classList.remove('hidden');
                codeBtn.textContent = 'Suggestion Applied';
                codeBtn.style.background = '#27c93f';
            }, 800);
        });
    }

});
