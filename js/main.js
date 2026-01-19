/* =============================================
   HYDRO-GEN: Main JavaScript
   Interactive Elements & Animations
   ============================================= */

// DOM Ready
document.addEventListener('DOMContentLoaded', function() {
    initAnimations();
    initMobileNav();
    initParticles();
    
    // Page-specific initializations
    if (document.getElementById('fuel-cell-diagram')) {
        initFuelCellDiagram();
    }
    
    if (document.getElementById('boyles-calculator')) {
        initBoylesCalculator();
    }
});

// =============================================
// SCROLL ANIMATIONS
// =============================================
function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe all animated elements
    document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right').forEach(el => {
        observer.observe(el);
    });
}

// =============================================
// MOBILE NAVIGATION
// =============================================
function initMobileNav() {
    const mobileToggle = document.getElementById('mobile-nav-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileToggle && mobileMenu) {
        mobileToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            mobileToggle.setAttribute('aria-expanded', 
                mobileMenu.classList.contains('hidden') ? 'false' : 'true'
            );
        });
    }
}

// =============================================
// PARTICLE BACKGROUND
// =============================================
function initParticles() {
    const container = document.querySelector('.particles');
    if (!container) return;
    
    const particleCount = 20;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (15 + Math.random() * 10) + 's';
        
        // Randomize color between blue and green
        if (Math.random() > 0.5) {
            particle.style.background = '#39ff14';
        }
        
        container.appendChild(particle);
    }
}

// =============================================
// PEM FUEL CELL INTERACTIVE DIAGRAM
// =============================================
function initFuelCellDiagram() {
    const anodeBtn = document.getElementById('anode-btn');
    const cathodeBtn = document.getElementById('cathode-btn');
    const infoPanel = document.getElementById('diagram-info');
    const infoTitle = document.getElementById('info-title');
    const infoContent = document.getElementById('info-content');
    
    const anodeInfo = {
        title: 'Anode — Oxidation (LEO: Loss of Electrons)',
        content: `
            <p class="mb-2">At the anode, hydrogen gas (H₂) enters and encounters a platinum catalyst. The catalyst lowers the activation energy needed to break the H–H bond.</p>
            <div class="formula mt-3 mb-3">
                <strong>Half-Reaction:</strong><br>
                2H₂ → 4H⁺ + 4e⁻
            </div>
            <p>The hydrogen atoms <span class="text-blue">lose electrons</span> (oxidation). The protons (H⁺) pass through the proton exchange membrane, while the electrons are forced to travel through an external circuit, generating electric current.</p>
        `
    };
    
    const cathodeInfo = {
        title: 'Cathode — Reduction (GER: Gain of Electrons)',
        content: `
            <p class="mb-2">At the cathode, oxygen gas (O₂) enters from the air. The electrons that traveled through the external circuit arrive here.</p>
            <div class="formula mt-3 mb-3">
                <strong>Half-Reaction:</strong><br>
                O₂ + 4H⁺ + 4e⁻ → 2H₂O
            </div>
            <p>The oxygen atoms <span class="text-green">gain electrons</span> (reduction). Combined with the protons that passed through the membrane, they form water (H₂O) — the only by-product of the reaction!</p>
        `
    };
    
    function showInfo(info) {
        infoTitle.textContent = info.title;
        infoContent.innerHTML = info.content;
        infoPanel.classList.add('active');
    }
    
    if (anodeBtn) {
        anodeBtn.addEventListener('click', () => showInfo(anodeInfo));
    }
    
    if (cathodeBtn) {
        cathodeBtn.addEventListener('click', () => showInfo(cathodeInfo));
    }
    
    // SVG clickable areas
    const anodeSvg = document.getElementById('anode-area');
    const cathodeSvg = document.getElementById('cathode-area');
    
    if (anodeSvg) {
        anodeSvg.addEventListener('click', () => showInfo(anodeInfo));
    }
    
    if (cathodeSvg) {
        cathodeSvg.addEventListener('click', () => showInfo(cathodeInfo));
    }
}

// =============================================
// BOYLE'S LAW CALCULATOR
// =============================================
function initBoylesCalculator() {
    const form = document.getElementById('boyles-calculator');
    const volumeInput = document.getElementById('initial-volume');
    const outputContainer = document.getElementById('calculator-output');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        calculatePressure();
    });
    
    volumeInput.addEventListener('input', function() {
        if (this.value) {
            calculatePressure();
        } else {
            outputContainer.innerHTML = '';
        }
    });
    
    function calculatePressure() {
        const V1 = parseFloat(volumeInput.value);
        
        if (isNaN(V1) || V1 <= 0) {
            outputContainer.innerHTML = `
                <div class="text-red-400">Please enter a valid positive volume.</div>
            `;
            return;
        }
        
        // Constants
        const P1 = 1; // 1 atm at STP (or 101.325 kPa)
        const P2 = 700; // 700 bar target pressure for H2 fuel tanks
        const P2_atm = 700 * 0.986923; // Convert bar to atm ≈ 690.85 atm
        
        // Boyle's Law: P1 * V1 = P2 * V2
        // Solving for V2: V2 = (P1 * V1) / P2
        const V2 = (P1 * V1) / P2_atm;
        
        // For display, we'll show: given V1 at STP, what's the compression ratio?
        // And what final volume fits in the tank
        
        outputContainer.innerHTML = `
            <div class="step">
                <div class="step-label">Step 1: Identify Known Values</div>
                <div class="step-value">
                    P₁ = 1 atm (at STP)<br>
                    V₁ = ${V1.toFixed(2)} L<br>
                    P₂ = 700 bar ≈ 690.85 atm
                </div>
            </div>
            
            <div class="step">
                <div class="step-label">Step 2: Apply Boyle's Law</div>
                <div class="step-value">P₁V₁ = P₂V₂</div>
            </div>
            
            <div class="step">
                <div class="step-label">Step 3: Solve for V₂</div>
                <div class="step-value">
                    V₂ = P₁V₁ / P₂<br>
                    V₂ = (1 atm × ${V1.toFixed(2)} L) / 690.85 atm
                </div>
            </div>
            
            <div class="step">
                <div class="step-label">Step 4: Calculate Final Volume</div>
                <div class="step-value text-green">V₂ = ${V2.toFixed(4)} L</div>
            </div>
            
            <div class="step" style="border-bottom: none; background: rgba(0, 212, 255, 0.1); margin: 1rem -1.5rem -1.5rem; padding: 1.5rem; border-radius: 0 0 0.5rem 0.5rem;">
                <div class="step-label">Interpretation</div>
                <div class="step-value">
                    At 700 bar (standard H₂ fuel tank pressure), ${V1.toFixed(2)} L of hydrogen at STP compresses to just <strong class="text-blue">${V2.toFixed(4)} L</strong>.<br><br>
                    <span class="text-secondary">Compression ratio: ${(V1/V2).toFixed(0)}:1</span>
                </div>
            </div>
        `;
    }
}

// =============================================
// UTILITY FUNCTIONS
// =============================================

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
