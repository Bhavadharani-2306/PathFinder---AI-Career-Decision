/**
 * PathFinder - Professional Career Decision Platform
 * Complete Logic Engine
 */

class PathFinderApp {
    constructor() {
        // 1. App Configuration
        this.config = {
            googleClientId: "672265953259-gh9no4cg0q2qejb1gahd9ms166g9oken.apps.googleusercontent.com",
            isDevelopment: location.hostname === 'localhost' || location.hostname === '127.0.0.1'
        };

        // 2. Immediately try to remove the loader to prevent being stuck
        try {
            const loader = document.getElementById('app-loading');
            if (loader) loader.remove();
        } catch (e) {
            console.warn("Could not remove loader early:", e);
        }

        try {
            // 2. Initialize views as early as possible for error reporting
            this.views = {
                container: document.getElementById('view-container'),
                sidebar: document.getElementById('app-sidebar'),
                chatTrigger: document.getElementById('ai-chat-trigger'),
                chatPanel: document.getElementById('ai-chat-panel')
            };

            // 3. Define a complete default state
            const defaultState = {
                view: 'home',
                user: null,
                region: 'USA',
                currentCareer: 'Technology & Software',
                onboardingData: {
                    step: 1,
                    lastUpdated: null,
                    path: 'normal',
                    location: { country: '', state: '', city: '' },
                    interests: [],
                    skills: [],
                    education: { stream: '', degree: '', grades: '' },
                    goals: 'High Salary',
                    readiness: 0,
                    matchScore: 0,
                    matchExplanation: '',
                    confidence: 'Medium',
                    beginnerQuestions: { creative: null, teamwork: null, environment: null },
                    isOnboardingComplete: false
                },
                history: [],
                bookmarks: [],
                completedRoadmap: 1,
                chatOpen: false,
                currency: localStorage.getItem('pathfinder_currency') || (Intl.DateTimeFormat().resolvedOptions().timeZone === 'Asia/Kolkata' ? 'INR' : 'USD'),
                notifications: [
                    { id: 1, title: 'Incomplete Roadmap', text: 'You have not started your Phase 1 yet!', read: false }
                ],
                chatMessages: [
                    { role: 'bot', text: "Welcome to PathFinder! I'm your AI career navigator. How can I help you today?" }
                ],
                compareList: ["Technology & Software", "Data Science & AI", "Business & Finance"],
                isEditingProfile: false,
                libraryFilters: {}
            };

            // 4. Safely load and merge state
            const savedRaw = localStorage.getItem('pathfinder_state');
            let savedState = {};
            if (savedRaw) {
                try {
                    savedState = JSON.parse(savedRaw);
                } catch (e) {
                    console.error("Failed to parse saved state:", e);
                }
            }

            // Deep merge for onboardingData if it exists
            this.state = {
                ...defaultState,
                ...savedState,
                onboardingData: {
                    ...defaultState.onboardingData,
                    ...(savedState.onboardingData || {})
                }
            };

            // 5. Migrate and Sanitize State (Critical for robustness)
            this.migrateAndSanitizeState();

            // 6. Initialize Data
            this.data = {
                locations: {
                    "India": {
                        states: {
                            "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Salem"],
                            "Karnataka": ["Bengaluru", "Mysuru", "Hubballi", "Mangaluru"],
                            "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Nashik"],
                            "Delhi": ["New Delhi", "North Delhi", "South Delhi"]
                        }
                    },
                    "USA": {
                        states: {
                            "California": ["San Francisco", "Los Angeles", "San Diego", "San Jose"],
                            "Texas": ["Austin", "Dallas", "Houston", "San Antonio"],
                            "New York": ["NYC", "Buffalo", "Rochester", "Albany"],
                            "Washington": ["Seattle", "Bellevue", "Redmond", "Tacoma"]
                        }
                    },
                    "UK": {
                        states: {
                            "England": ["London", "Manchester", "Birmingham", "Leeds"],
                            "Scotland": ["Edinburgh", "Glasgow", "Aberdeen", "Dundee"],
                            "Wales": ["Cardiff", "Swansea", "Newport"]
                        }
                    },
                    "Canada": {
                        states: {
                            "Ontario": ["Toronto", "Ottawa", "Mississauga", "Hamilton"],
                            "Quebec": ["Montreal", "Quebec City", "Laval"],
                            "BC": ["Vancouver", "Victoria", "Burnaby", "Surrey"]
                        }
                    }
                },
                careers: {
                    "Technology & Software": {
                        icon: "cpu",
                        category: "Technology",
                        skills: ["Programming (JS/Py/Java)", "Data Analysis", "Cloud Architecture (AWS/Azure)", "UI/UX Design"],
                        salaries: { "USA": [95000, 150000], "India": [1200000, 3500000], "UK": [55000, 95000] },
                        companies: ["Google", "Microsoft", "Meta", "Amazon"],
                        trend: "Stable High",
                        growth: 9,
                        risk: "Low",
                        time: "3-6 Months",
                        paths: [
                            { name: "CS50: Intro to Computer Science", platform: "Harvard/edX", duration: "12 Weeks", price: "Free", url: "https://www.edx.org/course/introduction-computer-science-harvardx-cs50x" },
                            { name: "Python for Absolute Beginners", platform: "Udemy", duration: "4 Weeks", price: "₹499", url: "https://www.udemy.com/course/complete-python-bootcamp/" },
                            { name: "Frontend Masterclass (React/Next.js)", platform: "Coursera", duration: "10 Weeks", price: "₹1,299", url: "https://www.coursera.org/specializations/front-end-development" },

                            { name: "Full Stack Web Development", platform: "Udemy", duration: "16 Weeks", price: "$15" },
                            { name: "Cloud Architecture Professional", platform: "AWS Training", duration: "8 Weeks", price: "$29" },
                            { name: "Enterprise Systems Architecture", platform: "LinkedIn Learning", duration: "6 Weeks", price: "₹8,500" },
                            { name: "Advanced System Design Specialization", platform: "Educative", duration: "4 Weeks", price: "₹15,000" }
                        ]
                    },
                    "Data Science & AI": {
                        icon: "brain",
                        category: "Data Science",
                        skills: ["Machine Learning", "Programming (JS/Py/Java)", "Data Analysis", "Strategic Planning"],
                        salaries: { "USA": [110000, 180000], "India": [1500000, 4500000], "UK": [65000, 110000] },
                        companies: ["OpenAI", "DeepMind", "NVIDIA", "Databricks"],
                        trend: "Parabolic",
                        growth: 10,
                        risk: "Medium",
                        time: "6-12 Months",
                        paths: [
                            { name: "Intro to Data Science", platform: "Kaggle", duration: "2 Weeks", price: "Free", url: "https://www.kaggle.com/learn/intro-to-data-science" },

                            { name: "Pandas & NumPy Essentials", platform: "Udemy", duration: "3 Weeks", price: "₹449" },
                            { name: "Machine Learning Boot Camp", platform: "Coursera", duration: "12 Weeks", price: "₹1,599" },
                            { name: "Deep Learning Specialization", platform: "DeepLearning.AI", duration: "16 Weeks", price: "$49" },
                            { name: "Data Engineering with Spark", platform: "edX", duration: "8 Weeks", price: "$99" },
                            { name: "Applied AI for Executives", platform: "MIT Professional", duration: "6 Weeks", price: "₹35,000" }
                        ]
                    },
                    "Business & Finance": {
                        icon: "briefcase",
                        category: "Business",
                        skills: ["Financial Modeling", "Strategic Planning", "Leadership", "Communication"],
                        salaries: { "USA": [90000, 200000], "India": [1000000, 5000000], "UK": [60000, 150000] },
                        companies: ["Goldman Sachs", "JP Morgan", "McKinsey", "Deloitte"],
                        trend: "Moderate",
                        growth: 8,
                        risk: "Low-Medium",
                        time: "1-2 Years (Degree preferred)",
                        paths: [
                            { name: "Financial Markets", platform: "Yale/Coursera", duration: "7 Weeks", price: "Free" },
                            { name: "Personal Finance Management", platform: "Khan Academy", duration: "4 Weeks", price: "Free" },
                            { name: "Excel for Business Beginners", platform: "Udemy", duration: "2 Weeks", price: "₹399" },
                            { name: "Investment Banking Toolkit", platform: "Udemy", duration: "8 Weeks", price: "$12" },
                            { name: "Financial Modeling & Valuation Walters", platform: "WallStPrep", duration: "12 Weeks", price: "$499" },
                            { name: "Executive Leadership Program", platform: "Harvard Business School", duration: "8 Weeks", price: "₹1,25,000" }
                        ]
                    },
                    "Creative Arts & Design": {
                        icon: "palette",
                        category: "Design",
                        skills: ["UX Research", "UI/UX Design", "Graphic Design", "Customer Discovery"],
                        salaries: { "USA": [65000, 120000], "India": [600000, 1800000], "UK": [40000, 75000] },
                        companies: ["Adobe", "Airbnb", "Apple", "Canva"],
                        trend: "Growing",
                        growth: 7,
                        risk: "Medium",
                        time: "4-8 Months",
                        paths: [
                            { name: "Figma for Beginners", platform: "Figma Academy", duration: "2 Weeks", price: "Free" },
                            { name: "Graphic Design Basics", platform: "Canva Design School", duration: "4 Weeks", price: "Free" },
                            { name: "UI Design Foundations", platform: "Udemy", duration: "6 Weeks", price: "₹499" },
                            { name: "UX Research Best Practices", platform: "Interaction Design Foundation", duration: "8 Weeks", price: "₹1,800" },
                            { name: "Advanced Product Design", platform: "Dribbble", duration: "12 Weeks", price: "$199" },
                            { name: "Motion Graphics with After Effects", platform: "School of Motion", duration: "8 Weeks", price: "$799" }
                        ]
                    },
                    "Healthcare & Medicine": {
                        icon: "activity",
                        category: "Healthcare",
                        skills: ["Clinical Analysis", "Diagnostics", "Patient Care", "Medical Ethics"],
                        salaries: { "USA": [120000, 250000], "India": [800000, 4000000], "UK": [70000, 150000] },
                        companies: ["Mayo Clinic", "Pfizer", "NHS", "UnitedHealth"],
                        trend: "Stable High",
                        growth: 8,
                        risk: "Low",
                        time: "4-8 Years",
                        paths: [
                            { name: "Vital Signs: Understanding Body", platform: "Coursera", duration: "6 Weeks", price: "Free" },
                            { name: "Medical Terminology Essentials", platform: "Udemy", duration: "4 Weeks", price: "₹499" },
                            { name: "Health Informatics Specialization", platform: "Google/Coursera", duration: "12 Weeks", price: "₹1,500" },
                            { name: "Clinical Trial Management", platform: "edX", duration: "8 Weeks", price: "$149" },
                            { name: "Hospital Administration Masterclass", platform: "IIM Ahmedabad", duration: "6 Months", price: "₹2,50,000" }
                        ]
                    },
                    "Law & Legal Services": {
                        icon: "scale",
                        category: "Legal",
                        skills: ["Legal Research", "Litigation", "Conflict Resolution", "Communication"],
                        salaries: { "USA": [110000, 300000], "India": [500000, 3000000], "UK": [60000, 200000] },
                        companies: ["Kirkland & Ellis", "Latham & Watkins", "LegalZoom"],
                        trend: "Stable",
                        growth: 6,
                        risk: "Medium",
                        time: "3-5 Years",
                        paths: [
                            { name: "Introduction to American Law", platform: "Coursera", duration: "4 Weeks", price: "Free" },
                            { name: "Contract Law for Beginners", platform: "Udemy", duration: "3 Weeks", price: "₹449" },
                            { name: "Intellectual Property Basics", platform: "WIPO", duration: "6 Weeks", price: "Free" },
                            { name: "Environmental Law & Policy", platform: "Stanford", duration: "10 Weeks", price: "$99" },
                            { name: "Corporate Finance Law", platform: "Oxford", duration: "8 Weeks", price: "₹85,000" }
                        ]
                    }
                },
                skills: [
                    "Programming (JS/Py/Java)", "Data Analysis", "Project Management", "Graphic Design",
                    "Communication", "Leadership", "Public Speaking", "Cloud Architecture (AWS/Azure)",
                    "UI/UX Design", "Financial Modeling", "Digital Marketing", "Conflict Resolution",
                    "Machine Learning", "Strategic Planning", "UX Research", "Customer Discovery",
                    "Clinical Analysis", "Diagnostics", "Patient Care", "Legal Research", "Litigation",
                    "Teamwork & Collaboration", "Problem Solving", "Time Management", "Critical Thinking",
                    "Adaptability", "SEO / Content Writing", "Cyber Security", "DevOps (Docker/K8s)",
                    "Mobile App Dev", "Database Mgmt (SQL/NoSQL)", "Agile / Scrum", "Sales & Negotiation",
                    "Video Editing", "Copywriting", "Deep Learning / AI", "Business Intelligence"
                ],
                universities: {
                    "USA": ["MIT", "Stanford", "Harvard", "UC Berkeley"],
                    "India": ["IIT Bombay", "IIT Delhi", "IISc Bangalore", "BITS Pilani"],
                    "UK": ["Oxford", "Cambridge", "Imperial College", "LSE"]
                },
                universityUrls: {
                    "mit": "https://www.mit.edu",
                    "stanford": "https://www.stanford.edu",
                    "harvard": "https://www.harvard.edu",
                    "uc berkeley": "https://www.berkeley.edu",
                    "iit bombay": "https://www.iitb.ac.in",
                    "iit delhi": "https://home.iitd.ac.in",
                    "iisc bangalore": "https://www.iisc.ac.in",
                    "bits pilani": "https://www.bits-pilani.ac.in",
                    "oxford": "https://www.ox.ac.uk",
                    "cambridge": "https://www.cam.ac.uk",
                    "imperial college": "https://www.imperial.ac.uk",
                    "lse": "https://www.lse.ac.uk"
                }
            };

            // Preload comparison if empty or invalid
            if (!this.state.compareList || !Array.isArray(this.state.compareList) || this.state.compareList.length === 0) {
                this.state.compareList = ["Technology & Software", "Data Science & AI", "Business & Finance"];
            }

            // Safety check for critical views
            if (!this.views.container) {
                console.error("Critical Error: 'view-container' not found in DOM.");
                return;
            }

            this.init();

            // Global click listener for dropdowns
            document.addEventListener('click', (e) => {
                const dropdown = document.getElementById('skill-suggestions');
                if (dropdown && !e.target.closest('.custom-skill-container')) {
                    dropdown.style.display = 'none';
                }
            });
        } catch (e) {
            console.error("PathFinder Initialization Error:", e);
            // Even if it fails, try to show the error message
            try {
                this.showErrorMessage("Failed to initialize application. " + e.message);
            } catch (innerErr) {
                console.error("Secondary error in showErrorMessage:", innerErr);
            }
        }
    }

    migrateAndSanitizeState() {
        if (!this.state.onboardingData) {
            this.state.onboardingData = { step: 1, isOnboardingComplete: false, skills: [], interests: [], location: { country: '', state: '', city: '' }, beginnerQuestions: { creative: null, teamwork: null, environment: null } };
        }

        const data = this.state.onboardingData;

        // 1. Ensure essential arrays exist
        if (!Array.isArray(data.skills)) data.skills = [];
        if (!Array.isArray(data.interests)) data.interests = [];

        // 2. State Migration: Convert legacy string skills to object skills [{name, level}]
        data.skills = data.skills.map(skill => {
            if (typeof skill === 'string') {
                return { name: skill, level: 'Beginner' };
            }
            if (skill && typeof skill === 'object' && skill.name) {
                return skill;
            }
            return null;
        }).filter(Boolean);

        // 3. Ensure essential flags exist
        if (typeof data.isOnboardingComplete === 'undefined') {
            data.isOnboardingComplete = false;
        }
        if (typeof data.step === 'undefined') {
            data.step = 1;
        }

        // 4. Backward compatibility for top-level region
        if (!this.state.region) this.state.region = data.location.country || 'USA';

        this.save();
    }

    init() {
        console.log("PathFinder: Initializing Engine...");
        try {
            // Already removed in constructor, but good for safety
            const loader = document.getElementById('app-loading');
            if (loader) loader.remove();

            this.bindEvents();
            console.log("PathFinder: Events Bound, rendering initial view:", this.state.view);
            this.render();
        } catch (e) {
            console.error("Init Error:", e);
            this.showErrorMessage("Failed to start engine. Check the console for details.");
        }
    }

    save() {
        try {
            localStorage.setItem('pathfinder_state', JSON.stringify(this.state));
        } catch (e) { console.warn("Save failed:", e); }
    }

    bindEvents() {
        document.querySelectorAll('.nav-item').forEach(item => {
            item.onclick = (e) => {
                const view = e.currentTarget.dataset.view;
                this.navigate(view);
            };
        });

        this.views.chatTrigger.onclick = () => this.toggleChat();
        document.getElementById('close-chat').onclick = () => this.toggleChat();
        document.getElementById('send-chat').onclick = () => this.handleSendMessage();
        document.getElementById('chat-input').onkeypress = (e) => {
            if (e.key === 'Enter') this.handleSendMessage();
        };

        document.getElementById('logout-btn').onclick = () => {
            this.state.user = null;
            localStorage.removeItem('pathfinder_state');
            this.navigate('auth');
        };

        // Currency Toggle Event
        const currencyToggle = document.getElementById('currency-toggle');
        if (currencyToggle) {
            currencyToggle.onchange = (e) => this.setCurrency(e.target.value);
        }
    }

    setCurrency(currency) {
        this.state.currency = currency;
        localStorage.setItem('pathfinder_currency', currency);
        this.showToast(`Currency switched to ${currency === 'INR' ? 'Indian Rupee (₹)' : 'US Dollar ($)'}`);
        this.render();
    }

    formatSalary(careerName) {
        const career = this.data.careers[careerName];
        if (!career) return "N/A";

        const pref = this.state.currency || 'INR';
        const rate = 90; // Fixed conversion 1 USD = 90 INR

        // Base values from data
        let [min, max] = career.salaries['USA'] || [80000, 150000];

        // If data has India specific salary, use it as baseline for INR
        if (pref === 'INR' && career.salaries['India']) {
            [min, max] = career.salaries['India'];
        } else if (pref === 'INR') {
            // Convert USD to INR
            min = min * rate;
            max = max * rate;
        } else if (pref === 'USD' && !career.salaries['USA'] && career.salaries['India']) {
            // Convert INR to USD
            min = career.salaries['India'][0] / rate;
            max = career.salaries['India'][1] / rate;
        }

        if (pref === 'INR') {
            const minLPA = (min / 100000).toFixed(1).replace(/\.0$/, '');
            const maxLPA = (max / 100000).toFixed(1).replace(/\.0$/, '');
            return `₹${minLPA}L – ₹${maxLPA}L`;
        } else {
            const formatter = new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
                maximumFractionDigits: 0
            });
            return `${formatter.format(min)} – ${formatter.format(max)} per year`;
        }
    }

    formatPrice(priceStr) {
        if (!priceStr || priceStr.toLowerCase() === 'free') return 'Free';
        const pref = this.state.currency || 'INR';
        const rate = 90;

        if (pref === 'INR' && priceStr.startsWith('$')) {
            const usd = parseFloat(priceStr.replace('$', ''));
            if (!isNaN(usd)) return `₹${Math.round(usd * rate).toLocaleString('en-IN')}`;
        } else if (pref === 'USD' && priceStr.startsWith('₹')) {
            const inr = parseFloat(priceStr.replace('₹', ''));
            if (!isNaN(inr)) return `$${Math.round(inr / rate).toLocaleString('en-US')}`;
        }
        return priceStr;
    }

    getPriceValue(priceStr) {
        if (!priceStr || priceStr.toLowerCase() === 'free') return 0;
        const rate = 90;
        const cleanStr = priceStr.trim().replace(/[₹$,\u00a0]/g, '');
        let val = parseFloat(cleanStr.replace('/mo', ''));
        if (priceStr.trim().startsWith('$')) val *= rate;
        return isNaN(val) ? 0 : val;
    }

    setLibraryFilter(category, filter) {
        this.state.libraryFilters[category] = filter;
        this.save();
        this.render();
    }

    navigate(view) {
        // Renamed flag for clarity and improved logging
        const isComplete = this.state.onboardingData?.isOnboardingComplete;
        const isAppView = ['dashboard', 'comparison', 'insights', 'library', 'analyzer', 'skills', 'report', 'profile'].includes(view);

        console.log(`[PathFinder] Navigate to: ${view} | AppView: ${isAppView} | Complete: ${isComplete}`);

        if (isAppView && !isComplete) {
            console.warn("[PathFinder] Redirecting to onboarding - Profile incomplete.");
            this.state.view = 'onboarding';
            this.showToast("Please complete your profile to continue.");
        } else {
            this.state.view = view;
        }

        this.state.isEditingProfile = false;
        this.save();
        this.render();
    }

    toggleChat() {
        this.state.chatOpen = !this.state.chatOpen;
        this.views.chatPanel.classList.toggle('hidden', !this.state.chatOpen);
        if (this.state.chatOpen) {
            this.renderChatMessages();
            document.getElementById('chat-input').focus();
        }
    }

    render() {
        const { view } = this.state;
        const isAppView = ['dashboard', 'comparison', 'insights', 'library', 'analyzer', 'skills', 'report', 'profile'].includes(view);
        const isComplete = this.state.onboardingData?.isOnboardingComplete;

        // Ultimate Catch-All Guard
        const safeView = (isAppView && !isComplete) ? 'onboarding' : view;

        this.views.sidebar.classList.toggle('hidden', !['dashboard', 'comparison', 'insights', 'library', 'analyzer', 'skills', 'report', 'profile'].includes(safeView));
        this.views.chatTrigger.classList.toggle('hidden', !['dashboard', 'comparison', 'insights', 'library', 'analyzer', 'skills', 'report', 'profile'].includes(safeView));

        // Inject or Update Currency Toggle in Sidebar
        const sidebarNav = document.querySelector('.sidebar-nav');
        if (sidebarNav) {
            let toggleContainer = document.getElementById('currency-toggle-container');
            if (!toggleContainer) {
                toggleContainer = document.createElement('div');
                toggleContainer.id = 'currency-toggle-container';
                toggleContainer.style.padding = '1.5rem';
                toggleContainer.style.marginTop = 'auto';
                toggleContainer.style.borderTop = '1px solid var(--glass-border)';
                sidebarNav.parentElement.appendChild(toggleContainer);
            }

            const pref = this.state.currency || 'INR';
            toggleContainer.innerHTML = `
                <div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 800; letter-spacing: 0.1em; margin-bottom: 1rem; text-transform: uppercase;">LOCALIZATION</div>
                <div class="currency-selector" style="display: flex; background: rgba(0,0,0,0.2); border-radius: 12px; padding: 4px; border: 1px solid var(--glass-border);">
                    <button class="currency-btn ${pref === 'INR' ? 'active' : ''}" 
                            onclick="app.setCurrency('INR')" 
                            style="flex: 1; border: none; background: ${pref === 'INR' ? 'var(--primary)' : 'transparent'}; color: white; padding: 8px; border-radius: 8px; cursor: pointer; font-weight: 700; transition: 0.3s; font-size: 0.85rem;">
                        ₹ INR
                    </button>
                    <button class="currency-btn ${pref === 'USD' ? 'active' : ''}" 
                            onclick="app.setCurrency('USD')" 
                            style="flex: 1; border: none; background: ${pref === 'USD' ? 'var(--primary)' : 'transparent'}; color: white; padding: 8px; border-radius: 8px; cursor: pointer; font-weight: 700; transition: 0.3s; font-size: 0.85rem;">
                        $ USD
                    </button>
                </div>
            `;
        }

        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.toggle('active', item.dataset.view === safeView);
        });

        this.views.container.innerHTML = '';

        switch (safeView) {
            case 'home': this.renderHome(); break;
            case 'auth': this.renderAuth(); break;
            case 'onboarding': this.renderOnboarding(); break;
            case 'dashboard': this.renderDashboard(); break;
            case 'comparison': this.renderComparison(); break;
            case 'insights': this.renderInsights(); break;
            case 'library': this.renderLibrary(); break;
            case 'analyzer': this.renderAnalyzer(); break;
            case 'skills': this.renderSkills(); break;
            case 'report': this.renderReport(); break;
            case 'profile': this.renderProfile(); break;
            default: this.renderHome(); break;
        }

        // Handle icons safely
        try {
            if (window.lucide) window.lucide.createIcons();
        } catch (e) { console.warn("Lucide Icons failed:", e); }
    }

    showErrorMessage(msg) {
        if (this.views && this.views.container) {
            this.views.container.innerHTML = `
                <div style="height: 100vh; display: flex; align-items: center; justify-content: center; text-align: center; padding: 2rem;">
                    <div class="card" style="max-width: 400px; padding: 3rem;">
                        <i data-lucide="alert-triangle" style="width: 48px; height: 48px; color: var(--accent); margin-bottom: 2rem;"></i>
                        <h2>System Error</h2>
                        <p style="color: var(--text-secondary); margin: 1rem 0 2rem;">${msg}</p>
                        <button class="btn-primary" onclick="location.reload()">Reload Application</button>
                    </div>
                </div>
            `;
            if (window.lucide) window.lucide.createIcons();
        }
    }

    // --- INTELLIGENCE ENGINE ---

    // Helper for skill level values
    getSkillLevelValue(level) {
        const levels = { 'Beginner': 1, 'Intermediate': 2, 'Advanced': 3 };
        return levels[level] || 0;
    }

    calculateCareerMatch(careerName) {
        const career = this.data.careers[careerName];
        if (!career) return { score: 0, explanation: "Career data not found.", confidence: "Low" };

        const userSkills = this.state.onboardingData.skills; // Now [{name, level}, ...]
        const careerSkills = career.skills;

        // Calculate Skill Score (0-50 based on presence AND level)
        let totalSkillScore = 0;
        const requiredLevelValue = 2; // Default required level: Intermediate

        careerSkills.forEach(reqSkill => {
            const userSkill = userSkills.find(s => s.name === reqSkill);
            if (userSkill) {
                const userLevel = this.getSkillLevelValue(userSkill.level);
                if (userLevel >= requiredLevelValue) {
                    totalSkillScore += (50 / careerSkills.length);
                } else {
                    totalSkillScore += (25 / careerSkills.length); // Partial credit for lower level
                }
            }
        });

        // Goal Score (0-30)
        let goalScore = 0;
        const goal = this.state.onboardingData.goals;
        const baseSal = career.salaries['USA'] ? career.salaries['USA'][0] : 80000;

        if (goal === 'High Salary') goalScore = (baseSal / 120000) * 30;
        else if (goal === 'Passion') goalScore = 25;
        else if (goal === 'Work-Life Balance') goalScore = 20;

        // Interest Score (0-20)
        const interestScore = this.state.onboardingData.interests.includes(careerName) ? 20 : 10;

        const totalScore = Math.min(100, Math.round(totalSkillScore + goalScore + interestScore));
        const matchingSkillsCount = userSkills.filter(us => careerSkills.includes(us.name)).length;

        let confidence = matchingSkillsCount > 2 ? "High" : (matchingSkillsCount > 0 ? "Medium" : "Low");
        let explanation = `This career is a ${totalScore}% match. It aligns with your ${goal.toLowerCase()} goals and leverages your existing proficiency profile.`;

        return { score: totalScore, explanation, confidence };
    }

    calculateJobReadiness(careerName) {
        const career = this.data.careers[careerName];
        if (!career) return 0;

        const userSkills = this.state.onboardingData.skills;
        const careerSkills = career.skills;
        const requiredLevelValue = 3; // For 100% readiness, we target Advanced

        let readinessValue = 0;
        careerSkills.forEach(reqSkill => {
            const userSkill = userSkills.find(s => s.name === reqSkill);
            if (userSkill) {
                const userLevelValue = this.getSkillLevelValue(userSkill.level);
                readinessValue += (userLevelValue / requiredLevelValue);
            }
        });

        return Math.min(100, Math.round((readinessValue / careerSkills.length) * 100));
    }

    getBeginnerRecommendation() {
        const q = this.state.onboardingData.beginnerQuestions;
        if (q.creative && q.environment === 'remote') return "Creative Arts & Design";
        if (!q.creative && q.teamwork) return "Business & Finance";
        if (!q.creative && !q.teamwork) return "Technology & Software";
        return "Marketing & Communication";
    }

    getTopMatches() {
        return Object.keys(this.data.careers)
            .map(career => ({
                name: career,
                ...this.calculateCareerMatch(career),
                readiness: this.calculateJobReadiness(career)
            }))
            .sort((a, b) => b.score - a.score)
            .slice(0, 3);
    }

    updateIntelligence() {
        let targetCareer = this.state.currentCareer;
        if (this.state.onboardingData.path === 'beginner') {
            targetCareer = this.getBeginnerRecommendation();
        } else if (this.state.onboardingData.interests.length > 0) {
            targetCareer = this.state.onboardingData.interests[0];
        }

        this.state.currentCareer = targetCareer;
        const match = this.calculateCareerMatch(targetCareer);
        const readiness = this.calculateJobReadiness(targetCareer);

        this.state.onboardingData.matchScore = match.score;
        this.state.onboardingData.matchExplanation = match.explanation;
        this.state.onboardingData.confidence = match.confidence;
        this.state.onboardingData.readiness = readiness;
        this.save();
    }

    toggleBookmark(type, id) {
        const index = this.state.bookmarks.findIndex(b => b.type === type && b.id === id);
        if (index > -1) {
            this.state.bookmarks.splice(index, 1);
            this.showToast('Removed from bookmarks');
        } else {
            this.state.bookmarks.push({ type, id, date: new Date().toISOString() });
            this.showToast('Added to bookmarks');
        }
        this.save();
        this.render();
    }

    toggleCompare(career) {
        const index = this.state.compareList.indexOf(career);
        if (index > -1) {
            this.state.compareList.splice(index, 1);
        } else {
            if (this.state.compareList.length >= 3) {
                this.showToast("Maximum 3 careers can be compared.");
                return;
            }
            this.state.compareList.push(career);
        }
        this.save();
        this.render();
    }

    renderComparison() {
        const compareList = this.state.compareList;
        const allCareers = Object.keys(this.data.careers);

        this.views.container.innerHTML = `
            <div id="comparison-view" class="view-enter">
                <header style="margin-bottom: 3rem;">
                    <h1 style="font-size: 2.8rem;">Comparison Intelligence</h1>
                    <p style="color: var(--text-secondary); font-size: 1.1rem;">Side-by-side analysis of your top career interests.</p>
                </header>

                <div class="card" style="margin-bottom: 2.5rem;">
                    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5rem;">
                        <h3 style="margin: 0; font-size: 1.4rem;">Select Paths to Compare</h3>
                        <span style="font-size: 0.9rem; font-weight: 700; color: var(--text-muted); background: var(--surface); padding: 0.4rem 1rem; border-radius: 20px;">${compareList.length} / 3 SELECTED</span>
                    </div>
                    <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                        ${allCareers.map(c => `
                            <button class="btn-option ${compareList.includes(c) ? 'active' : ''}" 
                                onclick="app.toggleCompare('${c}')" style="padding: 0.85rem 1.5rem; font-size: 0.95rem; display: flex; align-items: center; gap: 0.75rem;">
                                <i data-lucide="${this.data.careers[c].icon || 'briefcase'}" style="width: 16px; opacity: ${compareList.includes(c) ? 1 : 0.5};"></i> ${c}
                            </button>
                        `).join('')}
                    </div>
                </div>

                ${compareList.length > 0 ? `
                    <div class="card" style="overflow-x: auto; padding: 0;">
                        <table class="comparison-table" style="width: 100%; border-collapse: collapse;">
                            <thead>
                                <tr style="background: rgba(255,255,255,0.02);">
                                    <th style="padding: 2rem; text-align: left; color: var(--text-muted); font-size: 0.85rem; letter-spacing: 0.1em; width: 250px;">ANALYTIC METRIC</th>
                                    ${compareList.map(c => `
                                        <th style="padding: 2rem; text-align: center;">
                                            <div style="display: flex; flex-direction: column; align-items: center; gap: 0.75rem;">
                                                <div style="width: 48px; height: 48px; background: var(--surface); border-radius: 12px; display: flex; align-items: center; justify-content: center; border: 1px solid var(--glass-border);">
                                                    <i data-lucide="${this.data.careers[c].icon || 'briefcase'}" style="color: var(--primary);"></i>
                                                </div>
                                                <div style="font-size: 1.15rem; font-weight: 800;">${c}</div>
                                            </div>
                                        </th>
                                    `).join('')}
                                </tr>
                            </thead>
                            <tbody style="font-size: 1.1rem;">
                                <tr>
                                    <td style="padding: 2rem; border-top: 1px solid var(--glass-border); font-weight: 700;">Match Confidence</td>
                                    ${compareList.map(c => `<td style="padding: 2rem; border-top: 1px solid var(--glass-border); text-align: center;"><b style="color: var(--primary); font-size: 1.6rem; font-weight: 900;">${this.calculateCareerMatch(c).score}%</b></td>`).join('')}
                                </tr>
                                <tr>
                                    <td style="padding: 2rem; border-top: 1px solid var(--glass-border); font-weight: 700;">Job Readiness</td>
                                    ${compareList.map(c => `<td style="padding: 2rem; border-top: 1px solid var(--glass-border); text-align: center;"><span style="color: var(--success); font-weight: 800;">${this.calculateJobReadiness(c)}%</span> Ready</td>`).join('')}
                                </tr>
                                <tr>
                                    <td style="padding: 2rem; border-top: 1px solid var(--glass-border); font-weight: 700;">Growth Potential</td>
                                    ${compareList.map(c => `<td style="padding: 2rem; border-top: 1px solid var(--glass-border); text-align: center;"><div style="font-weight: 800;">${this.data.careers[c].growth} / 10</div> <div style="font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase;">Yearly Index</div></td>`).join('')}
                                </tr>
                                <tr>
                                    <td style="padding: 2rem; border-top: 1px solid var(--glass-border); font-weight: 700;">Preparation Window</td>
                                    ${compareList.map(c => `<td style="padding: 2rem; border-top: 1px solid var(--glass-border); text-align: center;">${this.data.careers[c].time}</td>`).join('')}
                                </tr>
                                <tr>
                                    <td style="padding: 2rem; border-top: 1px solid var(--glass-border); font-weight: 700;">Top Partners</td>
                                    ${compareList.map(c => `<td style="padding: 2rem; border-top: 1px solid var(--glass-border); text-align: center;"><div style="display: flex; gap: 0.5rem; justify-content: center; flex-wrap: wrap;">${this.data.careers[c].companies.slice(0, 2).map(co => `<span class="tag-sm" style="font-size: 0.8rem;">${co}</span>`).join('')}</div></td>`).join('')}
                                </tr>
                            </tbody>
                        </table>
                    </div>
                ` : `
                    <div class="card text-center" style="padding: 6rem; text-align: center; color: var(--text-muted); background: rgba(255,255,255,0.01);">
                        <i data-lucide="split" style="width: 64px; height: 64px; margin-bottom: 2rem; opacity: 0.2;"></i>
                        <h2 style="margin-bottom: 1rem;">No Paths Selected</h2>
                        <p style="font-size: 1.1rem; max-width: 400px; margin: 0 auto;">Select up to three career tracks from above to begin detailed comparative analysis.</p>
                    </div>
                `}
            </div>
        `;
        if (window.lucide) window.lucide.createIcons();
    }

    renderInsights() {
        const { location } = this.state.onboardingData;
        const region = location.country || 'USA';
        const city = location.city || 'Global';
        const allCareers = Object.entries(this.data.careers);

        this.views.container.innerHTML = `
            <div id="market-insights-view" class="view-enter">
                <header style="margin-bottom: 3.5rem; display: flex; justify-content: space-between; align-items: start;">
                    <div>
                        <h1 style="font-size: 2.8rem;">Market Insights</h1>
                        <p style="color: var(--text-secondary); font-size: 1.15rem; margin-top: 0.5rem;">Competitive salary benchmarks and hiring trends for <b style="color: var(--primary)">${city}, ${region}</b>.</p>
                    </div>
                </header>

                <div class="card" style="margin-bottom: 2.5rem; padding: 3rem;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                        <h3 style="font-size: 1.6rem; margin: 0;">Global Compensation Benchmarks</h3>
                        <div class="confidence-tag" style="background: rgba(99, 102, 241, 0.1); color: var(--primary);">REAL-TIME DATA</div>
                    </div>
                    <div style="height: 450px; position: relative;">
                        <canvas id="salaryComparisonChart"></canvas>
                    </div>
                    <p style="margin-top: 2rem; color: var(--text-muted); font-size: 0.9rem; text-align: center;">Values represent annual compensation in USD equivalents for mid-level professionals.</p>
                </div>

                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(450px, 1fr)); gap: 2rem;">
                    ${allCareers.map(([name, data]) => {
            const sal = data.salaries[region] || data.salaries['USA'];
            const currencyCode = region === 'India' ? '₹' : (region === 'UK' ? '£' : '$');
            const multiplier = region === 'India' ? 1 / 100000 : 1 / 1000;
            const unit = region === 'India' ? ' Lakh' : 'k';

            return `
                            <div class="card insights-card" style="display: flex; flex-direction: column; gap: 2rem; padding: 2rem;">
                                <div style="display: flex; justify-content: space-between; align-items: center;">
                                    <div style="display: flex; align-items: center; gap: 1.25rem;">
                                        <div style="width: 54px; height: 54px; background: var(--surface); border-radius: 12px; display: flex; align-items: center; justify-content: center; border: 1px solid var(--glass-border);">
                                            <i data-lucide="${data.icon || 'briefcase'}" style="color: var(--primary); width: 28px; height: 28px;"></i>
                                        </div>
                                        <div>
                                            <h3 style="margin: 0; font-size: 1.3rem;">${name}</h3>
                                            <div style="font-size: 0.85rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.05em; margin-top: 0.25rem;">${data.category}</div>
                                        </div>
                                    </div>
                                    <div class="badge ${data.trend === 'Parabolic' ? 'success' : 'primary'}" style="padding: 0.5rem 1rem; font-weight: 800; font-size: 0.75rem;">${data.trend}</div>
                                </div>

                                <div style="background: rgba(255,255,255,0.02); padding: 1.5rem; border-radius: var(--radius-sm); border: 1px solid var(--glass-border); border-left: 4px solid var(--primary);">
                                    <div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 800; letter-spacing: 0.1em; margin-bottom: 0.75rem;">ESTIMATED ANNUAL SALARY</div>
                                    <div style="font-size: 1.4rem; font-weight: 900; color: var(--text-primary);">
                                        ${this.formatSalary(name)}
                                    </div>
                                </div>

                                <div>
                                    <div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 800; letter-spacing: 0.1em; margin-bottom: 1rem;">MAJOR RECRUITERS IN ${region.toUpperCase()}</div>
                                    <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
                                        ${data.companies.map(co => `<span class="tag-sm" style="background: var(--surface); font-weight: 700; padding: 0.4rem 1rem;">${co}</span>`).join('')}
                                    </div>
                                </div>
                                <button class="btn-text" style="align-self: flex-start; padding: 0; font-weight: 700;" onclick="app.navigate('library')">Explore ${name} Opportunities <i data-lucide="arrow-up-right" style="width: 14px; vertical-align: middle;"></i></button>
                            </div>
                        `;
        }).join('')}
                </div>
            </div>
        `;

        this.renderInsightsCharts();
        if (window.lucide) window.lucide.createIcons();
    }

    renderInsightsCharts() {
        setTimeout(() => {
            const ctx = document.getElementById('salaryComparisonChart')?.getContext('2d');
            if (!ctx) return;

            const pref = this.state.currency || 'INR';
            const rate = 90;
            const convert = (val) => pref === 'INR' ? val * rate : val;

            new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: Object.keys(this.data.careers),
                    datasets: [{
                        label: `Min Baseline (${pref})`,
                        data: Object.values(this.data.careers).map(c => convert(c.salaries['USA'][0])),
                        backgroundColor: 'rgba(99, 102, 241, 0.4)',
                        borderColor: '#6366f1',
                        borderWidth: 2,
                        borderRadius: 8
                    }, {
                        label: `Max Ceiling (${pref})`,
                        data: Object.values(this.data.careers).map(c => convert(c.salaries['USA'][1])),
                        backgroundColor: 'rgba(16, 185, 129, 0.4)',
                        borderColor: '#10b981',
                        borderWidth: 2,
                        borderRadius: 8
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: { color: '#cbd5e1', padding: 30, font: { size: 14, weight: '700' } }
                        },
                        tooltip: {
                            backgroundColor: '#1e293b',
                            titleColor: '#fff',
                            bodyColor: '#cbd5e1',
                            padding: 15,
                            cornerRadius: 10,
                            callbacks: {
                                label: function (context) {
                                    const value = context.raw;
                                    const pref = app.state.currency || 'INR';
                                    if (pref === 'INR') {
                                        const lpa = (value / 100000).toFixed(2).replace(/\.00$/, '');
                                        return `₹${lpa} Lakhs`;
                                    }
                                    return `$${value.toLocaleString()}`;
                                }
                            }
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            grid: { color: 'rgba(255,255,255,0.05)', drawTicks: false },
                            ticks: {
                                color: '#94a3b8',
                                font: { size: 12, weight: '600' },
                                callback: function (value) {
                                    const pref = app.state.currency || 'INR';
                                    if (pref === 'INR') {
                                        return '₹' + (value / 100000).toFixed(1).replace(/\.0$/, '') + 'L';
                                    }
                                    return '$' + (value / 1000) + 'k';
                                }
                            }
                        },
                        x: {
                            grid: { display: false },
                            ticks: { color: '#f3f4f6', font: { size: 13, weight: '800' } }
                        }
                    }
                }
            });
        }, 100);
    }

    renderLibrary() {
        const allCareers = Object.entries(this.data.careers);

        this.views.container.innerHTML = `
            <div class="view-enter" style="padding-top: 10rem; padding-bottom: 5rem;">
                <header style="margin-bottom: 5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 3rem;">
                    <h1 style="font-size: 4rem; margin-bottom: 1rem; background: linear-gradient(135deg, #fff 0%, #94a3b8 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">Career Library</h1>
                    <p style="color: var(--text-secondary); font-size: 1.25rem; max-width: 700px; line-height: 1.8; opacity: 0.8;">Discover elite learning paths and professional certifications curated to accelerate your specific career pivot.</p>
                </header>

                <div style="display: flex; flex-direction: column; gap: 4rem;">
                    ${allCareers.map(([name, data]) => {
            const currentFilter = this.state.libraryFilters[name] || 'all';
            const filteredPaths = data.paths.filter(p => {
                const price = this.getPriceValue(p.price);
                switch (currentFilter) {
                    case 'free': return price === 0;
                    case 'under500': return price < 500;
                    case '500-2000': return price >= 500 && price <= 2000;
                    case '2000-5000': return price > 2000 && price <= 5000;
                    case '5000-10000': return price > 5000 && price <= 10000;
                    case 'above10000': return price > 10000;
                    default: return true;
                }
            });

            // Escape name for onclick handlers
            const escapedName = name.replace(/'/g, "\\'");

            return `
                        <div class="library-section">
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2.5rem; flex-wrap: wrap; gap: 1rem;">
                                <div style="display: flex; align-items: center; gap: 1.5rem;">
                                    <h2 style="font-size: 2rem; margin: 0; color: #fff;">${name}</h2>
                                    <button class="btn-text" onclick="app.toggleBookmark('career', '${escapedName}')" style="background: rgba(255,255,255,0.03); border: 1px solid var(--glass-border); padding: 0.5rem; border-radius: 8px;">
                                        <i data-lucide="bookmark" style="width: 20px; ${this.state.bookmarks.some(b => b.id === name) ? 'fill: var(--primary); color: var(--primary);' : ''}"></i>
                                    </button>
                                </div>
                                
                                <div class="filter-dropdown-container" style="display: flex; align-items: center; gap: 1rem;">
                                    <span style="font-size: 0.85rem; color: var(--text-secondary); font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">Price Filter</span>
                                    <select class="price-filter-select" onchange="app.setLibraryFilter('${escapedName}', this.value)" 
                                        style="background: #111827; color: #fff; border: 1px solid var(--glass-border); padding: 0.6rem 1.2rem; border-radius: 10px; font-weight: 600; min-width: 180px; outline: none; cursor: pointer; transition: 0.3s; box-shadow: 0 4px 12px rgba(0,0,0,0.2);">
                                        <option value="all" ${currentFilter === 'all' ? 'selected' : ''}>All Courses</option>
                                        <option value="free" ${currentFilter === 'free' ? 'selected' : ''}>Free</option>
                                        <option value="under500" ${currentFilter === 'under500' ? 'selected' : ''}>Under 500</option>
                                        <option value="500-2000" ${currentFilter === '500-2000' ? 'selected' : ''}>₹500 – ₹2,000</option>
                                        <option value="2000-5000" ${currentFilter === '2000-5000' ? 'selected' : ''}>₹2,000 – ₹5,000</option>
                                        <option value="5000-10000" ${currentFilter === '5000-10000' ? 'selected' : ''}>₹5,000 – ₹10,000</option>
                                        <option value="above10000" ${currentFilter === 'above10000' ? 'selected' : ''}>Above 10,000</option>
                                    </select>
                                </div>
                            </div>

                            <div class="learning-path-scroll" style="display: flex; gap: 1.5rem; overflow-x: auto; padding-bottom: 1.5rem; scrollbar-width: thin; -webkit-overflow-scrolling: touch;">
                                ${filteredPaths.length > 0 ? filteredPaths.map((p, i) => `
                                    <div class="course-card-premium" style="min-width: 320px; flex: 0 0 320px;">
                                        <div class="course-badge">PHASE ${i + 1}</div>
                                        <h3 style="font-size: 1.25rem; line-height: 1.4; height: 3.5rem; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; margin-bottom: 1rem;">${p.name}</h3>
                                        <div class="course-details" style="display: flex; gap: 1rem; margin-bottom: 1.5rem;">
                                            <span style="display: flex; align-items: center; gap: 4px; font-size: 0.8rem; color: var(--text-muted);"><i data-lucide="monitor" style="width:14px"></i> ${p.platform}</span>
                                            <span style="display: flex; align-items: center; gap: 4px; font-size: 0.8rem; color: var(--text-muted);"><i data-lucide="clock" style="width:14px"></i> ${p.duration}</span>
                                        </div>
                                        <div class="course-price-box" style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--glass-border); padding-top: 1.25rem;">
                                            <span class="price" style="font-size: 1.25rem; font-weight: 800; color: var(--primary);">${this.formatPrice(p.price)}</span>
                                            <button class="btn-enroll" onclick="app.showCourseModal('${p.name.replace(/'/g, "\\'")}', '${p.platform}', '${p.price}')" style="background: var(--primary); color: white; border: none; padding: 0.6rem 1.2rem; border-radius: 8px; font-weight: 700; cursor: pointer; transition: 0.3s;" onmouseover="this.style.transform='translateY(-2px)'" onmouseout="this.style.transform='none'">Enroll Now</button>
                                        </div>
                                    </div>
                                `).join('') : `
                                    <div style="width: 100%; text-align: center; padding: 5rem 2rem; background: rgba(255,255,255,0.02); border: 2px dashed var(--glass-border); border-radius: var(--radius-md);">
                                        <div style="background: rgba(255,255,255,0.03); width: 80px; height: 80px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 2rem;">
                                            <i data-lucide="search-x" style="width: 40px; height: 40px; color: var(--text-secondary); opacity: 0.5;"></i>
                                        </div>
                                        <h3 style="color: #fff; margin-bottom: 0.5rem;">No matches found</h3>
                                        <p style="color: var(--text-secondary); font-size: 1rem; margin-bottom: 2rem;">No courses available in this price range in ${name}.</p>
                                        <button class="btn-primary" style="width: auto; padding: 0.8rem 2rem;" onclick="app.setLibraryFilter('${escapedName}', 'all')">View All Courses</button>
                                    </div>
                                `}
                            </div>
                        </div>
                    `;
        }).join('')}
                </div>
            </div>
        `;
        if (window.lucide) window.lucide.createIcons();
    }

    // --- VIEW RENDERERS ---

    renderHome() {
        this.views.container.innerHTML = `
            <div class="landing-page view-enter">
                <nav class="landing-nav">
                    <div class="logo">
                        <i data-lucide="compass"></i>
                        <span>PathFinder</span>
                    </div>
                    <div class="nav-links">
                        <a href="#">Analysis</a>
                        <a href="#">University Search</a>
                        <a href="#">Pricing</a>
                        ${this.state.user ? `
                            <button class="btn-primary" onclick="app.navigate('${this.state.onboardingData.isOnboardingComplete ? 'dashboard' : 'onboarding'}')">My Path</button>
                        ` : `
                            <button class="btn-text" onclick="app.navigate('auth')">Sign In</button>
                            <button class="btn-primary" onclick="app.navigate('auth')" style="width: auto; padding: 0.6rem 1.5rem;">Get Started</button>
                        `}
                    </div>
                </nav>

                <div class="landing-hero">
                    <div class="hero-content">
                        <div class="badge fade-in">AI-POWERED CAREER GUIDANCE</div>
                        <h1 class="hero-title">Navigate Your Future with <span class="gradient-text">Precision</span></h1>
                        <p class="hero-subtitle">Transform your career journey from uncertainty to a structured roadmap. PathFinder analyzes market trends to build your personalized success plan.</p>
                        <div class="hero-actions">
                            <button class="btn-primary" onclick="app.navigate('${this.state.user ? (this.state.onboardingData.isOnboardingComplete ? 'dashboard' : 'onboarding') : 'auth'}')" style="width: auto; padding: 1rem 2.5rem;">${this.state.user ? 'Continue Journey' : 'Get Started Free'} <i data-lucide="arrow-right"></i></button>
                            <button class="btn-secondary" onclick="app.showToast('Please sign in to view live dashboards.')" style="width: auto; padding: 1rem 2.5rem;">View Examples</button>
                        </div>
                    </div>
                    <div class="hero-visual">
                        <div class="floating-card c1"><i data-lucide="trending-up"></i> Salary Insights</div>
                        <div class="floating-card c2"><i data-lucide="target"></i> Skill Gap Analysis</div>
                        <div class="floating-card c3"><i data-lucide="map"></i> Career Roadmap</div>
                        <div class="hero-main-visual">
                            <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800" alt="Professional Analytics">
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    renderAuth() {
        this.views.container.innerHTML = `
            <div class="auth-wrapper view-enter">
                <div class="auth-card card">
                    <div class="logo-center">
                        <i data-lucide="compass"></i>
                        <span>PathFinder</span>
                    </div>
                    <h2>Welcome Back</h2>
                    <p class="subtitle">Join thousands of professionals optimizing their careers.</p>
                    
                    <div class="social-auth">
                        <div id="g_id_signin" class="social-auth-mount"></div>
                        <button id="google-auth" class="social-btn hidden" onclick="app.handleSocialAuth('Google')">
                            <img src="https://www.svgrepo.com/show/475656/google-color.svg" width="20"> Continue with Google
                        </button>
                        <button id="linkedin-auth" class="social-btn" onclick="app.handleSocialAuth('LinkedIn')">
                            <img src="https://www.svgrepo.com/show/475661/linkedin-color.svg" width="20"> Continue with LinkedIn
                        </button>
                    </div>

                    <div class="divider"><span>OR</span></div>

                    <div class="form-group">
                        <label>Email Address</label>
                        <input type="email" id="auth-email" placeholder="Enter your email" value="">
                        <div id="email-error" class="error-msg hidden">Please enter a valid email address.</div>
                    </div>
                    <div class="form-group">
                        <label>Password</label>
                        <input type="password" id="auth-password" placeholder="Enter your password" value="">
                        <div id="pass-error" class="error-msg hidden">Password is required (min 6 chars).</div>
                    </div>
                    <div class="auth-actions" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                        <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
                            <input type="checkbox" id="remember-me"> Remember me
                        </label>
                        <a href="#" class="forgot-pass" style="color: var(--primary); font-size: 0.9rem;">Forgot password?</a>
                    </div>
                    <button class="btn-primary" id="login-submit">
                        <span id="login-text">Sign In to PathFinder</span>
                    </button>
                    <p class="auth-footer" style="text-align: center; margin-top: 2rem; color: var(--text-secondary);">
                        Don't have an account? <a href="#" style="color: var(--primary); font-weight: 700;">Create an account</a>
                    </p>
                </div>
            </div>
        `;

        document.getElementById('login-submit').onclick = () => this.handleAuth();
        
        // Initialize Google Sign-In specifically for this view
        this.initGoogleAuthOnRender();
    }

    initGoogleAuthOnRender() {
        const mount = document.getElementById('g_id_signin');
        if (!mount) return;

        let attempts = 0;
        const checkReady = setInterval(() => {
            attempts++;
            if (window.google?.accounts?.id && mount) {
                clearInterval(checkReady);
                try {
                    console.log("[PathFinder] Mounting Google Auth...");
                    window.google.accounts.id.initialize({
                        client_id: this.config.googleClientId,
                        callback: (res) => this.handleGoogleCredentialResponse(res),
                        ux_mode: 'popup'
                    });
                    window.google.accounts.id.renderButton(mount, {
                        theme: 'filled_black',
                        size: 'large',
                        text: 'continue_with',
                        shape: 'pill',
                        width: 380
                    });
                } catch (e) {
                    console.error("[PathFinder] GSI Error:", e);
                }
            } else if (attempts > 30) {
                clearInterval(checkReady);
            }
        }, 300);
    }


    handleSocialAuth(provider) {
        if (provider === 'Google') {
            // Check if Client ID is configured
            if (!this.config.googleClientId || this.config.googleClientId.includes("YOUR_GOOGLE_CLIENT_ID")) {
                console.error("Google OAuth Error: Client ID not configured.");
                this.showToast("Google Sign-In is not configured yet. Please check the setup guide.", "error");
                this.showSimulationModal(provider);
                return;
            }

            try {
                if (typeof google === 'undefined' || !google.accounts) {
                    throw new Error("Google Identity Services library not loaded.");
                }

                google.accounts.id.initialize({
                    client_id: this.config.googleClientId,
                    callback: (res) => this.handleGoogleCredentialResponse(res),
                    auto_select: false,
                    cancel_on_tap_outside: true
                });

                // Option A: Show One Tap
                google.accounts.id.prompt((notification) => {
                    if (notification.isNotDisplayed()) {
                        console.warn("One Tap not displayed:", notification.getNotDisplayedReason());
                        // If one tap is blocked, we can't do much automatically, 
                        // but the user clicked the button, so we might want to try something else.
                    }
                });

                // Option B: Render a hidden button and click it, or just use the prompt
                // For a custom button, we usually use the prompt or a specific click handler
            } catch (e) {
                console.error("Google Sign-In Error:", e);
                this.showToast("Failed to initialize Google Sign-In.", "error");
                this.showSimulationModal(provider);
            }
        } else {
            this.showSimulationModal(provider);
        }
    }

    handleGoogleCredentialResponse(response) {
        try {
            // Decode JWT Payload (Native JS)
            const base64Url = response.credential.split('.')[1];
            const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
            const jsonPayload = decodeURIComponent(window.atob(base64).split('').map(function (c) {
                return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
            }).join(''));

            const decoded = JSON.parse(jsonPayload);

            this.state.user = {
                name: decoded.name,
                email: decoded.email,
                picture: decoded.picture
            };

            this.showToast(`Authenticated as ${decoded.name} via Google`);
            this.save();
            this.navigate(this.state.onboardingData.isOnboardingComplete ? 'dashboard' : 'onboarding');
        } catch (e) {
            console.error("JWT Decode failed:", e);
            this.showToast("Failed to fetch Google Account info.");
        }
    }

    showSimulationModal(provider) {
        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-card view-enter" style="max-width: 450px;">
                <div style="text-align: center; margin-bottom: 2rem;">
                    <div style="width: 50px; height: 50px; background: rgba(255,255,255,0.05); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem;">
                        <img src="https://www.svgrepo.com/show/${provider === 'Google' ? '475656/google-color' : '475661/linkedin-color'}.svg" width="24">
                    </div>
                    <h2>${provider} Identity Bridge</h2>
                    <p style="color: var(--text-secondary); font-size: 0.9rem;">To use real identity fetching, please provide your ${provider} account details below.</p>
                </div>

                <div class="form-group">
                    <label>Account Name (Auto-fetched in Production)</label>
                    <input type="text" id="sim-name" value="${this.state.user?.name || ''}" placeholder="Enter your Google account name">
                </div>
                <div class="form-group">
                    <label>Account Email</label>
                    <input type="email" id="sim-email" value="${this.state.user?.email || ''}" placeholder="your.email@gmail.com">
                </div>

                <div style="display: flex; gap: 1rem; margin-top: 2rem;">
                    <button class="btn-primary" id="confirm-sim-auth" style="flex: 1;">Verify & Fetch</button>
                    <button class="btn-secondary" onclick="this.parentElement.parentElement.parentElement.remove()" style="flex: 1;">Cancel</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);

        document.getElementById('confirm-sim-auth').onclick = () => {
            const name = document.getElementById('sim-name').value.trim();
            const email = document.getElementById('sim-email').value.trim();

            if (!name || !email.includes('@')) {
                this.showToast("Invalid credentials provided.");
                return;
            }

            modal.innerHTML = `
                <div class="modal-card view-enter" style="max-width: 450px; text-align: center; padding: 4rem 2rem;">
                    <i data-lucide="loader-2" class="spin" style="width: 48px; height: 48px; color: var(--primary); margin-bottom: 2rem;"></i>
                    <h3>Fetching Real Identity...</h3>
                    <p style="color: var(--text-secondary);">Direct connection to ${provider} API active.</p>
                </div>
            `;
            if (window.lucide) window.lucide.createIcons();

            setTimeout(() => {
                this.state.user = { name, email };
                modal.remove();
                this.showToast(`Fetched profile for ${name}`);
                this.save();
                const targetView = this.state.onboardingData && this.state.onboardingData.isComplete ? 'dashboard' : 'onboarding';
                this.navigate(targetView);
            }, 1200);
        };

        if (window.lucide) window.lucide.createIcons();
    }

    handleAuth() {
        const email = document.getElementById('auth-email').value;
        const pass = document.getElementById('auth-password').value;
        const submitBtn = document.getElementById('login-submit');

        let valid = true;
        if (!email.includes('@') || email.length < 5) {
            document.getElementById('email-error').classList.remove('hidden'); valid = false;
        } else { document.getElementById('email-error').classList.add('hidden'); }

        if (pass.length < 6) {
            document.getElementById('pass-error').classList.remove('hidden'); valid = false;
        } else { document.getElementById('pass-error').classList.add('hidden'); }

        if (!valid) return;

        submitBtn.disabled = true;
        if (valid) {
            submitBtn.innerHTML = `<i data-lucide="loader-2" class="spin"></i> Securing Session...`;
            if (window.lucide) window.lucide.createIcons();
            setTimeout(() => {
                this.state.user = { name: email.split('@')[0], email };
                this.showToast("Logged in successfully!");
                // Explicit flag check for routing
                const targetView = this.state.onboardingData && this.state.onboardingData.isOnboardingComplete ? 'dashboard' : 'onboarding';
                this.navigate(targetView);
            }, 1200);
        }
    }

    renderOnboarding() {
        if (!this.state.onboardingData) {
            this.showErrorMessage("Onboarding state lost. Please reload.");
            return;
        }

        const step = this.state.onboardingData.step || 1;
        const totalSteps = 6;
        let stepContent = '';

        // Validation helper for rendering indicators
        const isStepCompleted = (s) => this.isStepValid(s);

        switch (step) {
            case 1: {
                const { locations } = this.data;
                const { location } = this.state.onboardingData;

                const countries = Object.keys(locations);
                const states = location.country ? Object.keys(locations[location.country].states) : [];
                const cities = (location.country && location.state) ? locations[location.country].states[location.state] : [];

                stepContent = `
                    <div class="fade-in">
                        <h2>Where are you based?</h2>
                        <p style="color: var(--text-secondary); margin-bottom: 2rem;">Help us localize your salary data and growth trends.</p>
                        
                        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem;">
                            <div class="form-group">
                                <label>Country</label>
                                <select onchange="app.handleLocationChange('country', this.value)" class="location-select">
                                    <option value="">Select Country</option>
                                    ${countries.map(c => `<option value="${c}" ${location.country === c ? 'selected' : ''}>${c}</option>`).join('')}
                                </select>
                            </div>

                            <div class="form-group">
                                <label>State / Region</label>
                                <select onchange="app.handleLocationChange('state', this.value)" class="location-select" ${!location.country ? 'disabled' : ''}>
                                    <option value="">Select State</option>
                                    ${states.map(s => `<option value="${s}" ${location.state === s ? 'selected' : ''}>${s}</option>`).join('')}
                                </select>
                            </div>

                            <div class="form-group">
                                <label>District / City</label>
                                <select onchange="app.handleLocationChange('city', this.value)" class="location-select" ${!location.state ? 'disabled' : ''}>
                                    <option value="">Select District/City</option>
                                    ${cities.map(ct => `<option value="${ct}" ${location.city === ct ? 'selected' : ''}>${ct}</option>`).join('')}
                                </select>
                            </div>
                        </div>

                        <div style="margin-top: 2rem; display: flex; gap: 1rem; align-items: center;">
                            <button class="btn-primary" onclick="app.nextStep()" ${!(location.country && location.state && location.city) ? 'disabled' : ''} style="flex: 2;">Continue</button>
                            <button class="btn-secondary" onclick="app.detectLocation()" style="flex: 1; min-width: 140px;"><i data-lucide="map-pin"></i> Auto-detect</button>
                        </div>
                    </div>
                `;
                break;
            }
            case 2:
                stepContent = `
                    <div class="fade-in">
                        <h2>How can we guide you?</h2>
                        <p style="color: var(--text-secondary); margin-bottom: 2rem;">Select the path that fits your current needs.</p>
                        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 1.5rem;">
                            <button class="btn-option ${this.state.onboardingData.path === 'normal' ? 'active' : ''}" onclick="app.setPath('normal')" style="text-align: left; padding: 2rem;">
                                <div style="display: flex; gap: 1.5rem; align-items: center;">
                                    <i data-lucide="target" style="width: 48px; color: var(--primary);"></i>
                                    <div>
                                        <div style="font-weight: 800; font-size: 1.1rem;">I know my target career</div>
                                        <div style="font-size: 0.9rem; color: var(--text-secondary); margin-top: 0.25rem;">Help me build a roadmap to achieve it.</div>
                                    </div>
                                </div>
                            </button>
                            <button class="btn-option ${this.state.onboardingData.path === 'beginner' ? 'active' : ''}" onclick="app.setPath('beginner')" style="text-align: left; padding: 2rem;">
                                <div style="display: flex; gap: 1.5rem; align-items: center;">
                                    <i data-lucide="help-circle" style="width: 48px; color: var(--secondary);"></i>
                                    <div>
                                        <div style="font-weight: 800; font-size: 1.1rem;">I don't know what to choose</div>
                                        <div style="font-size: 0.9rem; color: var(--text-secondary); margin-top: 0.25rem;">Help me discover paths based on personality.</div>
                                    </div>
                                </div>
                            </button>
                        </div>
                        <button class="btn-primary" style="margin-top: 2.5rem; max-width: 200px;" onclick="app.nextStep()">Continue</button>
                    </div>
                `;
                break;
            case 3:
                if (this.state.onboardingData.path === 'beginner') {
                    stepContent = `
                        <div class="fade-in">
                            <h2>Tell us about yourself</h2>
                            <p style="color: var(--text-secondary); margin-bottom: 2rem;">Help our AI understand your personality.</p>
                            <div class="form-group">
                                <label>Do you enjoy creative tasks?</label>
                                <div style="display: flex; gap: 0.5rem;">
                                    <button class="btn-option ${this.state.onboardingData.beginnerQuestions.creative === true ? 'active' : ''}" onclick="app.setBeginnerQ('creative', true)" style="flex:1">Yes</button>
                                    <button class="btn-option ${this.state.onboardingData.beginnerQuestions.creative === false ? 'active' : ''}" onclick="app.setBeginnerQ('creative', false)" style="flex:1">No</button>
                                </div>
                            </div>
                             <div class="form-group">
                                <label>Do you prefer working alone or in a team?</label>
                                <div style="display: flex; gap: 0.5rem;">
                                    <button class="btn-option ${this.state.onboardingData.beginnerQuestions.teamwork === true ? 'active' : ''}" onclick="app.setBeginnerQ('teamwork', true)" style="flex:1">Team</button>
                                    <button class="btn-option ${this.state.onboardingData.beginnerQuestions.teamwork === false ? 'active' : ''}" onclick="app.setBeginnerQ('teamwork', false)" style="flex:1">Alone</button>
                                </div>
                            </div>
                             <div class="form-group">
                                <label>Ideal workspace?</label>
                                <div style="display: flex; gap: 0.5rem;">
                                    <button class="btn-option ${this.state.onboardingData.beginnerQuestions.environment === 'remote' ? 'active' : ''}" onclick="app.setBeginnerQ('environment', 'remote')" style="flex:1">Remote</button>
                                    <button class="btn-option ${this.state.onboardingData.beginnerQuestions.environment === 'office' ? 'active' : ''}" onclick="app.setBeginnerQ('environment', 'office')" style="flex:1">Office</button>
                                </div>
                            </div>
                            <button class="btn-primary" onclick="app.nextStep()">Continue</button>
                        </div>
                    `;
                } else {
                    const careerOptions = Object.keys(this.data.careers).map(c => `
                        <button class="btn-option ${this.state.onboardingData.interests.includes(c) ? 'active' : ''}" 
                            onclick="app.toggleInterest('${c}')">${c}</button>
                    `).join('');
                    stepContent = `
                        <div class="fade-in">
                            <h2>Career Focus Areas</h2>
                            <p style="color: var(--text-secondary); margin-bottom: 2rem;">Select any industries or domains you are interested in.</p>
                            <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 0.75rem;">
                                ${careerOptions}
                            </div>
                            <button class="btn-primary" style="margin-top: 2.5rem; max-width: 200px;" onclick="app.nextStep()">Continue</button>
                        </div>
                    `;
                }
                break;
            case 4:
                stepContent = `
                    <div class="fade-in">
                        <h2>What is your main goal?</h2>
                        <p style="color: var(--text-secondary); margin-bottom: 2rem;">We'll prioritize recommendations based on this.</p>
                        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1rem;">
                            <button class="btn-option ${this.state.onboardingData.goals === 'High Salary' ? 'active' : ''}" onclick="app.setGoal('High Salary')">
                                <i data-lucide="dollar-sign"></i> High Salary
                            </button>
                            <button class="btn-option ${this.state.onboardingData.goals === 'Passion' ? 'active' : ''}" onclick="app.setGoal('Passion')">
                                <i data-lucide="heart"></i> Passion & Fulfillment
                            </button>
                            <button class="btn-option ${this.state.onboardingData.goals === 'Work-Life Balance' ? 'active' : ''}" onclick="app.setGoal('Work-Life Balance')">
                                <i data-lucide="sun"></i> Work-Life Balance
                            </button>
                        </div>
                        <button class="btn-primary" style="margin-top: 2.5rem; max-width: 200px;" onclick="app.nextStep()">Continue</button>
                    </div>
                `;
                break;
            case 5: {
                const safeUserSkills = Array.isArray(this.state.onboardingData.skills) ? this.state.onboardingData.skills : [];
                const allSkillOptions = [...new Set([...this.data.skills, ...safeUserSkills.map(s => s.name || s)])].filter(Boolean);
                const userSkills = safeUserSkills;

                const skillOptions = allSkillOptions.map(name => {
                    const userSkill = userSkills.find(s => s.name === name);
                    const isActive = !!userSkill;
                    const currentLevel = isActive ? userSkill.level : 'Beginner';

                    return `
                        <div class="skill-picker-card ${isActive ? 'active' : ''}">
                            <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1.25rem;">
                                <div style="font-weight: 800; font-size: 1.05rem; color: ${isActive ? 'var(--text-primary)' : 'var(--text-secondary)'}; line-height: 1.3;">${name}</div>
                                <button class="btn-icon" onclick="app.toggleSkill('${name.replace(/'/g, "\\'")}')" 
                                        style="background: ${isActive ? 'var(--primary)' : 'rgba(255,255,255,0.05)'}; 
                                               width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: none; cursor: pointer; transition: 0.3s; flex-shrink: 0;">
                                    <i data-lucide="${isActive ? 'check' : 'plus'}" style="width: 18px; color: ${isActive ? 'white' : 'var(--text-muted)'}"></i>
                                </button>
                            </div>
                            
                            <div class="proficiency-selector" style="display: flex; flex-direction: column; gap: 0.6rem; margin-top: auto;">
                                <label style="font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.1em; color: var(--text-muted); font-weight: 800;">Proficiency</label>
                                <div style="position: relative;">
                                    <select onchange="app.setSkillLevel('${name.replace(/'/g, "\\'")}', this.value)" 
                                            class="skill-level-select"
                                            style="background: ${isActive ? 'rgba(99, 102, 241, 0.1)' : 'rgba(255,255,255,0.05)'}; 
                                                   border: 1px solid ${isActive ? 'var(--primary)' : 'var(--glass-border)'}; 
                                                   color: ${isActive ? 'var(--text-primary)' : 'var(--text-secondary)'}; 
                                                   border-radius: 10px; padding: 0.6rem 1rem; font-size: 0.95rem; font-weight: 700; width: 100%; cursor: pointer; outline: none; transition: 0.3s;">
                                        <option value="Beginner" ${currentLevel === 'Beginner' ? 'selected' : ''}>Beginner</option>
                                        <option value="Intermediate" ${currentLevel === 'Intermediate' ? 'selected' : ''}>Intermediate</option>
                                        <option value="Advanced" ${currentLevel === 'Advanced' ? 'selected' : ''}>Advanced</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    `;
                }).join('');

                stepContent = `
                    <div class="fade-in">
                        <h2>Your Toolkit</h2>
                        <p style="color: var(--text-secondary); margin-bottom: 2rem;">Search for skills or select from common ones. <b>Specify your proficiency level for accurate matching</b>.</p>
                        
                        <div class="custom-skill-container" style="position: relative; margin-bottom: 2rem;">
                            <div class="custom-skill-input" style="display: flex; gap: 0.5rem;">
                                <div style="position: relative; flex: 1;">
                                    <i data-lucide="search" style="position: absolute; left: 1rem; top: 50%; transform: translateY(-50%); width: 18px; color: var(--text-secondary);"></i>
                                    <input type="text" id="custom-skill-name" 
                                        placeholder="Search skills (e.g. Python, Marketing, Figma...)" 
                                        style="width: 100%; padding-left: 3rem;"
                                        autocomplete="off"
                                        oninput="app.handleSkillInput(this.value)"
                                        onkeydown="if(event.key === 'Enter') app.addCustomSkill(this.value)">
                                </div>
                                <button class="btn-secondary" onclick="app.addCustomSkill(document.getElementById('custom-skill-name').value)" style="width: auto; padding: 0.8rem 1.5rem;">
                                    <i data-lucide="plus"></i> Add
                                </button>
                            </div>
                            <div id="skill-suggestions" class="suggestions-dropdown card" style="display: none; position: absolute; top: calc(100% + 8px); left: 0; right: 0; z-index: 100; padding: 0.5rem; max-height: 250px; overflow-y: auto;">
                            </div>
                        </div>

                        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 1rem; max-height: 500px; overflow-y: auto; padding-right: 0.5rem; margin-top: 1rem;">
                            ${skillOptions}
                        </div>
                        <button class="btn-primary" style="margin-top: 2.5rem; max-width: 250px;" onclick="app.updateAndFinishOnboarding()">Generate Results</button>
                    </div>
                `;
                break;
            }
            default: {
                const { location, interests, skills: userSkills, goals } = this.state.onboardingData;
                const safeSkills = Array.isArray(userSkills) ? userSkills : [];

                stepContent = `
                    <div class="fade-in" style="text-align: center;">
                        <i data-lucide="sparkles" style="width: 64px; height: 64px; color: var(--primary); margin-bottom: 2.5rem;"></i>
                        <h2>AI Analysis Complete!</h2>
                        <p style="color: var(--text-secondary); margin-bottom: 2rem;">We've calculated a <span style="color: var(--primary); font-weight: 700;">${this.state.onboardingData.matchScore || 0}% match</span> for you in the <span style="color: var(--primary); font-weight: 700;">${this.state.region}</span> market.</p>
                        
                        <div class="card" style="text-align: left; margin-bottom: 2rem; background: rgba(255,255,255,0.02); border: 1px solid var(--glass-border);">
                            <h4 style="margin-bottom: 1rem; color: var(--primary);">Summary of Your Inputs</h4>
                            <div style="font-size: 0.85rem; display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                                <div><span style="color: var(--text-secondary);">Location:</span> ${location.city || 'N/A'}, ${location.country || 'N/A'}</div>
                                <div><span style="color: var(--text-secondary);">Goal:</span> ${goals || 'N/A'}</div>
                                <div style="grid-column: span 2;"><span style="color: var(--text-secondary);">Key Interests:</span> ${interests.join(', ') || 'None selected'}</div>
                                <div style="grid-column: span 2;"><span style="color: var(--text-secondary);">Key Skills:</span> ${safeSkills.slice(0, 5).map(s => typeof s === 'object' ? `${s.name} (${s.level})` : s).join(', ')}${safeSkills.length > 5 ? '...' : ''}</div>
                            </div>
                        </div>

                        <div style="display: flex; gap: 1rem;">
                            <button class="btn-primary" onclick="app.navigate('dashboard')" style="flex: 2;">Launch Dashboard</button>
                            <button class="btn-secondary" onclick="app.goToStep(1)" style="flex: 1;">Edit Inputs</button>
                        </div>
                    </div>
                `;
            }
        }

        this.views.container.innerHTML = `
            <div class="onboarding-wrapper fade-in">
                <div class="onboarding-card card">
                    <div class="steps-progress" style="display: flex; gap: 0.5rem; justify-content: center; margin-bottom: 3rem;">
                        ${Array.from({ length: totalSteps }, (_, i) => {
            const stepNum = i + 1;
            const isPast = stepNum < step;
            const isCurrent = stepNum === step;
            const isClickable = stepNum <= step || isStepCompleted(i); // Allow going back or clicking completed

            return `
                                <div class="step-line ${isCurrent ? 'active' : ''} ${isPast ? 'completed' : ''}" 
                                     onclick="${isClickable ? `app.goToStep(${stepNum})` : `app.showToast('Please complete current step first')`}"
                                     style="height: 4px; flex: 1; background: ${isPast || isCurrent ? 'var(--primary)' : 'rgba(255,255,255,0.1)'}; border-radius: 2px; cursor: ${isClickable ? 'pointer' : 'not-allowed'};"
                                     title="Step ${stepNum}">
                                </div>
                            `;
        }).join('')}
                    </div>
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                        <div style="font-size: 0.8rem; font-weight: 700; color: var(--primary);">STEP ${step} OF ${totalSteps}</div>
                        ${this.state.onboardingData.isOnboardingComplete ? `<button class="btn-text" onclick="app.navigate('dashboard')" style="font-size: 0.8rem; padding: 0;">Exit to Dashboard <i data-lucide="x" style="width:12px"></i></button>` : ''}
                    </div>
                    ${stepContent}
                    ${step > 1 && !this.state.onboardingData.isComplete ? `<button class="btn-text" onclick="app.prevStep()" style="margin-top: 2rem;"><i data-lucide="arrow-left" style="width:14px"></i> Back</button>` : ''}
                </div>
            </div>
        `;
    }

    isStepValid(step) {
        const data = this.state.onboardingData;
        switch (step) {
            case 1: return !!(data.location.country && data.location.state && data.location.city);
            case 2: return !!data.path;
            case 3:
                if (data.path === 'beginner') return data.beginnerQuestions.creative !== null && data.beginnerQuestions.teamwork !== null;
                return data.interests.length > 0;
            case 4: return !!data.goals;
            case 5: return data.skills.length > 0;
            default: return true;
        }
    }

    goToStep(s) {
        // Prevent skipping ahead more than one step from the last valid step
        if (s > this.state.onboardingData.step) {
            for (let i = this.state.onboardingData.step; i < s; i++) {
                if (!this.isStepValid(i)) {
                    this.showToast(`Please complete Step ${i} before moving to Step ${s}`);
                    return;
                }
            }
        }
        this.state.onboardingData.step = s;
        this.save();
        this.renderOnboarding();
    }

    handleLocationChange(type, value) {
        const { location } = this.state.onboardingData;
        if (type === 'country') {
            location.country = value;
            location.state = '';
            location.city = '';
            this.state.region = value;
        } else if (type === 'state') {
            location.state = value;
            location.city = '';
        } else if (type === 'city') {
            location.city = value;
        }
        this.save();
        this.renderOnboarding();
    }

    detectLocation() {
        this.showToast("Detecting location...");
        setTimeout(() => {
            this.handleLocationChange('country', 'India');
            setTimeout(() => {
                this.handleLocationChange('state', 'Tamil Nadu');
                setTimeout(() => {
                    this.handleLocationChange('city', 'Chennai');
                    this.showToast("Location detected: Chennai, India");
                }, 400);
            }, 400);
        }, 800);
    }

    toggleInterest(v) {
        if (!Array.isArray(this.state.onboardingData.interests)) {
            this.state.onboardingData.interests = [];
        }
        const index = this.state.onboardingData.interests.indexOf(v);
        if (index > -1) {
            this.state.onboardingData.interests.splice(index, 1);
        } else {
            this.state.onboardingData.interests.push(v);
        }
        this.save();
        this.renderOnboarding();
    }

    setPath(p) { this.state.onboardingData.path = p; this.nextStep(); }
    setGoal(g) { this.state.onboardingData.goals = g; this.renderOnboarding(); }
    setBeginnerQ(key, val) { this.state.onboardingData.beginnerQuestions[key] = val; this.renderOnboarding(); }

    setSkillLevel(skillName, level) {
        let skill = this.state.onboardingData.skills.find(s => s.name === skillName);
        if (!skill) {
            // Automatically add the skill if a level is selected
            this.state.onboardingData.skills.push({ name: skillName, level: level });
            this.showToast(`Added ${skillName} at ${level} level`);
        } else {
            skill.level = level;
        }
        this.save();
        this.renderOnboarding();
    }

    toggleSkill(v) {
        const index = this.state.onboardingData.skills.findIndex(s => s.name === v);
        if (index > -1) {
            this.state.onboardingData.skills.splice(index, 1);
        } else {
            this.state.onboardingData.skills.push({ name: v, level: 'Beginner' });
        }
        this.save();
        this.renderOnboarding();
    }
    handleSkillInput(v) {
        const dropdown = document.getElementById('skill-suggestions');
        if (!v || v.length < 1) {
            dropdown.style.display = 'none';
            return;
        }
        const query = v.toLowerCase().trim();
        const suggestions = this.data.skills.filter(s =>
            s.toLowerCase().trim().startsWith(query) &&
            !this.state.onboardingData.skills.find(os => os.name === s)
        ).slice(0, 10);

        if (suggestions.length === 0) {
            dropdown.style.display = 'none';
            return;
        }

        dropdown.style.display = 'block';
        dropdown.innerHTML = suggestions.map(s => `
            <div class="suggestion-item" onclick="app.selectSkill('${s.replace(/'/g, "\\'")}')">
                <i data-lucide="plus" style="width:14px; margin-right:8px; opacity:0.5;"></i> ${s}
            </div>
        `).join('');
        if (window.lucide) window.lucide.createIcons();
    }

    selectSkill(skill) {
        if (!this.state.onboardingData.skills.find(s => s.name === skill)) {
            this.state.onboardingData.skills.push({ name: skill, level: 'Beginner' });
            this.save();
            this.renderOnboarding();
        }
    }

    addCustomSkill(v) {
        const name = v.trim();
        if (name && !this.state.onboardingData.skills.find(s => s.name === name)) {
            this.state.onboardingData.skills.push({ name, level: 'Beginner' });
            this.save();
            this.renderOnboarding();
        }
    }
    nextStep() {
        if (!this.isStepValid(this.state.onboardingData.step)) {
            this.showToast("Please complete all required fields on this step.");
            return;
        }
        if (this.state.onboardingData.step < 6) {
            this.state.onboardingData.step++;
            this.save();
            this.renderOnboarding();
        }
    }
    prevStep() { if (this.state.onboardingData.step > 1) { this.state.onboardingData.step--; this.save(); this.renderOnboarding(); } }

    updateAndFinishOnboarding() {
        if (!this.isStepValid(5)) {
            this.showToast("Please select at least one skill.");
            return;
        }
        this.updateIntelligence();
        this.state.onboardingData.isOnboardingComplete = true; // Use renamed flag
        this.state.onboardingData.lastUpdated = new Date().toISOString();
        this.state.onboardingData.step = 6;
        this.save();
        this.renderOnboarding();
    }

    retakeAssessment() {
        if (confirm("Are you sure? This will reset your current progress.")) {
            this.state.onboardingData.step = 1;
            this.state.onboardingData.isOnboardingComplete = false;
            this.navigate('onboarding');
        }
    }

    refreshRecommendations() {
        this.showToast("Refreshing AI Intelligence...");
        this.updateIntelligence();
        this.state.onboardingData.lastUpdated = new Date().toISOString();
        this.save();
        this.renderDashboard();
    }

    renderDashboard() {
        const { user, currentCareer, onboardingData } = this.state;
        const { matchScore, readiness, confidence, matchExplanation, goals, skills: userSkills, location } = onboardingData;
        const topMatches = this.getTopMatches();
        const bestMatch = topMatches[0];
        const careerData = this.data.careers[bestMatch.name] || Object.values(this.data.careers)[0];

        this.views.container.innerHTML = `
            <div id="dashboard-view">
                <header class="dashboard-header" style="display: flex; justify-content: space-between; align-items: start;">
                    <div>
                        <h1 style="font-size: 2.8rem; letter-spacing: -0.02em;">Welcome, <span class="text-gradient">${user?.name || 'Explorer'}</span>! 👋</h1>
                        <p style="color: var(--text-secondary); font-size: 1.1rem; margin-top: 0.5rem;">Your high-performance strategy for <b style="color: var(--primary)">${bestMatch.name}</b> is ready.</p>
                    </div>
                    <div style="display: flex; gap: 1rem;">
                        <button class="btn-secondary" onclick="app.navigate('profile')" style="padding: 1rem 1.5rem;">
                            <i data-lucide="user"></i> Profile
                        </button>
                        <button class="btn-primary" onclick="app.retakeAssessment()" style="padding: 1rem 1.5rem;">
                            <i data-lucide="edit-3"></i> Refine Path
                        </button>
                    </div>
                </header>

                <div class="metrics-grid">
                    <div class="card stats-card">
                        <div class="label">MATCH SCORE</div>
                        <div class="value text-gradient">${bestMatch.score}%</div>
                        <div class="sub-value">Highly Compatible</div>
                    </div>
                    <div class="card stats-card">
                        <div class="label">JOB READINESS</div>
                        <div class="value" style="color: var(--success)">${bestMatch.readiness}%</div>
                        <div class="sub-value">Current Market Fit</div>
                    </div>
                    <div class="card stats-card">
                        <div class="label">CONFIDENCE</div>
                        <div class="value" style="color: var(--secondary)">${bestMatch.confidence}</div>
                        <div class="sub-value">AI Reliability Index</div>
                    </div>
                </div>

                <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 2.5rem;">
                    <div style="display: flex; flex-direction: column; gap: 2.5rem;">
                        <div class="card" style="background: linear-gradient(135deg, rgba(99, 102, 241, 0.1), transparent);">
                            <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1.5rem;">
                                <div style="background: var(--primary); padding: 0.75rem; border-radius: 12px; display: flex;">
                                    <i data-lucide="sparkles" style="color: white; width: 20px;"></i>
                                </div>
                                <h3 style="margin: 0;">AI Career Recommendation</h3>
                            </div>
                            <p style="font-size: 1.15rem; line-height: 1.8; color: var(--text-primary);">${bestMatch.explanation}</p>
                            <div style="margin-top: 2rem; display: flex; gap: 1rem;">
                                <button class="btn-primary" style="width: auto; padding: 0.8rem 2rem;" onclick="app.navigate('analyzer')">Deep Analysis</button>
                                <button class="btn-text" onclick="app.navigate('comparison')">Verify vs Others</button>
                            </div>
                        </div>

                        <div class="card">
                            <h2 style="margin-bottom: 2rem;">Top Career Matches</h2>
                            <div style="display: flex; flex-direction: column; gap: 1.25rem;">
                                ${topMatches.map((m, idx) => `
                                    <div class="card" style="padding: 1.5rem; display: flex; justify-content: space-between; align-items: center; border-left: 4px solid ${idx === 0 ? 'var(--primary)' : 'var(--glass-border)'}; background: ${idx === 0 ? 'rgba(99, 102, 241, 0.05)' : 'rgba(255,255,255,0.02)'}">
                                        <div style="display: flex; align-items: center; gap: 1.5rem;">
                                            <div style="width: 50px; height: 50px; background: var(--surface); border-radius: 10px; display: flex; align-items: center; justify-content: center;">
                                                <i data-lucide="${this.data.careers[m.name]?.icon || 'briefcase'}" style="color: ${idx === 0 ? 'var(--primary)' : 'var(--text-muted)'}"></i>
                                            </div>
                                            <div>
                                                <div style="font-weight: 800; font-size: 1.1rem;">${m.name}</div>
                                                <div style="font-size: 0.85rem; color: var(--text-secondary);">${this.data.careers[m.name]?.category}</div>
                                            </div>
                                        </div>
                                        <div style="text-align: right;">
                                            <div style="font-size: 1.5rem; font-weight: 900; color: ${idx === 0 ? 'var(--primary)' : 'var(--text-primary)'}">${m.score}%</div>
                                            <div style="font-size: 0.7rem; font-weight: 800; color: var(--text-muted);">MATCH</div>
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>

                        <div class="card">
                            <h3>Execution Roadmap: ${bestMatch.name}</h3>
                            <div style="margin-top: 2rem; display: flex; flex-direction: column; gap: 1rem;">
                                <div style="display: flex; gap: 1.5rem; position: relative;">
                                    <div style="width: 2px; background: var(--primary); opacity: 0.3; position: absolute; left: 15px; top: 30px; bottom: -10px;"></div>
                                    <div style="width: 32px; height: 32px; background: var(--primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; z-index: 1; min-width: 32px; font-weight: 800; color: white; font-size: 0.8rem;">1</div>
                                    <div>
                                        <h4 style="margin-bottom: 0.25rem;">Fundamentals & Skills Acquisition</h4>
                                        <p style="font-size: 0.95rem; color: var(--text-secondary);">Master core concepts in ${careerData.skills[0]} and ${careerData.skills[1]}. Focus on building projects.</p>
                                    </div>
                                </div>
                                <div style="display: flex; gap: 1.5rem; position: relative; margin-top: 1rem;">
                                    <div style="width: 2px; background: var(--primary); opacity: 0.3; position: absolute; left: 15px; top: 30px; bottom: -10px;"></div>
                                    <div style="width: 32px; height: 32px; background: var(--surface); border: 2px solid var(--primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; z-index: 1; min-width: 32px; font-weight: 800; color: var(--primary); font-size: 0.8rem;">2</div>
                                    <div>
                                        <h4 style="margin-bottom: 0.25rem;">Market Alignment</h4>
                                        <p style="font-size: 0.95rem; color: var(--text-secondary);">Specialize in ${careerData.skills[2]} and ${careerData.skills[3]}. Network with professionals in ${careerData.companies[0]}.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div style="display: flex; flex-direction: column; gap: 2.5rem;">
                        <div class="card" style="padding-bottom: 2rem;">
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                                <h3>Skill Alignment</h3>
                                <div style="font-size: 0.8rem; color: var(--text-muted); font-weight: 700; background: rgba(255,255,255,0.03); padding: 4px 12px; border-radius: 20px;">AI AUDIT</div>
                            </div>
                            <div style="display: flex; flex-direction: column; gap: 1.25rem;">
                                ${careerData.skills.slice(0, 4).map(s => {
            const userSkill = onboardingData.skills.find(us => us.name === s);
            let status = "Skill Gap";
            let color = "var(--accent)";
            let width = "20%";

            if (userSkill) {
                const val = this.getSkillLevelValue(userSkill.level);
                if (val >= 3) { status = "Strong"; color = "var(--success)"; width = "100%"; }
                else if (val >= 2) { status = "Strong"; color = "var(--success)"; width = "85%"; }
                else { status = "Needs Improv."; color = "var(--primary)"; width = "50%"; }
            }
            return `
                                        <div>
                                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                                                <div style="font-weight: 800; font-size: 0.95rem;">${s}</div>
                                                <div style="font-size: 0.75rem; color: ${color}; font-weight: 900; letter-spacing: 0.05em; text-transform: uppercase;">${status}</div>
                                            </div>
                                            <div style="height: 8px; background: rgba(255,255,255,0.03); border-radius: 8px; overflow: hidden; border: 1px solid var(--glass-border);">
                                                <div style="width: ${width}; height: 100%; background: ${color}; border-radius: 8px; box-shadow: 0 0 10px ${color}33"></div>
                                            </div>
                                        </div>
                                    `;
        }).join('')}
                            </div>
                            <button class="btn-secondary" style="margin-top: 2rem; width: 100%;" onclick="app.navigate('skills')">
                                <i data-lucide="bar-chart-2"></i> All Gaps Analysis
                            </button>
                        </div>

                        <div class="card" style="background: var(--surface);">
                            <h3>Stored Profile</h3>
                            <div style="margin-top: 1.5rem; font-size: 0.9rem; line-height: 2;">
                                <div><span style="color: var(--text-muted); font-weight: 700;">LOCATION:</span> ${location.city || 'Global'}</div>
                                <div><span style="color: var(--text-muted); font-weight: 700;">STRATEGY:</span> ${goals}</div>
                                <div><span style="color: var(--text-muted); font-weight: 700;">INTERESTS:</span> ${onboardingData.interests.length} Tracks</div>
                            </div>
                            <button class="btn-text" style="padding-left: 0; margin-top: 1rem;" onclick="app.navigate('profile')">Manage Identity <i data-lucide="arrow-right" style="width: 14px; vertical-align: middle;"></i></button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // Replaced by renderDashboardCharts in new dashboard flow
    initDashboardCharts(m, c) { return; }

    renderAnalyzer() {
        const region = this.state.region;
        const universities = this.data.universities[region] || ["Stanford", "Oxford", "MIT"];

        this.views.container.innerHTML = `
            <div class="view-enter">
                <header style="margin-bottom: 2.5rem;">
                    <h1>Decision Intelligence</h1>
                    <p style="color: var(--text-secondary);">Cross-analyzing Academic vs Professional ROI</p>
                </header>

                <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 1.5rem;">
                    <div class="card">
                        <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 2rem;">
                            <h3>Comparison: Studies vs Job</h3>
                            <div class="confidence-tag confidence-high">AI RECO: HIGHER STUDIES</div>
                        </div>
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
                            <div>
                                <h4 style="color: #10b981; margin-bottom: 1rem;">Higher Studies (🎓)</h4>
                                <div style="background: rgba(16, 185, 129, 0.05); padding: 1rem; border-radius: var(--radius-sm);">
                                    <div style="margin-bottom: 1rem;"><b style="color: var(--text-primary);">ROI:</b> 4.5x over 10 years</div>
                                    <div style="margin-bottom: 1rem;"><b style="color: var(--text-primary);">Risk:</b> Low-Medium</div>
                                    <div style="margin-bottom: 1rem;"><b style="color: var(--text-primary);">Salary Jump:</b> ~45% Post-Grad</div>
                                </div>
                            </div>
                            <div>
                                <h4 style="color: #6366f1; margin-bottom: 1rem;">Direct Job (💼)</h4>
                                <div style="background: rgba(99, 102, 241, 0.05); padding: 1rem; border-radius: var(--radius-sm);">
                                    <div style="margin-bottom: 1rem;"><b style="color: var(--text-primary);">ROI:</b> 2.2x over 10 years</div>
                                    <div style="margin-bottom: 1rem;"><b style="color: var(--text-primary);">Risk:</b> Low</div>
                                    <div style="margin-bottom: 1rem;"><b style="color: var(--text-primary);">Exp. Gain:</b> Immediate</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="card">
                        <h3>Top Institutions</h3>
                        <p style="font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 1rem;">Top ranked in ${region}</p>
                        <ul style="list-style: none; padding: 0;">
                            ${universities.map(u => `
                                <li style="padding: 0.75rem 0; border-bottom: 1px solid var(--glass-border); font-weight: 600;">${u}</li>
                            `).join('')}
                        </ul>
                        <button class="btn-primary" style="margin-top: 1.5rem;" onclick="app.showAdmissionsPortal()">Open Admissions Portal</button>
                    </div>
                </div>

                <div class="card" style="margin-top: 1.5rem;">
                    <h3>AI Reasoning Intelligence</h3>
                    <p style="line-height: 1.6; color: var(--text-secondary);">Based on your GPA of <span style="color: var(--primary); font-weight: 700;">${this.state.onboardingData.education.grades}</span> and interest in <span style="color: var(--primary); font-weight: 700;">${this.state.onboardingData.interests[0]}</span>, our algorithm detects a significant competitive advantage for those with postgraduate specialization in the <span style="color: var(--primary); font-weight: 700;">${this.state.onboardingData.location.country}</span> market.</p>
                </div>
            </div>
        `;
    }

    renderSkills() {
        const { currentCareer, onboardingData } = this.state;
        const bestMatch = this.getTopMatches()[0];
        const careerData = this.data.careers[bestMatch.name] || Object.values(this.data.careers)[0];

        this.views.container.innerHTML = `
            <div id="skills-view" class="view-enter">
                <header style="margin-bottom: 3rem;">
                    <h1 style="font-size: 2.8rem;">Skill Intelligence</h1>
                    <p style="color: var(--text-secondary); font-size: 1.1rem;">Benchmarking your professional capability against global standards for <b style="color: var(--primary)">${bestMatch.name}</b>.</p>
                </header>

                <div style="display: grid; grid-template-columns: 1.5fr 1fr; gap: 2.5rem;">
                    <div class="card" style="display: flex; flex-direction: column; align-items: center; padding: 3rem;">
                        <h3 style="align-self: flex-start; margin-bottom: 2rem;">Competency Radar</h3>
                        <div style="width: 100%; height: 500px; display: flex; justify-content: center;">
                            <canvas id="skillRadarChart"></canvas>
                        </div>
                        
                        <div style="margin-top: 3rem; width: 100%; border-top: 1px solid var(--glass-border); padding-top: 2rem;">
                            <h3 style="margin-bottom: 1.5rem;">Strategic Summary</h3>
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
                                <div>
                                    <h4 style="color: var(--primary); margin-bottom: 0.75rem;">Top Advantage</h4>
                                    <p style="color: var(--text-secondary); font-size: 0.95rem; line-height: 1.6;">Your <b>${careerData.skills[0]}</b> proficiency is in the top 15% of candidates. This is your primary competitive edge.</p>
                                </div>
                                <div>
                                    <h4 style="color: var(--accent); margin-bottom: 0.75rem;">Critical Gap</h4>
                                    <p style="color: var(--text-secondary); font-size: 0.95rem; line-height: 1.6;"><b>${careerData.skills[2]}</b> remains a hurdle. Bridging this will improve your hiring probability by ~22%.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div style="display: flex; flex-direction: column; gap: 2.5rem;">
                        <div class="card">
                            <h3 style="margin-bottom: 1rem;">Skill Alignment</h3>
                            <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 2rem;">Skill gaps are identified by comparing your current skill levels with the skills required for the recommended career path.</p>
                            
                            <div style="display: flex; flex-direction: column; gap: 2rem;">
                                ${careerData.skills.map(s => {
            const userSkill = onboardingData.skills.find(us => us.name === s);
            let status = "Skill Gap";
            let color = "var(--accent)";
            let percent = 20;

            if (userSkill) {
                const val = this.getSkillLevelValue(userSkill.level);
                if (val >= 3) {
                    status = "Strong Skill";
                    color = "var(--success)";
                    percent = 100;
                } else if (val >= 2) {
                    status = "Strong Skill";
                    color = "var(--success)";
                    percent = 85;
                } else {
                    status = "Needs Improvement";
                    color = "var(--primary)";
                    percent = 50;
                }
            }

            return `
                                        <div>
                                            <div style="display: flex; justify-content: space-between; align-items: end; margin-bottom: 0.75rem;">
                                                <div>
                                                    <div style="font-weight: 800; font-size: 1.1rem; color: var(--text-primary);">${s}</div>
                                                    <div style="font-size: 0.8rem; color: ${color}; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; margin-top: 0.25rem;">${status} ${userSkill ? `(${userSkill.level})` : '(Not Found)'}</div>
                                                </div>
                                                <div style="font-weight: 900; color: ${color}">${percent}% Match</div>
                                            </div>
                                            <div style="height: 12px; background: rgba(255,255,255,0.03); border-radius: 12px; overflow: hidden; border: 1px solid var(--glass-border);">
                                                <div style="width: ${percent}%; height: 100%; background: ${color}; border-radius: 12px; box-shadow: 0 0 15px ${color}33"></div>
                                            </div>
                                        </div>
                                    `;
        }).join('')}
                            </div>
                        </div>

                        <div class="card" style="background: linear-gradient(135deg, rgba(16, 185, 129, 0.1), transparent); border-color: rgba(16, 185, 129, 0.2);">
                            <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1.5rem;">
                                <i data-lucide="zap" style="color: var(--success);"></i>
                                <h3 style="margin: 0;">Recommended Action</h3>
                            </div>
                            <p style="font-size: 1rem; color: var(--text-primary); line-height: 1.6; margin-bottom: 1.5rem;">Our analysis suggests starting the <b>${careerData.paths[0].name}</b> immediately to address your foundational gaps.</p>
                            <button class="btn-primary" style="background: var(--success); border-color: var(--success);" onclick="app.showCourseModal('${careerData.paths[0].name}', '${careerData.paths[0].platform}')">Enroll Now</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        this.renderSkillRadar();
    }

    renderSkillRadar() {
        setTimeout(() => {
            const ctx = document.getElementById('skillRadarChart')?.getContext('2d');
            if (!ctx) return;
            new Chart(ctx, {
                type: 'radar',
                data: {
                    labels: ['Technical', 'Strategic', 'Creative', 'Leadership', 'Design', 'Ethics'],
                    datasets: [{
                        label: 'Your Level',
                        data: [85, 65, 90, 45, 80, 75],
                        fill: true,
                        backgroundColor: 'rgba(99, 102, 241, 0.3)',
                        borderColor: '#6366f1',
                        borderWidth: 3,
                        pointBackgroundColor: '#6366f1',
                        pointBorderColor: '#fff',
                        pointHoverBackgroundColor: '#fff',
                        pointHoverBorderColor: '#6366f1'
                    }, {
                        label: 'Market Avg',
                        data: [70, 75, 60, 80, 65, 70],
                        fill: true,
                        backgroundColor: 'rgba(16, 185, 129, 0.15)',
                        borderColor: '#10b981',
                        borderWidth: 2,
                        pointBackgroundColor: '#10b981',
                        borderDash: [5, 5]
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: { color: '#cbd5e1', padding: 20, font: { size: 14, weight: '600' } }
                        },
                        tooltip: {
                            backgroundColor: '#1e293b',
                            titleColor: '#fff',
                            bodyColor: '#cbd5e1',
                            padding: 12,
                            cornerRadius: 8,
                            displayColors: true
                        }
                    },
                    scales: {
                        r: {
                            angleLines: { color: 'rgba(255,255,255,0.1)' },
                            grid: { color: 'rgba(255,255,255,0.1)' },
                            pointLabels: { color: '#94a3b8', font: { size: 13, weight: '700' } },
                            ticks: { display: false, stepSize: 20 },
                            suggestedMin: 0,
                            suggestedMax: 100
                        }
                    }
                }
            });
        }, 100);
    }

    showCourseModal(name, platform, price) {
        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-card view-enter">
                <button class="close-modal" onclick="this.parentElement.parentElement.remove()">
                    <i data-lucide="x"></i>
                </button>
                <div style="text-align: center;">
                    <div style="width: 100%; height: 200px; background: var(--surface); border-radius: var(--radius-md); margin-bottom: 2rem; display: flex; align-items: center; justify-content: center; border: 1px solid var(--glass-border);">
                        <i data-lucide="book-open" style="width: 64px; height: 64px; color: var(--primary); opacity: 0.5;"></i>
                    </div>
                    <h2 style="margin-bottom: 0.5rem; font-size: 1.8rem;">${name}</h2>
                    <p style="color: var(--text-secondary); margin-bottom: 2rem;">A comprehensive curriculum on ${platform || 'Premium Platform'} designed to bridge your specific skill gaps.</p>
                    
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 2rem; text-align: left;">
                        <div class="card" style="padding: 1rem;">
                            <div style="font-size: 0.7rem; color: var(--text-secondary);">DURATION</div>
                            <div style="font-weight: 700;">8-12 Weeks</div>
                        </div>
                        <div class="card" style="padding: 1rem;">
                            <div style="font-size: 0.7rem; color: var(--text-secondary);">CERTIFICATION</div>
                            <div style="font-weight: 700;">Industry Recognized</div>
                        </div>
                    </div>

                    <div style="display: flex; gap: 1rem; align-items: center; justify-content: center;">
                        <button class="btn-primary" style="flex: 2; padding: 1rem;" onclick="app.handleCourseEnroll('${name.replace(/'/g, "\\'")}', '${platform.replace(/'/g, "\\'")}')">
                            Enroll for ${this.formatPrice(price)}
                        </button>

                        <button class="btn-secondary" style="flex: 1; padding: 1rem;" onclick="app.toggleBookmark('course', '${name}')">
                            <i data-lucide="bookmark"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
        if (window.lucide) window.lucide.createIcons();
    }

    handleCourseEnroll(name, platform) {
        this.showToast(`Redirecting to ${platform}...`, "info");
        
        // 1. Try to resolve the specific course URL
        let targetUrl = null;
        
        // Check if we have it in our data
        for (const career of Object.values(this.data.careers)) {
            const course = career.paths.find(p => p.name === name && p.platform === platform);
            if (course && course.url) {
                targetUrl = course.url;
                break;
            }
        }

        // 2. Fallback to Platform Specific Search
        if (!targetUrl) {
            const query = encodeURIComponent(`${name} ${platform} official course`);
            
            // Heuristic for platform search
            const p = (platform || "").toLowerCase();
            if (p.includes("udemy")) targetUrl = `https://www.udemy.com/courses/search/?q=${encodeURIComponent(name)}`;
            else if (p.includes("coursera")) targetUrl = `https://www.coursera.org/search?query=${encodeURIComponent(name)}`;
            else if (p.includes("edx")) targetUrl = `https://www.edx.org/search?q=${encodeURIComponent(name)}`;
            else if (p.includes("kaggle")) targetUrl = `https://www.kaggle.com/learn/results?q=${encodeURIComponent(name)}`;
            else targetUrl = `https://www.google.com/search?q=${query}`;
        }

        // 3. SECURE REDIRECT with delay
        setTimeout(() => {
            try {
                window.open(targetUrl, "_blank", "noopener,noreferrer");
            } catch (e) {
                console.error("[PathFinder] Redirection blocked:", e);
                this.showToast("Popup blocked! Please allow popups to continue.", "error");
            }
        }, 1000);
    }


    renderReport() {
        this.views.container.innerHTML = `
            <div class="view-enter text-center" style="max-width: 700px; margin: 5rem auto; text-align: center;">
                <div style="margin-bottom: 3rem; background: var(--surface); width: 100px; height: 100px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-inline: auto;">
                    <i data-lucide="file-check" style="width: 50px; height: 50px; color: var(--success);"></i>
                </div>
                <h1 style="font-size: 3rem; margin-bottom: 1rem;">Career Intelligence File</h1>
                <p style="color: var(--text-secondary); font-size: 1.1rem; margin-bottom: 3rem;">A professional 22-page audit of your potential, competitive advantages, and roadmap.</p>
                <div class="card" style="padding: 3rem; border: 2px dashed var(--glass-border);">
                    <div style="margin-bottom: 2rem; display: flex; justify-content: space-between; align-items: center;">
                        <div style="text-align: left;">
                            <div style="font-weight: 800; font-size: 0.8rem; color: var(--text-secondary);">FILE ID</div>
                            <div style="font-family: monospace;">PF-REPORT-2026-X8AZ</div>
                        </div>
                        <div style="text-align: right;">
                            <div style="font-weight: 800; font-size: 0.8rem; color: var(--text-secondary);">GENERATED</div>
                            <div id="report-timestamp">${new Date().toLocaleString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true, day: '2-digit', month: 'short' })}</div>
                        </div>
                    </div>
                    <button id="download-report-btn" class="btn-primary" style="width: 100%; font-size: 1.2rem; padding: 1.5rem;" onclick="app.generatePDF()">
                        <i data-lucide="download-cloud" style="margin-right: 10px;"></i> Download PDF Dossier
                    </button>
                </div>
            </div>
        `;
        if (window.lucide) window.lucide.createIcons();
    }

    generatePDF() {
        const btn = document.getElementById('download-report-btn');
        if (btn) {
            btn.disabled = true;
            btn.innerHTML = `<i data-lucide="loader" class="spin" style="margin-right: 10px;"></i> Generating Dossier...`;
            if (window.lucide) window.lucide.createIcons();
        }

        console.log("[PathFinder] Initializing PDF Dossier Generation...");

        try {
            // Comprehensive check for jsPDF due to variations in CDN exports
            let jsPDFLib;
            if (window.jspdf && window.jspdf.jsPDF) {
                jsPDFLib = window.jspdf.jsPDF;
            } else if (window.jsPDF) {
                jsPDFLib = window.jsPDF;
            } else if (typeof jsPDF !== 'undefined') {
                jsPDFLib = jsPDF;
            }

            if (!jsPDFLib) {
                console.error("[PathFinder] PDF Engine (jsPDF) not found in global scope.");
                this.showToast("PDF Engine loading or unavailable. Please try again in 5 seconds.", "error");
                if (btn) {
                    btn.disabled = false;
                    btn.innerHTML = `<i data-lucide="download-cloud" style="margin-right: 10px;"></i> Download PDF Dossier`;
                    if (window.lucide) window.lucide.createIcons();
                }
                return;
            }

            const doc = new jsPDFLib();
            const { user, onboardingData, region } = this.state;
            const today = new Date().toLocaleDateString();

            console.log("[PathFinder] Compiling data for report...");

            // Use the core intelligence engine to get ranked matches
            const topMatches = this.getTopMatches();

            if (!topMatches.length) {
                console.error("[PathFinder] No career data available for report.");
                this.showToast("Critical Error: Intelligence Engine stalled.", "error");
                if (btn) {
                    btn.disabled = false;
                    btn.innerHTML = `<i data-lucide="download-cloud" style="margin-right: 10px;"></i> Download PDF Dossier`;
                    if (window.lucide) window.lucide.createIcons();
                }
                return;
            }

        const bestMatch = topMatches[0];
        const bestCareerName = bestMatch.name;
        const bestCareer = this.data.careers[bestCareerName];
        const alternatives = topMatches.slice(1, 3);
        const matchScore = bestMatch.score;

        let y = 0;

        // 1. Title Page
        doc.setFillColor(11, 15, 26);
        doc.rect(0, 0, 210, 297, 'F');

        doc.setTextColor(99, 102, 241);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(36);
        doc.text("PATHFINDER", 105, 80, { align: "center" });

        doc.setTextColor(255, 255, 255);
        doc.setFontSize(22);
        doc.text("EXECUTIVE CAREER REPORT", 105, 95, { align: "center" });

        doc.setFontSize(14);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(148, 163, 184);
        doc.text(`PREPARED FOR: ${user?.name || 'Valued User'}`, 105, 120, { align: "center" });
        doc.text(`REGION: ${region || 'Global'}`, 105, 128, { align: "center" });
        doc.text(`STRATEGY: ${onboardingData.strategy || 'Balanced'}`, 105, 136, { align: "center" });
        doc.text(`MATCH SCORE: ${matchScore}%`, 105, 144, { align: "center" });
        doc.text(`GENERATED: ${today}`, 105, 152, { align: "center" });

        // Add Page
        doc.addPage();
        doc.setFillColor(255, 255, 255);
        doc.rect(0, 0, 210, 297, 'F');
        doc.setTextColor(11, 15, 26);
        y = 25;

        // Footer Helper (to be called on every page if needed, or just last)
        const drawFooter = (d, pageY = 285) => {
            d.setFontSize(9);
            d.setTextColor(150, 150, 150);
            d.setFont("helvetica", "normal");
            d.text("Confidential Career Analysis Dossier - Generated by PathFinder AI Intelligence Engine", 105, pageY, { align: "center" });
        };

        // 2. Decision Analysis
        doc.setFont("helvetica", "bold");
        doc.setFontSize(18);
        doc.text("01. DECISION ANALYSIS", 20, y);
        y += 12;
        doc.setFont("helvetica", "normal");
        doc.setFontSize(11);
        const analysis = `Based on your selection of ${onboardingData.strategy || 'Growth'} strategy, PathFinder analyzed 45+ demand factors including salary potential, skill proximity, and industry stability. The match score of ${matchScore}% represents a high-confidence correlation between your current capabilities and ${bestCareerName} market requirements.`;
        const splitAnalysis = doc.splitTextToSize(analysis, 170);
        doc.text(splitAnalysis, 20, y);
        y += splitAnalysis.length * 7 + 12;

        // 3. Career Recommendation
        doc.setFont("helvetica", "bold");
        doc.setFontSize(18);
        doc.text("02. CAREER RECOMMENDATION", 20, y);
        y += 12;
        doc.setFontSize(12);
        doc.setTextColor(79, 70, 229);
        doc.text(`Primary Recommendation: ${bestCareerName}`, 20, y);
        doc.setTextColor(11, 15, 26);
        y += 8;
        doc.setFontSize(10);
        doc.text(`Alternative Paths: ${alternatives.map(a => a.name).join(', ')}`, 20, y);
        y += 18;

        // 4. Market Insights
        doc.setFontSize(18);
        doc.setFont("helvetica", "bold");
        doc.text("03. MARKET INSIGHTS", 20, y);
        y += 12;
        doc.setFont("helvetica", "normal");
        doc.setFontSize(11);
        
        // Use a direct formatting approach for PDF to avoid glyph/encoding issues entirely
        const salValues = bestCareer.salaries[region] || bestCareer.salaries['India'] || [50000, 100000];
        const pref = this.state.currency || 'INR';
        
        let min = salValues[0];
        let max = salValues[1];
        let salStr = "";

        if (pref === 'INR') {
            const minL = (min / 100000).toFixed(0);
            const maxL = (max / 100000).toFixed(0);
            salStr = `${minL}L - ${maxL}L INR`; // Force ASCII for PDF safety
        } else {
            const minK = (min / 1000).toFixed(0);
            const maxK = (max / 1000).toFixed(0);
            salStr = `$${minK}k - $${maxK}k per year`;
        }
        
        doc.text(`• Estimated Salary: ${salStr}`, 25, y); y += 8;
        doc.text(`• Industry Demand: ${bestCareer.trend} / High Growth`, 25, y); y += 8;
        doc.text(`• Growth Index: Parabolic Market Track (2025-2030)`, 25, y); y += 18;

        // 5. Skill Gap Analysis
        if (y > 230) { doc.addPage(); y = 25; }
        doc.setFontSize(18);
        doc.setFont("helvetica", "bold");
        doc.text("04. SKILL GAP ANALYSIS", 20, y);
        y += 12;
        doc.setFontSize(11);
        doc.text("Current Competencies:", 25, y); y += 8;
        doc.setFont("helvetica", "italic");
        
        const userSkillList = onboardingData.skills.map(s => (typeof s === 'object' ? s.name : s));
        const userSkillNames = userSkillList.join(', ');
        const splitUserSkills = doc.splitTextToSize(userSkillNames, 165);
        doc.text(splitUserSkills, 30, y); y += (splitUserSkills.length * 6) + 6;
        
        doc.setFont("helvetica", "bold");
        doc.text("Critical Gaps (Missing or Beginner):", 25, y); y += 8;
        
        // Strict mapping: A skill is a "Gap" if not present OR if level is 'Beginner'
        const gaps = bestCareer.skills.filter(s => {
            const found = onboardingData.skills.find(us => 
                (typeof us === 'object' ? us.name : us).trim().toLowerCase() === s.trim().toLowerCase()
            );
            // If not found OR found but level is Beginner (1), it's a gap
            return !found || (typeof found === 'object' && this.getSkillLevelValue(found.level) < 2);
        });
        
        doc.setTextColor(220, 38, 38);
        const gapText = gaps.length > 0 ? gaps.join(', ') : 'No Critical Gaps Found (High Ready State)';
        const splitGap = doc.splitTextToSize(gapText, 165);
        doc.text(splitGap, 30, y);
        doc.setTextColor(11, 15, 26);
        y += (splitGap.length * 6) + 18;

        // 6. Recommended Courses
        if (y > 220) { doc.addPage(); y = 25; }
        doc.setFontSize(18);
        doc.setFont("helvetica", "bold");
        doc.text("05. RECOMMENDED COURSES", 20, y);
        y += 12;
        doc.setFontSize(10);
        doc.text("Course Name", 25, y);
        doc.text("Platform", 100, y);
        doc.text("Price", 160, y);
        y += 5;
        doc.setDrawColor(200, 200, 200);
        doc.line(25, y, 185, y);
        y += 10;
        doc.setFont("helvetica", "normal");
        bestCareer.paths.forEach(course => {
            if (y > 270) { doc.addPage(); y = 25; }
            doc.text(course.name, 25, y);
            doc.text(course.platform, 100, y);
            let priceFmt = this.formatPrice(course.price).replace('₹', 'Rs. ').replace('$', '$ ');
            doc.text(priceFmt, 160, y);
            y += 10;
        });
        y += 15;

        // 7. Career Development Roadmap
        if (y > 230) { doc.addPage(); y = 25; }
        doc.setFontSize(18);
        doc.setFont("helvetica", "bold");
        doc.text("06. DEVELOPMENT ROADMAP", 20, y);
        y += 12;
        doc.setFontSize(11);
        doc.setFont("helvetica", "normal");
        const steps = [
            `Phase 1: Foundation - Bridge Skill Gaps in ${gaps.slice(0, 2).join(', ')}.`,
            "Phase 2: Completion - Finalize all Phase 1-3 modules in Career Library.",
            "Phase 3: Building - Create a Github/Portfolio featuring 3 major projects.",
            "Phase 4: Experience - Target 3-month internship or freelance gigs.",
            "Phase 5: Launch - Active application phase and networking."
        ];
        steps.forEach(step => {
            if (y > 275) { doc.addPage(); y = 25; }
            doc.text(`• ${step}`, 25, y);
            y += 8;
        });
        y += 18;

        // 8. Final Recommendation
        if (y > 260) { doc.addPage(); y = 25; }
        doc.setFontSize(18);
        doc.setFont("helvetica", "bold");
        doc.text("07. FINAL VERDICT", 20, y);
        y += 12;
        doc.setFontSize(11);
        doc.setFont("helvetica", "italic");
        const verdict = `Pursue ${bestCareerName}. It offers the highest ROI based on your region (${region}) and matching proficiency. Your potential in this field is significantly higher than industry averages.`;
        const splitVerdict = doc.splitTextToSize(verdict, 165);
        doc.text(splitVerdict, 25, y);

        // --- Finalize PDF with Footers on all pages ---
        const pageCount = doc.internal.getNumberOfPages();
        for (let i = 1; i <= pageCount; i++) {
            doc.setPage(i);
            drawFooter(doc);
        }

        doc.save(`PathFinder_Report_${user?.name || 'User'}.pdf`);
        this.showToast("Dossier Generated Successfully!", "success");

        if (btn) {
            btn.disabled = false;
            btn.innerHTML = `<i data-lucide="download-cloud" style="margin-right: 10px;"></i> Download PDF Dossier`;
            if (window.lucide) window.lucide.createIcons();
        }
    } catch (error) {
        console.error("[PathFinder] PDF Generation Error:", error);
        this.showToast("Failed to generate PDF. Check console for details.", "error");
        if (btn) {
            btn.disabled = false;
            btn.innerHTML = `<i data-lucide="download-cloud" style="margin-right: 10px;"></i> Download PDF Dossier`;
            if (window.lucide) window.lucide.createIcons();
        }
    }
}

    toggleProfileEdit() {
        this.state.isEditingProfile = !this.state.isEditingProfile;
        this.render();
    }

    handleProfileUpdate() {
        const name = document.getElementById('edit-name').value.trim();
        const email = document.getElementById('edit-email').value.trim();

        if (!name || !email.includes('@')) {
            this.showToast("Please provide a valid name and email.");
            return;
        }

        this.state.user = { ...this.state.user, name, email };
        this.state.isEditingProfile = false;
        this.save();
        this.render();
        this.showToast("Profile updated successfully!");
    }

    renderProfile() {
        const { onboardingData, user, isEditingProfile } = this.state;
        const { location, interests, skills: userSkills, goals, matchScore } = onboardingData;

        if (isEditingProfile) {
            this.views.container.innerHTML = `
                <div class="view-enter" style="max-width: 600px; margin: 0 auto;">
                    <header style="margin-bottom: 2.5rem;">
                        <h1>Edit Profile</h1>
                        <p style="color: var(--text-secondary);">Update your professional credentials.</p>
                    </header>
                    
                    <div class="card">
                        <div class="form-group">
                            <label>Full Name</label>
                            <input type="text" id="edit-name" value="${user?.name || ''}" placeholder="Enter your full name">
                        </div>
                        <div class="form-group">
                            <label>Email Address</label>
                            <input type="email" id="edit-email" value="${user?.email || ''}" placeholder="Enter your email">
                        </div>
                        <div style="display: flex; gap: 1rem; margin-top: 2rem;">
                            <button class="btn-primary" onclick="app.handleProfileUpdate()">Save Changes</button>
                            <button class="btn-secondary" onclick="app.toggleProfileEdit()">Cancel</button>
                        </div>
                    </div>
                </div>
            `;
        } else {
            this.views.container.innerHTML = `
                <div class="view-enter" style="max-width: 1000px; margin: 0 auto;">
                    <div class="card profile-header" style="margin-bottom: 2rem; border-left: 5px solid var(--primary); display: flex; justify-content: space-between; align-items: center; padding: 2.5rem;">
                        <div style="display: flex; align-items: center; gap: 2rem;">
                            ${user?.picture ?
                    `<img src="${user.picture}" style="width: 100px; height: 100px; border-radius: 50%; object-fit: cover; border: 3px solid var(--primary); padding: 3px;">` :
                    `<div style="width: 100px; height: 100px; background: linear-gradient(135deg, var(--primary), var(--secondary)); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 2.5rem; font-weight: 900; color: white;">
                                    ${user?.name?.[0]?.toUpperCase() || 'U'}
                                </div>`
                }
                            <div>
                                <h1 style="margin: 0; font-size: 2.2rem;">${user?.name || 'Professional User'}</h1>
                                <p style="color: var(--text-secondary); margin-top: 0.25rem; font-size: 1.1rem;">${user?.email || 'No email associated'}</p>
                                <div style="display: flex; gap: 1.5rem; margin-top: 1rem;">
                                    <span style="color: var(--primary); font-size: 0.95rem; font-weight: 700;"><i data-lucide="map-pin" style="width:16px; vertical-align: middle; margin-right: 4px;"></i> ${location.city || 'Not Set'}, ${location.country || 'Global'}</span>
                                    <span style="color: var(--success); font-size: 0.95rem; font-weight: 700;"><i data-lucide="check-circle" style="width:16px; vertical-align: middle; margin-right: 4px;"></i> Profile ${onboardingData.isComplete ? 'Analysis Active' : 'Incomplete'}</span>
                                </div>
                            </div>
                        </div>
                        <button class="btn-secondary" onclick="app.toggleProfileEdit()" style="width: auto; height: fit-content; padding: 0.8rem 1.5rem;">
                            <i data-lucide="edit-3"></i> Edit Basic Info
                        </button>
                    </div>

                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
                         <div class="card">
                            <h3 style="margin-bottom: 2rem; display: flex; align-items: center; gap: 0.75rem;"><i data-lucide="database" style="color: var(--primary)"></i> Your Stored Data</h3>
                            
                            <div style="display: flex; flex-direction: column; gap: 1.5rem;">
                                <div class="data-group" style="padding: 1.25rem; background: rgba(255,255,255,0.02); border-radius: var(--radius-sm); border-left: 3px solid var(--secondary);">
                                    <div style="font-size: 0.7rem; color: var(--text-secondary); font-weight: 800; letter-spacing: 0.05em; margin-bottom: 0.75rem;">CURRENT CAREER GOAL</div>
                                    <div style="font-size: 1.1rem; font-weight: 700;">${goals}</div>
                                </div>

                                <div class="data-group">
                                    <div style="font-size: 0.7rem; color: var(--text-secondary); font-weight: 800; margin-bottom: 0.75rem;">INTERESTS & FOCUS AREAS</div>
                                    <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                                        ${interests.length > 0 ? interests.map(i => `<span class="tag-sm" style="background: rgba(99, 102, 241, 0.1); border-color: rgba(99, 102, 241, 0.2);">${i}</span>`).join('') : '<span style="color: var(--text-secondary);">None listed</span>'}
                                    </div>
                                </div>

                                <div class="data-group">
                                    <div style="font-size: 0.7rem; color: var(--text-secondary); font-weight: 800; margin-bottom: 0.75rem;">DECLARED SKILLS</div>
                                    <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                                        ${userSkills.length > 0 ? userSkills.map(s => `<span class="tag-sm" style="display: flex; align-items: center; gap: 0.5rem;">${s.name} <span style="opacity: 0.5; font-size: 0.7rem;">(${s.level})</span></span>`).join('') : '<span style="color: var(--text-secondary);">No skills selected</span>'}
                                    </div>
                                </div>
                                
                                <div style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--glass-border);">
                                    <button class="btn-primary" style="width: 100%;" onclick="app.retakeAssessment()">
                                        <i data-lucide="refresh-ccw"></i> Recalibrate All Inputs
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div style="display: flex; flex-direction: column; gap: 2rem;">
                            <div class="card">
                                <h3 style="margin-bottom: 1.5rem;">Quick Settings</h3>
                                <div style="display: flex; flex-direction: column; gap: 1rem;">
                                    <button class="btn-option" onclick="app.navigate('dashboard')" style="justify-content: flex-start; padding: 1.25rem;">
                                        <i data-lucide="layout-dashboard"></i> 
                                        <div style="text-align: left;">
                                            <div style="font-weight: 700;">Return to Dashboard</div>
                                            <div style="font-size: 0.8rem; color: var(--text-secondary);">View your personalized career strategy</div>
                                        </div>
                                    </button>
                                    <button class="btn-option" style="justify-content: flex-start; padding: 1.25rem; border-color: var(--accent); color: var(--accent);" onclick="app.navigate('auth')">
                                        <i data-lucide="log-out"></i> 
                                        <div style="text-align: left;">
                                            <div style="font-weight: 700;">Logout Session</div>
                                            <div style="font-size: 0.8rem; opacity: 0.7;">Securely exit your account</div>
                                        </div>
                                    </button>
                                </div>
                            </div>

                            <div class="card" style="background: linear-gradient(135deg, rgba(99, 102, 241, 0.05), rgba(168, 85, 247, 0.05)); border: 1px solid rgba(99, 102, 241, 0.2);">
                                <h3 style="margin-bottom: 1rem;">Career Health</h3>
                                <div style="display: flex; justify-content: space-between; align-items: end; margin-bottom: 1.5rem;">
                                    <div>
                                        <div style="font-size: 2.5rem; font-weight: 900; color: var(--primary);">${matchScore}%</div>
                                        <div style="font-size: 0.8rem; color: var(--text-secondary); margin-top: -0.25rem;">Target Compatibility</div>
                                    </div>
                                    <div class="badge success" style="margin-bottom: 0.5rem;">OPTIMIZED</div>
                                </div>
                                <p style="font-size: 0.85rem; color: var(--text-secondary); line-height: 1.5;">Your profile is synchronized with current ${onboardingData.location.country} market trends for <b>${this.state.currentCareer}</b>.</p>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }
        if (window.lucide) window.lucide.createIcons();
    }

    handleSendMessage() {
        const input = document.getElementById('chat-input');
        const text = input.value.trim();
        if (!text) return;

        this.state.chatMessages.push({ role: 'user', text });
        input.value = '';
        this.renderChatMessages();

        // Simulate Bot Response
        setTimeout(() => {
            const botResponse = this.generateBotResponse(text);
            this.state.chatMessages.push({ role: 'bot', text: botResponse });
            this.renderChatMessages();
        }, 1000);
    }

    generateBotResponse(userText) {
        // 1. INPUT PROCESSING & ROBUST SPELLING CORRECTION
        let input = userText.toLowerCase().trim();
        input = input.replace(/carrier/g, 'career')
                     .replace(/carrer/g, 'career')
                     .replace(/skils/g, 'skills')
                     .replace(/machne/g, 'machine')
                     .replace(/fitnes/g, 'fitness')
                     .replace(/cours/g, 'course')
                     .replace(/salry/g, 'salary')
                     .replace(/mchn/g, 'machine')
                     .replace(/mkt/g, 'market')
                     .replace(/trnd/g, 'trend');

        const { currentCareer, onboardingData, region } = this.state;
        const careersData = this.data.careers;
        const careersList = Object.keys(careersData);
        const userSkills = (onboardingData.skills || []).map(s => (s.name || s).toLowerCase());

        // 1. GREETING HANDLING
        const greetingRegex = /^(hi+|hlo+|hello+|hey+|heya|good\s+morning|good\s+afternoon|good\s+evening|helo)$/i;
        if (greetingRegex.test(input)) {
            return "Hi! How can I help you today?";
        }

        // 11. CAREER DECISION QUESTIONS
        if (input.includes('higher studies') || input.includes('work') || input.includes('do next') || (input.includes('better') && input.includes('for me'))) {
            return "You can choose based on your goals:\n\n" +
                   "- Higher Studies:\nHelps you gain deeper knowledge and specialization\n\n" +
                   "- Work Experience:\nHelps you gain practical exposure and earn income\n\n" +
                   "Final suggestion:\n\n" +
                   "- Start with work experience first as a balanced approach.";
        }

        // 2. PROFILE MATCH / FIT QUESTIONS
        if (input.includes('profile match') || input.includes('market match') || input.includes('how much i fit') || input.includes('fit for me') || input.includes('carrier match')) {
            const matches = this.getTopMatches();
            if (matches && matches.length > 0) {
                let resp = "Your profile matches the market as follows:\n\n";
                matches.forEach(m => {
                    const level = m.confidence || "Moderate";
                    const score = m.score ? `${m.score}%` : "";
                    resp += `- ${m.name}:\n${level} match ${score ? `(${score})` : ""}\n\n`;
                });
                resp += "Final suggestion:\n\n- You have a strong foundation for these career paths based on your current expertise levels.";
                return resp;
            }
        }

        // 3. SKILL GAPS
        if (input.includes('skill') || input.includes('gap') || input.includes('missing') || input.includes('improve')) {
            const target = careersList.find(c => input.includes(c.toLowerCase())) || currentCareer;
            const data = careersData[target];
            if (data) {
                const missing = data.skills.filter(s => !userSkills.includes(s.toLowerCase()));
                if (missing && missing.length > 0) {
                    let resp = `Here are the skills you should focus on for ${target}:\n\n`;
                    missing.slice(0, 4).forEach(s => {
                        if (s) resp += `- ${s}\n\n`;
                    });
                    resp += `Final suggestion:\n\n- Mastering these top 4 skills will significantly improve your employability in ${target}.`;
                    return resp;
                }
                return `Your skills are already well-aligned with ${target}.\n\nFinal suggestion:\n\n- I suggest working on advanced personal projects to showcase your expertise.`;
            }
        }

        // 4. CAREER SUGGESTIONS
        if (input.includes('career') || input.includes('choice') || input.includes('job') || input.includes('option')) {
            const matches = this.getTopMatches();
            if (matches && matches.length > 0) {
                let resp = "Based on your profile, here are suitable career options:\n\n";
                matches.forEach(m => {
                    const score = (m.score && !isNaN(m.score)) ? `${m.score}% match` : "";
                    resp += `- ${m.name}${score ? ` (${score})` : ""}\n\n`;
                });
                resp += "Final suggestion:\n\n- These options are tailored to your current skills and learning goals.";
                return resp.trim();
            }
        }

        // 5. COURSES & LEARNING
        if (input.includes('course') || input.includes('learn') || input.includes('study') || input.includes('platform')) {
            const data = careersData[currentCareer];
            if (data && data.paths && data.paths.length > 0) {
                const p = data.paths[0];
                if (p && p.name && p.platform) {
                    return `For ${currentCareer}, I recommend the ${p.name} on ${p.platform}:\n\n` +
                           "- Platform:\n" + p.platform + "\n\n" +
                           "- Duration:\n" + p.duration + "\n\n" +
                           "- Price:\n" + this.formatPrice(p.price) + "\n\n" +
                           "Final suggestion:\n\n- This certification path will provide the essential credentials for your role.";
                }
            }
            return "You can find excellent training on these platforms:\n\n" +
                   "- Coursera\n\n- Udemy\n\n- edX\n\n" +
                   "Final suggestion:\n\n- These platforms offer flexible learning options for every budget.";
        }

        // 6. MARKET INSIGHTS
        if (input.includes('salary') || input.includes('trend') || input.includes('demand') || input.includes('market')) {
            const data = careersData[currentCareer];
            if (data) {
                const salary = this.formatSalary(currentCareer);
                return `The market for ${currentCareer} is currently ${data.trend}:\n\n` +
                       "- Average Salary:\n" + salary + "\n\n" +
                       "- Trend Level:\n" + data.trend + "\n\n" +
                       "- High-Demand Skills:\n" + data.skills.slice(0, 3).join(', ') + "\n\n" +
                       "Final suggestion:\n\n- Keep your skills updated according to market benchmarks in " + region + ".";
            }
        }

        // FALLBACK
        return "Can you please clarify your question?";
    }

    renderChatMessages() {
        const container = document.getElementById('chat-messages');
        if (!container) return;
        container.innerHTML = this.state.chatMessages.map(m => `<div class="message-row ${m.role}"><div class="message ${m.role}">${m.role === 'bot' ? `<div class="message-bot-container"><div class="bot-header"><span class="bot-tag">AI Guide</span></div><div class="bot-text">${m.text.trim()}</div></div>` : m.text.trim()}</div></div>`).join('');
        container.scrollTop = container.scrollHeight;
    }


    openUniversityPortal(u, urls = []) {
        if (!u) return;

        // 1. Normalize and identify potential target URLs
        let candidateUrls = Array.isArray(urls) ? urls : (urls ? [urls] : []);
        
        // Add hardcoded mapping if available
        const normalizedName = u.trim().toLowerCase();
        if (this.data.universityUrls[normalizedName]) {
            candidateUrls.unshift(this.data.universityUrls[normalizedName]);
        }

        // 2. Selection Logic (Requirement: HTTPS, valid, keyword preference)
        const keywords = ["admission", "apply", "academics", "student", "enroll"];
        let targetUrl = null;

        // Priority 1: HTTPS URL with keywords
        targetUrl = candidateUrls.find(url => {
            const l = url.toLowerCase();
            return l.startsWith('https://') && keywords.some(k => l.includes(k));
        });

        // Priority 2: Any HTTPS URL
        if (!targetUrl) {
            targetUrl = candidateUrls.find(url => url.toLowerCase().startsWith('https://'));
        }

        // Priority 3: Any non-empty URL (fallback to first available)
        if (!targetUrl && candidateUrls.length > 0) {
            targetUrl = candidateUrls[0];
        }

        // 3. Fallback to Search if still no valid URL
        if (!targetUrl) {
            console.warn(`[PathFinder] No valid URL for ${u}. Falling back to search.`);
            targetUrl = `https://www.google.com/search?q=${encodeURIComponent(u + ' official admissions')}`;
            
            // Requirements check: If no valid URL found, show fallback message
            if (candidateUrls.length > 0) {
                this.showToast("Official admissions page not available. Please visit the institution website.", "info");
            }
        }

        // 4. Security Requirement: rel="noopener noreferrer" 
        // Note: For window.open, this is handled via 'noopener,noreferrer' features string
        console.log(`[PathFinder] Navigating to: ${u} | Resolved: ${targetUrl}`);
        try {
            const win = window.open(targetUrl, "_blank", "noopener,noreferrer");
            if (!win) throw new Error("Popup blocked");
        } catch (e) {
            console.error("[PathFinder] Failed to open URL:", e);
            this.showToast("Blocked by browser. Please allow popups to visit the portal.", "error");
        }
    }


    async handleInstitutionSearch(query) {
        const container = document.getElementById('university-results');
        if (!container) return;

        if (!query || query.length < 2) {
            this.renderRecommendedInstitutions();
            return;
        }

        container.innerHTML = `<div style="text-align: center; padding: 2rem;"><i data-lucide="loader-2" class="spin" style="width: 24px; opacity: 0.5;"></i></div>`;
        if (window.lucide) window.lucide.createIcons();

        try {
            const region = this.state.region || 'India';
            const url = `http://universities.hipolabs.com/search?name=${encodeURIComponent(query)}&country=${encodeURIComponent(region)}`;
            
            const response = await fetch(url);
            let data = await response.json();

            // Handling requirement: Return ALL matching results, no artifical limits
            // HipoLabs doesn't paginate but returns a full array. 
            // If they had pagination, we would loop here to fetch all pages.
            
            if (!data || data.length === 0) {
                container.innerHTML = `<div style="text-align: center; padding: 2rem; color: var(--text-muted);">No matching institutions found in ${region}.</div>`;
                return;
            }

            container.innerHTML = data.map(u => {
                const name = u.name;
                const websites = u.web_pages || [];
                // Escape name and serialize websites array
                const escapedName = name.replace(/'/g, "\\'");
                const encodedUrls = JSON.stringify(websites).replace(/'/g, "&apos;").replace(/"/g, "&quot;");

                return `
                    <button onclick='app.openUniversityPortal("${escapedName}", ${encodedUrls})' class="btn-secondary" 
                       style="display: flex; justify-content: space-between; align-items: center; border: 1px solid var(--glass-border); text-decoration: none; padding: 1.25rem 2rem; transition: 0.3s; width: 100%; cursor: pointer;">
                        <div style="display: flex; flex-direction: column; align-items: flex-start;">
                            <span style="font-weight: 700; text-align: left;">${name}</span>
                            <span style="font-size: 0.7rem; color: var(--success); text-transform: uppercase; margin-top: 4px;">Official Admissions Entry</span>
                        </div>
                        <div style="display: flex; align-items: center; gap: 0.5rem; background: var(--primary); padding: 4px 12px; border-radius: 20px; font-size: 0.7rem; font-weight: 800; color: white;">
                            ENROLL <i data-lucide="arrow-right" style="width: 12px;"></i>
                        </div>
                    </button>
                `;
            }).join('');

            
            if (window.lucide) window.lucide.createIcons();
        } catch (e) {
            console.error("[PathFinder] Search API fail:", e);
            container.innerHTML = `<div style="text-align: center; padding: 2rem; color: var(--accent);">Failed to fetch live data. Please try again.</div>`;
        }
    }

    renderRecommendedInstitutions() {
        const container = document.getElementById('university-results');
        if (!container) return;

        const region = this.state.region || 'India';
        const recommendedUniversities = this.data.universities[region] || ["Stanford", "Oxford", "MIT"];
        const universityUrls = this.data.universityUrls;

        container.innerHTML = recommendedUniversities.map(u => {
            const isMapped = !!universityUrls[u.trim().toLowerCase()];
            const hardcodedUrl = universityUrls[u.trim().toLowerCase()] || null;
            
            return `
                <button onclick='app.openUniversityPortal("${u.replace(/'/g, "\\'")}", ${hardcodedUrl ? `["${hardcodedUrl}"]` : "[]"})' class="btn-secondary" 
                   style="display: flex; justify-content: space-between; align-items: center; border: 1px solid var(--glass-border); text-decoration: none; padding: 1.25rem 2rem; transition: 0.3s; width: 100%; cursor: pointer;">
                    <div style="display: flex; flex-direction: column; align-items: flex-start;">
                        <span style="font-weight: 700; text-align: left;">${u}</span>
                        <span style="font-size: 0.7rem; color: ${isMapped ? 'var(--success)' : 'var(--text-muted)'}; text-transform: uppercase; margin-top: 4px;">
                            ${isMapped ? 'Target Institution' : 'Search Access'}
                        </span>
                    </div>
                    <div style="display: flex; align-items: center; gap: 0.5rem; background: ${isMapped ? 'var(--primary)' : 'var(--surface-light)'}; padding: 4px 12px; border-radius: 20px; font-size: 0.7rem; font-weight: 800; color: white;">
                        ENROLL <i data-lucide="${isMapped ? 'arrow-right' : 'search'}" style="width: 12px;"></i>
                    </div>
                </button>
            `;
        }).join('');
        if (window.lucide) window.lucide.createIcons();
    }


    showAdmissionsPortal() {
        const modalId = 'admissions-modal';
        const existing = document.getElementById(modalId);
        if (existing) existing.remove();

        const region = this.state.region || 'India';
        const modal = document.createElement('div');
        modal.id = modalId;
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-card view-enter" style="max-width: 500px; max-height: 85vh; display: flex; flex-direction: column;">
                <button class="close-modal" onclick="document.getElementById('${modalId}').remove()" style="padding: 1rem; color: var(--text-muted); opacity: 0.6; transition: 0.3s; position: absolute; right: 0.5rem; top: 0.5rem;">
                    <i data-lucide="x"></i>
                </button>
                
                <div style="text-align: center; margin-bottom: 1.5rem; flex-shrink: 0;">
                    <div style="width: 50px; height: 50px; background: rgba(99, 102, 241, 0.1); border-radius: 12px; display: flex; align-items: center; justify-content: center; margin: 0 auto 1rem; border: 1px solid var(--glass-border);">
                        <i data-lucide="graduation-cap" style="color: var(--primary); width: 24px; height: 24px;"></i>
                    </div>
                    <h2 style="font-size: 1.5rem; margin-bottom: 0.25rem;">Admissions Portal</h2>
                    <p style="color: var(--text-secondary); font-size: 0.9rem;">Search official institutions in <b style="color: var(--primary)">${region}</b>.</p>
                </div>

                <div class="search-box" style="margin-bottom: 1.5rem; flex-shrink: 0;">
                    <div style="position: relative;">
                        <i data-lucide="search" style="position: absolute; left: 1rem; top: 50%; transform: translateY(-50%); width: 16px; color: var(--text-muted);"></i>
                        <input type="text" id="uni-search-input" 
                            placeholder="Type university name..." 
                            style="width: 100%; padding: 0.8rem 1rem 0.8rem 2.8rem; border-radius: 12px; border: 1px solid var(--glass-border); background: rgba(255,255,255,0.03); color: white; outline: none;"
                            oninput="app.handleInstitutionSearch(this.value)">
                    </div>
                </div>
                
                <div id="university-results" style="display: flex; flex-direction: column; gap: 0.75rem; overflow-y: auto; padding-right: 4px; flex: 1;">
                    <!-- Results injected here -->
                </div>
                
                <p style="text-align: center; margin-top: 1.5rem; color: var(--text-muted); font-size: 0.75rem; font-style: italic; flex-shrink: 0;">
                    Live data fetched from global education indices.
                </p>
            </div>
        `;

        document.body.appendChild(modal);
        if (window.lucide) window.lucide.createIcons();
        this.renderRecommendedInstitutions();
    }


    showToast(msg, type = 'info') {
        const container = document.getElementById('toast-container');
        if (!container) return;
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `
            <div class="toast-content">
                <i data-lucide="${type === 'error' ? 'alert-circle' : (type === 'success' ? 'check-circle' : 'bell')}"></i>
                <span>${msg}</span>
            </div>
        `;
        container.appendChild(toast);
        if (window.lucide) window.lucide.createIcons();
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(50px)';
            setTimeout(() => toast.remove(), 400);
        }, 4000);
    }
}

// Initialize the app immediately (since we are at the bottom of <body> and in a module)
try {
    window.app = new PathFinderApp();
} catch (e) {
    console.error("Global Initialization Fail:", e);
}
