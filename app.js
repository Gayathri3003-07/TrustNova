// TrustNova AI & Security Platform Logic
document.addEventListener('DOMContentLoaded', () => {
    initCanvasParticles();
    initScrollReveal();
    initCounters();
    initLiveFeed();
    initChatbot();
    initCharts();
    initMobileMenu();
    initHeaderScroll();
});
/* =========================================================================
   1. Canvas Particle System
   ========================================================================= */
function initCanvasParticles() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    const maxParticles = 65;
    
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.45;
            this.vy = (Math.random() - 0.5) * 0.45;
            this.radius = Math.random() * 2 + 1;
            this.color = Math.random() > 0.6 ? '#8a2be2' : '#00f2fe';
        }
        
        update() {
            this.x += this.vx;
            this.y += this.vy;
            
            if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
            if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;
        }
        
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.shadowBlur = 10;
            ctx.shadowColor = this.color;
            ctx.fill();
            ctx.shadowBlur = 0; // reset
        }
    }
    
    for (let i = 0; i < maxParticles; i++) {
        particles.push(new Particle());
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw connections
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();
            
            for (let j = i + 1; j < particles.length; j++) {
                const dist = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
                if (dist < 120) {
                    const alpha = (120 - dist) / 120 * 0.12;
                    ctx.strokeStyle = `rgba(0, 242, 254, ${alpha})`;
                    ctx.lineWidth = 0.8;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animate);
    }
    animate();
}
/* =========================================================================
   2. Scroll Reveal Effects
   ========================================================================= */
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });
    
    reveals.forEach(el => observer.observe(el));
}
/* =========================================================================
   3. Counter Animations
   ========================================================================= */
function initCounters() {
    const counters = document.querySelectorAll('.counter-val');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseFloat(entry.target.getAttribute('data-target'));
                const duration = 2000; // ms
                const start = 0;
                const startTime = performance.now();
                
                function updateCounter(currentTime) {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    
                    // easeOutQuart
                    const easeProgress = 1 - Math.pow(1 - progress, 4);
                    let currentVal = start + (target - start) * easeProgress;
                    
                    if (target % 1 !== 0) {
                        entry.target.innerText = currentVal.toFixed(1);
                    } else {
                        entry.target.innerText = Math.floor(currentVal).toLocaleString();
                    }
                    
                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    } else {
                        entry.target.innerText = target.toLocaleString();
                    }
                }
                
                requestAnimationFrame(updateCounter);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => counterObserver.observe(counter));
}
/* =========================================================================
   4. Live Fraud Threat Feed
   ========================================================================= */
function initLiveFeed() {
    const feedContainer = document.getElementById('live-feed-container');
    if (!feedContainer) return;
    
    const ips = ['192.168.42.115', '45.89.231.12', '185.220.101.5', '103.245.76.192', '82.165.12.94', '201.88.45.109', '14.139.122.5'];
    const locations = ['London, UK', 'Frankfurt, DE', 'Shenzhen, CN', 'Moscow, RU', 'New York, US', 'Sao Paulo, BR', 'Mumbai, IN'];
    const banks = ['ApexCredit', 'SwiftTrust Corp', 'NovaPay Inc', 'Meridian Mutual', 'NovaSphere Wallet'];
    
    const threatTypes = [
        {
            type: 'critical',
            badge: 'BLOCKED',
            desc: 'Cross-border account takeover attempt.',
            action: 'Instantly Blocked via Smart Lockout API'
        },
        {
            type: 'warning',
            badge: 'FLAGGED',
            desc: 'Unusual rapid-fire high-frequency payment requests.',
            action: 'Escalated to 2-Factor Biometric Verification'
        },
        {
            type: 'secure',
            badge: 'SECURED',
            desc: 'Standard commercial transaction verified.',
            action: 'Authorized with 0.02s latency'
        },
        {
            type: 'critical',
            badge: 'BLOCKED',
            desc: 'Synthetic identity registration attempt.',
            action: 'Terminated at verification boundary'
        },
        {
            type: 'warning',
            badge: 'FLAGGED',
            desc: 'Anomalous merchant category mismatch.',
            action: 'Step-up challenge sent'
        }
    ];
    function createFeedItem() {
        const randomIP = ips[Math.floor(Math.random() * ips.length)];
        const randomLoc = locations[Math.floor(Math.random() * locations.length)];
        const randomBank = banks[Math.floor(Math.random() * banks.length)];
        const threat = threatTypes[Math.floor(Math.random() * threatTypes.length)];
        
        const timestamp = new Date().toLocaleTimeString();
        
        const item = document.createElement('div');
        item.className = `feed-item ${threat.type}`;
        
        item.innerHTML = `
            <div class="feed-details">
                <div class="feed-meta">${timestamp} | ${randomBank} (${randomIP})</div>
                <div class="feed-desc">${threat.desc} - <strong>${randomLoc}</strong></div>
                <div style="font-size:0.75rem; color:var(--primary); margin-top:2px;">Action: ${threat.action}</div>
            </div>
            <span class="feed-badge">${threat.badge}</span>
        `;
        
        feedContainer.prepend(item);
        
        const items = feedContainer.querySelectorAll('.feed-item');
        if (items.length > 5) {
            items[items.length - 1].remove();
        }
    }
    
    // Seed initial items
    for (let i = 0; i < 4; i++) {
        createFeedItem();
    }
    
    // Periodically add new item
    setInterval(createFeedItem, 3500);
}
/* =========================================================================
   5. Interactive AI Chatbot Simulation
   ========================================================================= */
function initChatbot() {
    const chatMessages = document.getElementById('chat-messages');
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.getElementById('chat-send-btn');
    const suggestions = document.querySelectorAll('.suggest-btn');
    
    if (!chatMessages) return;
    
    const botReplies = {
        'default': "I am TrustNova's Neural Intelligence Copilot. How can I assist with your transaction monitoring today?",
        'fraud': "TrustNova intercepts fraud using Predictive Risk Scoring and Adaptive Graph Networks. We analyze transaction graphs, device footprints, and geolocation data in <10ms to assign an instant risk rating, stopping 99.8% of fraudulent settlement attempts.",
        'biometric': "When our AI engine flags a transaction score above 75%, it automatically invokes Step-Up Biometrics. We trigger a cryptographically secured biometric proof (FaceID/Fingerprint) from the user's registered physical device before release.",
        'compliance': "Yes, TrustNova fully complies with PCI-DSS Level 1, PSD2 Strong Customer Authentication (SCA), GDPR, and SOC2 Type II security guidelines, guaranteeing institutional-grade compliance for banking clients.",
        'latency': "The TrustNova decision engine evaluates payments globally with a median transaction analysis latency of just 0.02 seconds (20 milliseconds), causing zero friction to standard user checkouts.",
        'investor': "TrustNova represents a massive market opportunity in the $32B fintech security sector. Backed by compound annual growth rate projections of 42%, we offer robust enterprise API licensing models and secure long-term revenue curves."
    };
    
    function addMessage(text, isUser = false) {
        const msg = document.createElement('div');
        msg.className = `chat-message ${isUser ? 'user' : 'bot'}`;
        msg.innerText = text;
        chatMessages.appendChild(msg);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    function handleBotReply(key) {
        // Typing effect simulation
        const typingIndicator = document.createElement('div');
        typingIndicator.className = 'chat-message bot typing-indicator';
        typingIndicator.innerHTML = '<span style="animation: pulse 1s infinite">AI is analyzing...</span>';
        chatMessages.appendChild(typingIndicator);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        setTimeout(() => {
            typingIndicator.remove();
            const response = botReplies[key] || botReplies['default'];
            addMessage(response);
        }, 1200);
    }
    
    function handleUserSend() {
        const query = chatInput.value.trim().toLowerCase();
        if (!query) return;
        
        addMessage(chatInput.value, true);
        chatInput.value = '';
        
        let match = 'default';
        if (query.includes('fraud') || query.includes('detect') || query.includes('prevent')) match = 'fraud';
        else if (query.includes('biometric') || query.includes('secure') || query.includes('verify')) match = 'biometric';
        else if (query.includes('comply') || query.includes('compliance') || query.includes('standard')) match = 'compliance';
        else if (query.includes('speed') || query.includes('latency') || query.includes('fast')) match = 'latency';
        else if (query.includes('invest') || query.includes('market') || query.includes('business')) match = 'investor';
        
        handleBotReply(match);
    }
    
    sendBtn.addEventListener('click', handleUserSend);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleUserSend();
    });
    
    suggestions.forEach(btn => {
        btn.addEventListener('click', () => {
            const queryText = btn.innerText;
            const queryKey = btn.getAttribute('data-query');
            addMessage(queryText, true);
            handleBotReply(queryKey);
        });
    });
}
/* =========================================================================
   6. Chart.js Dashboard & Analytics Setup
   ========================================================================= */
function initCharts() {
    if (typeof Chart === 'undefined') return;
    
    // Set global default styles for Chart.js
    Chart.defaults.color = '#8e90a6';
    Chart.defaults.font.family = "'Inter', sans-serif";
    
    // 1. Weekly Transaction Analysis Line Chart
    const weeklyCtx = document.getElementById('weeklyChart');
    if (weeklyCtx) {
        new Chart(weeklyCtx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [
                    {
                        label: 'Total Volume ($k)',
                        data: [250, 310, 480, 420, 590, 680, 720],
                        borderColor: '#00f2fe',
                        borderWidth: 2,
                        backgroundColor: 'rgba(0, 242, 254, 0.1)',
                        fill: true,
                        tension: 0.4
                    },
                    {
                        label: 'Threats Intercepted (x10)',
                        data: [12, 18, 45, 30, 65, 88, 70],
                        borderColor: '#ff2a5f',
                        borderWidth: 2,
                        backgroundColor: 'rgba(255, 42, 95, 0.05)',
                        fill: false,
                        tension: 0.4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'top', labels: { boxWidth: 12 } }
                },
                scales: {
                    x: { grid: { color: 'rgba(255, 255, 255, 0.05)' } },
                    y: { grid: { color: 'rgba(255, 255, 255, 0.05)' } }
                }
            }
        });
    }
    // 2. Risk Distribution Doughnut Chart
    const riskCtx = document.getElementById('riskChart');
    if (riskCtx) {
        new Chart(riskCtx, {
            type: 'doughnut',
            data: {
                labels: ['Low Risk', 'Elevated', 'High Threat'],
                datasets: [{
                    data: [84, 12, 4],
                    backgroundColor: [
                        'rgba(0, 255, 102, 0.75)',
                        'rgba(255, 204, 0, 0.75)',
                        'rgba(255, 42, 95, 0.75)'
                    ],
                    borderColor: '#090915',
                    borderWidth: 3
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom', labels: { boxWidth: 12 } }
                },
                cutout: '70%'
            }
        });
    }
    // 3. Fraud Trend Analysis Bar Chart (Analytics Section)
    const trendCtx = document.getElementById('trendChart');
    if (trendCtx) {
        new Chart(trendCtx, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [
                    {
                        label: 'Legacy Detection Rate (%)',
                        data: [72, 74, 73, 75, 74, 76],
                        backgroundColor: 'rgba(138, 43, 226, 0.35)',
                        borderColor: '#8a2be2',
                        borderWidth: 1
                    },
                    {
                        label: 'TrustNova AI Accuracy (%)',
                        data: [98.2, 99.1, 99.4, 99.6, 99.8, 99.8],
                        backgroundColor: 'rgba(0, 242, 254, 0.65)',
                        borderColor: '#00f2fe',
                        borderWidth: 1
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'top', labels: { boxWidth: 12 } }
                },
                scales: {
                    x: { grid: { color: 'rgba(255, 255, 255, 0.05)' } },
                    y: { 
                        min: 60,
                        max: 100,
                        grid: { color: 'rgba(255, 255, 255, 0.05)' } 
                    }
                }
            }
        });
    }
    // 4. Revenue Projections Line Chart (Investor Section)
    const revenueCtx = document.getElementById('revenueChart');
    if (revenueCtx) {
        new Chart(revenueCtx, {
            type: 'line',
            data: {
                labels: ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
                datasets: [{
                    label: 'Projected Revenue ($ Millions)',
                    data: [2.1, 5.5, 12.8, 28.5, 60.2],
                    borderColor: '#8a2be2',
                    borderWidth: 3,
                    backgroundColor: 'rgba(138, 43, 226, 0.15)',
                    fill: true,
                    tension: 0.35
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    x: { grid: { color: 'rgba(255, 255, 255, 0.05)' } },
                    y: { grid: { color: 'rgba(255, 255, 255, 0.05)' } }
                }
            }
        });
    }
}
/* =========================================================================
   7. Mobile Navigation toggler
   ========================================================================= */
function initMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    
    if (!menuToggle || !navLinks) return;
    
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
        
        // Animated hamburger toggle effect
        const spans = menuToggle.querySelectorAll('span');
        spans[0].style.transform = navLinks.classList.contains('open') ? 'rotate(45deg) translate(5px, 5px)' : 'none';
        spans[1].style.opacity = navLinks.classList.contains('open') ? '0' : '1';
        spans[2].style.transform = navLinks.classList.contains('open') ? 'rotate(-45deg) translate(5px, -5px)' : 'none';
    });
    
    // Close mobile menu when nav link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            const spans = menuToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    });
}
/* =========================================================================
   8. Header Scroll Class Toggling
   ========================================================================= */
function initHeaderScroll() {
    const header = document.querySelector('header');
    if (!header) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}
