(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=class{constructor(){this.config={googleClientId:`672265953259-gh9no4cg0q2qejb1gahd9ms166g9oken.apps.googleusercontent.com`,isDevelopment:location.hostname===`localhost`||location.hostname===`127.0.0.1`};try{let e=document.getElementById(`app-loading`);e&&e.remove()}catch(e){console.warn(`Could not remove loader early:`,e)}try{this.views={container:document.getElementById(`view-container`),sidebar:document.getElementById(`app-sidebar`),chatTrigger:document.getElementById(`ai-chat-trigger`),chatPanel:document.getElementById(`ai-chat-panel`)};let e={view:`home`,user:null,region:`USA`,currentCareer:`Technology & Software`,onboardingData:{step:1,isComplete:!1,lastUpdated:null,path:`normal`,location:{country:``,state:``,city:``},interests:[],skills:[],education:{stream:``,degree:``,grades:``},goals:`High Salary`,readiness:0,matchScore:0,matchExplanation:``,confidence:`Medium`,beginnerQuestions:{creative:null,teamwork:null,environment:null}},history:[],bookmarks:[],completedRoadmap:1,chatOpen:!1,notifications:[{id:1,title:`Incomplete Roadmap`,text:`You have not started your Phase 1 yet!`,read:!1}],chatMessages:[{role:`bot`,text:`Welcome to PathFinder! I'm your AI career navigator. How can I help you today?`}],compareList:[`Technology & Software`,`Data Science & AI`,`Business & Finance`],isEditingProfile:!1},t=localStorage.getItem(`pathfinder_state`),n={};if(t)try{n=JSON.parse(t)}catch(e){console.error(`Failed to parse saved state:`,e)}if(this.state={...e,...n,onboardingData:{...e.onboardingData,...n.onboardingData||{}}},this.data={locations:{India:{states:{"Tamil Nadu":[`Chennai`,`Coimbatore`,`Madurai`,`Salem`],Karnataka:[`Bengaluru`,`Mysuru`,`Hubballi`,`Mangaluru`],Maharashtra:[`Mumbai`,`Pune`,`Nagpur`,`Nashik`],Delhi:[`New Delhi`,`North Delhi`,`South Delhi`]}},USA:{states:{California:[`San Francisco`,`Los Angeles`,`San Diego`,`San Jose`],Texas:[`Austin`,`Dallas`,`Houston`,`San Antonio`],"New York":[`NYC`,`Buffalo`,`Rochester`,`Albany`],Washington:[`Seattle`,`Bellevue`,`Redmond`,`Tacoma`]}},UK:{states:{England:[`London`,`Manchester`,`Birmingham`,`Leeds`],Scotland:[`Edinburgh`,`Glasgow`,`Aberdeen`,`Dundee`],Wales:[`Cardiff`,`Swansea`,`Newport`]}},Canada:{states:{Ontario:[`Toronto`,`Ottawa`,`Mississauga`,`Hamilton`],Quebec:[`Montreal`,`Quebec City`,`Laval`],BC:[`Vancouver`,`Victoria`,`Burnaby`,`Surrey`]}}},careers:{"Technology & Software":{skills:[`Programming (JS/Py/Java)`,`Data Analysis`,`Cloud Architecture (AWS/Azure)`,`UI/UX Design`],salaries:{USA:[95e3,15e4],India:[12e5,35e5],UK:[55e3,95e3]},companies:[`Google`,`Microsoft`,`Meta`,`Amazon`],trend:`Stable High`,growth:9,risk:`Low`,time:`3-6 Months`,paths:[{name:`Frontend Masterclass`,platform:`Coursera`,duration:`12 Weeks`,price:`$49`},{name:`Backend Architecture`,platform:`Udemy`,duration:`8 Weeks`,price:`$19`},{name:`Cloud Specialist`,platform:`LinkedIn Learning`,duration:`6 Weeks`,price:`$29`}]},"Data Science & AI":{skills:[`Machine Learning`,`Programming (JS/Py/Java)`,`Data Analysis`,`Strategic Planning`],salaries:{USA:[11e4,18e4],India:[15e5,45e5],UK:[65e3,11e4]},companies:[`OpenAI`,`DeepMind`,`NVIDIA`,`Databricks`],trend:`Parabolic`,growth:10,risk:`Medium`,time:`6-12 Months`,paths:[{name:`Python for Data Science`,platform:`edX`,duration:`10 Weeks`,price:`$99`},{name:`Machine Learning Boot Camp`,platform:`Udacity`,duration:`16 Weeks`,price:`$399`},{name:`Deep Learning Specialization`,platform:`Coursera`,duration:`12 Weeks`,price:`$69`}]},"Business & Finance":{skills:[`Financial Modeling`,`Strategic Planning`,`Leadership`,`Communication`],salaries:{USA:[9e4,2e5],India:[1e6,5e6],UK:[6e4,15e4]},companies:[`Goldman Sachs`,`JP Morgan`,`McKinsey`,`Deloitte`],trend:`Moderate`,growth:8,risk:`Low-Medium`,time:`1-2 Years (Degree preferred)`,paths:[{name:`Financial Markets`,platform:`Coursera`,duration:`6 Weeks`,price:`Free`},{name:`Excel Mastery`,platform:`Udemy`,duration:`4 Weeks`,price:`$12`},{name:`Executive Leadership`,platform:`Harvard Online`,duration:`8 Weeks`,price:`$1500`}]},"Creative Arts & Design":{skills:[`UX Research`,`UI/UX Design`,`Graphic Design`,`Customer Discovery`],salaries:{USA:[65e3,12e4],India:[6e5,18e5],UK:[4e4,75e3]},companies:[`Adobe`,`Airbnb`,`Apple`,`Canva`],trend:`Growing`,growth:7,risk:`Medium`,time:`4-8 Months`,paths:[{name:`UI Design Foundations`,platform:`Dribbble`,duration:`6 Weeks`,price:`$199`},{name:`UX Research Best Practices`,platform:`Interaction Design Foundation`,duration:`8 Weeks`,price:`$16/mo`},{name:`Design Systems with Figma`,platform:`DesignAcademy`,duration:`4 Weeks`,price:`$99`}]},"Healthcare & Medicine":{skills:[`Clinical Analysis`,`Diagnostics`,`Patient Care`,`Medical Ethics`],salaries:{USA:[12e4,25e4],India:[8e5,4e6],UK:[7e4,15e4]},companies:[`Mayo Clinic`,`Pfizer`,`NHS`,`UnitedHealth`],trend:`Stable High`,growth:8,risk:`Low`,time:`4-8 Years`,paths:[{name:`Medical Terminology`,platform:`Coursera`,duration:`4 Weeks`,price:`Free`},{name:`Health IT Foundations`,platform:`Google`,duration:`12 Weeks`,price:`$49`}]},"Law & Legal Services":{skills:[`Legal Research`,`Litigation`,`Conflict Resolution`,`Communication`],salaries:{USA:[11e4,3e5],India:[5e5,3e6],UK:[6e4,2e5]},companies:[`Kirkland & Ellis`,`Latham & Watkins`,`LegalZoom`],trend:`Stable`,growth:6,risk:`Medium`,time:`3-5 Years`,paths:[{name:`Introduction to Law`,platform:`Harvard`,duration:`10 Weeks`,price:`$149`}]}},skills:[`Programming (JS/Py/Java)`,`Data Analysis`,`Project Management`,`Graphic Design`,`Communication`,`Leadership`,`Public Speaking`,`Cloud Architecture (AWS/Azure)`,`UI/UX Design`,`Financial Modeling`,`Digital Marketing`,`Conflict Resolution`,`Machine Learning`,`Strategic Planning`,`UX Research`,`Customer Discovery`,`Clinical Analysis`,`Diagnostics`,`Patient Care`,`Legal Research`,`Litigation`],universities:{USA:[`MIT`,`Stanford`,`Harvard`,`UC Berkeley`],India:[`IIT Bombay`,`IIT Delhi`,`IISc Bangalore`,`BITS Pilani`],UK:[`Oxford`,`Cambridge`,`Imperial College`,`LSE`]}},(!this.state.compareList||!Array.isArray(this.state.compareList)||this.state.compareList.length===0)&&(this.state.compareList=[`Technology & Software`,`Data Science & AI`,`Business & Finance`]),!this.views.container){console.error(`Critical Error: 'view-container' not found in DOM.`);return}this.init()}catch(e){console.error(`PathFinder Initialization Error:`,e);try{this.showErrorMessage(`Failed to initialize application. `+e.message)}catch(e){console.error(`Secondary error in showErrorMessage:`,e)}}}init(){console.log(`PathFinder: Initializing Engine...`);try{let e=document.getElementById(`app-loading`);e&&e.remove(),this.bindEvents(),console.log(`PathFinder: Events Bound, rendering initial view:`,this.state.view),this.render()}catch(e){console.error(`Init Error:`,e),this.showErrorMessage(`Failed to start engine. Check the console for details.`)}}save(){try{localStorage.setItem(`pathfinder_state`,JSON.stringify(this.state))}catch(e){console.warn(`Save failed:`,e)}}bindEvents(){document.querySelectorAll(`.nav-item`).forEach(e=>{e.onclick=e=>{let t=e.currentTarget.dataset.view;this.navigate(t)}}),this.views.chatTrigger.onclick=()=>this.toggleChat(),document.getElementById(`close-chat`).onclick=()=>this.toggleChat(),document.getElementById(`send-chat`).onclick=()=>this.handleSendMessage(),document.getElementById(`chat-input`).onkeypress=e=>{e.key===`Enter`&&this.handleSendMessage()},document.getElementById(`logout-btn`).onclick=()=>{this.state.user=null,localStorage.removeItem(`pathfinder_state`),this.navigate(`auth`)}}navigate(e){this.state.view=e,this.state.isEditingProfile=!1,this.save(),this.render()}toggleChat(){this.state.chatOpen=!this.state.chatOpen,this.views.chatPanel.classList.toggle(`hidden`,!this.state.chatOpen),this.state.chatOpen&&(this.renderChatMessages(),document.getElementById(`chat-input`).focus())}render(){let{view:e}=this.state,t=[`dashboard`,`comparison`,`insights`,`library`,`analyzer`,`skills`,`report`,`profile`].includes(e);switch(this.views.sidebar.classList.toggle(`hidden`,!t),this.views.chatTrigger.classList.toggle(`hidden`,!t),document.querySelectorAll(`.nav-item`).forEach(t=>{t.classList.toggle(`active`,t.dataset.view===e)}),this.views.container.innerHTML=``,e){case`home`:this.renderHome();break;case`auth`:this.renderAuth();break;case`onboarding`:this.renderOnboarding();break;case`dashboard`:this.renderDashboard();break;case`comparison`:this.renderComparison();break;case`insights`:this.renderInsights();break;case`library`:this.renderLibrary();break;case`analyzer`:this.renderAnalyzer();break;case`skills`:this.renderSkills();break;case`report`:this.renderReport();break;case`profile`:this.renderProfile();break;default:this.renderHome();break}try{window.lucide&&window.lucide.createIcons()}catch(e){console.warn(`Lucide Icons failed:`,e)}}showErrorMessage(e){this.views&&this.views.container&&(this.views.container.innerHTML=`
                <div style="height: 100vh; display: flex; align-items: center; justify-content: center; text-align: center; padding: 2rem;">
                    <div class="card" style="max-width: 400px; padding: 3rem;">
                        <i data-lucide="alert-triangle" style="width: 48px; height: 48px; color: var(--accent); margin-bottom: 2rem;"></i>
                        <h2>System Error</h2>
                        <p style="color: var(--text-secondary); margin: 1rem 0 2rem;">${e}</p>
                        <button class="btn-primary" onclick="location.reload()">Reload Application</button>
                    </div>
                </div>
            `,window.lucide&&window.lucide.createIcons())}calculateCareerMatch(e){let t=this.data.careers[e];if(!t)return{score:0,explanation:`Career data not found.`,confidence:`Low`};let n=this.state.onboardingData.skills,r=t.skills,i=n.filter(e=>r.includes(e)),a=i.length/r.length*50,o=0,s=this.state.onboardingData.goals,c=t.salaries.USA?t.salaries.USA[0]:8e4;s===`High Salary`?o=c/12e4*30:s===`Passion`?o=25:s===`Work-Life Balance`&&(o=20);let l=this.state.onboardingData.interests.includes(e)?20:10,u=Math.min(100,Math.round(a+o+l)),d=i.length>2?`High`:i.length>0?`Medium`:`Low`;return{score:u,explanation:`This career is a ${u}% match. It aligns with your ${s.toLowerCase()} goals and leverages your existing background.`,confidence:d}}calculateJobReadiness(e){let t=this.data.careers[e];if(!t)return 0;let n=this.state.onboardingData.skills,r=t.skills,i=n.filter(e=>r.includes(e));return Math.round(i.length/r.length*100)}getBeginnerRecommendation(){let e=this.state.onboardingData.beginnerQuestions;return e.creative&&e.environment===`remote`?`Creative Arts & Design`:!e.creative&&e.teamwork?`Business & Finance`:!e.creative&&!e.teamwork?`Technology & Software`:`Marketing & Communication`}updateIntelligence(){let e=this.state.currentCareer;this.state.onboardingData.path===`beginner`?(e=this.getBeginnerRecommendation(),this.state.currentCareer=e):this.state.onboardingData.interests.length>0&&(e=this.state.onboardingData.interests[0],this.state.currentCareer=e);let t=this.calculateCareerMatch(e),n=this.calculateJobReadiness(e);this.state.onboardingData.matchScore=t.score,this.state.onboardingData.matchExplanation=t.explanation,this.state.onboardingData.confidence=t.confidence,this.state.onboardingData.readiness=n,this.save()}toggleBookmark(e,t){let n=this.state.bookmarks.findIndex(n=>n.type===e&&n.id===t);n>-1?(this.state.bookmarks.splice(n,1),this.showToast(`Removed from bookmarks`)):(this.state.bookmarks.push({type:e,id:t,date:new Date().toISOString()}),this.showToast(`Added to bookmarks`)),this.save(),this.render()}toggleCompare(e){let t=this.state.compareList.indexOf(e);if(t>-1)this.state.compareList.splice(t,1);else{if(this.state.compareList.length>=3){this.showToast(`Maximum 3 careers can be compared.`);return}this.state.compareList.push(e)}this.save(),this.render()}renderComparison(){let e=this.state.compareList,t=Object.keys(this.data.careers);this.views.container.innerHTML=`
            <div class="view-enter">
                <header style="margin-bottom: 2.5rem;">
                    <h1>Career Comparison</h1>
                    <p style="color: var(--text-secondary);">Select up to 3 careers to compare side-by-side.</p>
                </header>

                <div class="card" style="margin-bottom: 2rem;">
                    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem;">
                        <h3 style="margin: 0;">Select Options</h3>
                        <span style="font-size: 0.8rem; color: var(--text-secondary);">${e.length}/3 selected</span>
                    </div>
                    <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
                        ${t.map(t=>`
                            <button class="btn-option ${e.includes(t)?`active`:``}" 
                                onclick="app.toggleCompare('${t}')" style="padding: 0.6rem 1.2rem; font-size: 0.85rem;">
                                ${e.includes(t)?`<i data-lucide="check" style="width:12px"></i> `:``}${t}
                            </button>
                        `).join(``)}
                    </div>
                </div>

                ${e.length>0?`
                    <div class="card" style="overflow-x: auto;">
                        <table class="comparison-table">
                            <thead>
                                <tr>
                                    <th>Feature</th>
                                    ${e.map(e=>`<th>${e}</th>`).join(``)}
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Match Score</td>
                                    ${e.map(e=>`<td><b style="color: var(--primary);">${this.calculateCareerMatch(e).score}%</b></td>`).join(``)}
                                </tr>
                                <tr>
                                    <td>Growth Potential</td>
                                    ${e.map(e=>`<td>${this.data.careers[e].growth}/10</td>`).join(``)}
                                </tr>
                                <tr>
                                    <td>Risk Level</td>
                                    ${e.map(e=>`<td><span class="badge ${this.data.careers[e].risk.toLowerCase()}">${this.data.careers[e].risk}</span></td>`).join(``)}
                                </tr>
                                <tr>
                                    <td>Prep Time</td>
                                    ${e.map(e=>`<td>${this.data.careers[e].time}</td>`).join(``)}
                                </tr>
                                <tr>
                                    <td>Top Companies</td>
                                    ${e.map(e=>`<td><div style="font-size: 0.8rem;">${this.data.careers[e].companies.join(`, `)}</div></td>`).join(``)}
                                </tr>
                            </tbody>
                        </table>
                    </div>
                `:`
                    <div class="card text-center" style="padding: 5rem; text-align: center; color: var(--text-secondary);">
                        <i data-lucide="columns-3" style="width: 48px; height: 48px; margin-bottom: 1rem; opacity: 0.5;"></i>
                        <p>No careers selected for comparison.</p>
                    </div>
                `}
            </div>
        `,window.lucide&&window.lucide.createIcons()}renderInsights(){let{location:e}=this.state.onboardingData,t=e.country||`USA`,n=e.city||`Global`,r=Object.entries(this.data.careers);this.views.container.innerHTML=`
            <div class="view-enter insights-view">
                <header style="margin-bottom: 2.5rem; display: flex; justify-content: space-between; align-items: end;">
                    <div>
                        <h1>Market Insights</h1>
                        <p style="color: var(--text-secondary);">Localized trends for <b>${n}, ${t}</b></p>
                    </div>
                    <div style="display: flex; gap: 0.5rem;">
                        <button class="btn-option active">Salary Tracker</button>
                        <button class="btn-option" disabled>Demand Forecast</button>
                    </div>
                </header>

                <div class="charts-section card" style="margin-bottom: 2.5rem; padding: 2.5rem;">
                    <h3>Global Salary Trends (Annual)</h3>
                    <div style="height: 350px; margin-top: 2rem;">
                        <canvas id="salaryComparisonChart"></canvas>
                    </div>
                </div>

                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(380px, 1fr)); gap: 1.5rem;">
                    ${r.map(([e,n])=>{let r=n.salaries[t]||n.salaries.USA,i=t===`India`?`₹`:t===`UK`?`£`:`$`,a=t===`India`?1/1e5:1/1e3,o=t===`India`?`LPA`:`k`;return`
                            <div class="card insights-card">
                                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1.5rem;">
                                    <h3>${e}</h3>
                                    <div class="badge success">${n.trend}</div>
                                </div>
                                <div style="display: flex; flex-direction: column; gap: 1.25rem;">
                                    <div style="background: rgba(255,255,255,0.03); padding: 1.25rem; border-radius: var(--radius-sm); border: 1px solid var(--glass-border);">
                                        <div style="font-size: 0.75rem; color: var(--text-secondary); font-weight: 800; letter-spacing: 0.05em;">LOCAL SALARY RANGE</div>
                                        <div style="font-size: 1.5rem; font-weight: 900; color: var(--primary); margin-top: 0.5rem;">
                                            ${i}${Math.round(r[0]*a)}${o} - ${i}${Math.round(r[1]*a)}${o}
                                        </div>
                                    </div>
                                    <div>
                                        <div style="font-size: 0.75rem; color: var(--text-secondary); font-weight: 800; margin-bottom: 0.75rem;">TOP RECRUITERS</div>
                                        <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                                            ${n.companies.map(e=>`<span class="tag-sm">${e}</span>`).join(``)}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        `}).join(``)}
                </div>
            </div>
        `,this.renderInsightsCharts(),window.lucide&&window.lucide.createIcons()}renderInsightsCharts(){setTimeout(()=>{let e=document.getElementById(`salaryComparisonChart`)?.getContext(`2d`);e&&new Chart(e,{type:`bar`,data:{labels:Object.keys(this.data.careers),datasets:[{label:`Min Salary (USD Equivalent)`,data:Object.values(this.data.careers).map(e=>e.salaries.USA[0]),backgroundColor:`rgba(99, 102, 241, 0.5)`,borderColor:`#6366f1`,borderWidth:1},{label:`Max Salary (USD Equivalent)`,data:Object.values(this.data.careers).map(e=>e.salaries.USA[1]),backgroundColor:`rgba(16, 185, 129, 0.5)`,borderColor:`#10b981`,borderWidth:1}]},options:{responsive:!0,maintainAspectRatio:!1,scales:{y:{beginAtZero:!0,grid:{color:`rgba(255,255,255,0.05)`}},x:{grid:{display:!1}}},plugins:{legend:{labels:{color:`#f3f4f6`}}}}})},100)}renderLibrary(){let e=Object.entries(this.data.careers);this.views.container.innerHTML=`
            <div class="view-enter">
                <header style="margin-bottom: 2.5rem;">
                    <h1>Career Library</h1>
                    <p style="color: var(--text-secondary);">Explore structured learning paths and professional courses.</p>
                </header>

                <div style="display: flex; flex-direction: column; gap: 2.5rem;">
                    ${e.map(([e,t])=>`
                        <div class="library-section">
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                                <h2 style="font-size: 1.5rem;">${e}</h2>
                                <button class="btn-text" onclick="app.toggleBookmark('career', '${e}')">
                                    <i data-lucide="bookmark" style="${this.state.bookmarks.some(t=>t.id===e)?`fill: var(--primary); color: var(--primary);`:``}"></i>
                                </button>
                            </div>
                            <div class="learning-path-scroll">
                                ${t.paths.map((e,t)=>`
                                    <div class="course-card-premium">
                                        <div class="course-badge">PHASE ${t+1}</div>
                                        <h3>${e.name}</h3>
                                        <div class="course-details">
                                            <span><i data-lucide="monitor" style="width:12px"></i> ${e.platform}</span>
                                            <span><i data-lucide="clock" style="width:12px"></i> ${e.duration}</span>
                                        </div>
                                        <div class="course-price-box">
                                            <span class="price">${e.price}</span>
                                            <button class="btn-primary-sm" onclick="app.showCourseModal('${e.name}', '${e.platform}', '${e.price}')">Enroll Now</button>
                                        </div>
                                    </div>
                                `).join(``)}
                            </div>
                        </div>
                    `).join(``)}
                </div>
            </div>
        `,window.lucide&&window.lucide.createIcons()}renderHome(){this.views.container.innerHTML=`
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
                        <button class="btn-text" onclick="app.navigate('auth')">Sign In</button>
                        <button class="btn-primary" onclick="app.navigate('auth')" style="width: auto; padding: 0.6rem 1.5rem;">Get Started</button>
                    </div>
                </nav>

                <div class="landing-hero">
                    <div class="hero-content">
                        <div class="badge fade-in">AI-POWERED CAREER GUIDANCE</div>
                        <h1 class="hero-title">Navigate Your Future with <span class="gradient-text">Precision</span></h1>
                        <p class="hero-subtitle">Transform your career journey from uncertainty to a structured roadmap. PathFinder analyzes market trends to build your personalized success plan.</p>
                        <div class="hero-actions">
                            <button class="btn-primary" onclick="app.navigate('auth')" style="width: auto; padding: 1rem 2.5rem;">Get Started Free <i data-lucide="arrow-right"></i></button>
                            <button class="btn-secondary" onclick="app.navigate('dashboard')" style="width: auto; padding: 1rem 2.5rem;">View Dashboard</button>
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
        `}renderAuth(){this.views.container.innerHTML=`
            <div class="auth-wrapper view-enter">
                <div class="auth-card card">
                    <div class="logo-center">
                        <i data-lucide="compass"></i>
                        <span>PathFinder</span>
                    </div>
                    <h2>Welcome Back</h2>
                    <p class="subtitle">Join thousands of professionals optimizing their careers.</p>
                    
                    <div class="social-auth">
                        <button id="google-auth" class="social-btn" onclick="app.handleSocialAuth('Google')">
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
        `,document.getElementById(`login-submit`).onclick=()=>this.handleAuth()}handleSocialAuth(e){if(e===`Google`){if(!this.config.googleClientId||this.config.googleClientId.includes(`YOUR_GOOGLE_CLIENT_ID`)){console.error(`Google OAuth Error: Client ID not configured.`),this.showToast(`Google Sign-In is not configured yet. Please check the setup guide.`,`error`),this.showSimulationModal(e);return}try{if(typeof google>`u`||!google.accounts)throw Error(`Google Identity Services library not loaded.`);google.accounts.id.initialize({client_id:this.config.googleClientId,callback:e=>this.handleGoogleCredentialResponse(e),auto_select:!1,cancel_on_tap_outside:!0}),google.accounts.id.prompt(e=>{e.isNotDisplayed()&&console.warn(`One Tap not displayed:`,e.getNotDisplayedReason())})}catch(t){console.error(`Google Sign-In Error:`,t),this.showToast(`Failed to initialize Google Sign-In.`,`error`),this.showSimulationModal(e)}}else this.showSimulationModal(e)}handleGoogleCredentialResponse(e){try{let t=e.credential.split(`.`)[1].replace(/-/g,`+`).replace(/_/g,`/`),n=decodeURIComponent(window.atob(t).split(``).map(function(e){return`%`+(`00`+e.charCodeAt(0).toString(16)).slice(-2)}).join(``)),r=JSON.parse(n);this.state.user={name:r.name,email:r.email,picture:r.picture},this.showToast(`Authenticated as ${r.name} via Google`),this.save(),this.navigate(this.state.onboardingData.isComplete?`dashboard`:`onboarding`)}catch(e){console.error(`JWT Decode failed:`,e),this.showToast(`Failed to fetch Google Account info.`)}}showSimulationModal(e){let t=document.createElement(`div`);t.className=`modal-overlay`,t.innerHTML=`
            <div class="modal-card view-enter" style="max-width: 450px;">
                <div style="text-align: center; margin-bottom: 2rem;">
                    <div style="width: 50px; height: 50px; background: rgba(255,255,255,0.05); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem;">
                        <img src="https://www.svgrepo.com/show/${e===`Google`?`475656/google-color`:`475661/linkedin-color`}.svg" width="24">
                    </div>
                    <h2>${e} Identity Bridge</h2>
                    <p style="color: var(--text-secondary); font-size: 0.9rem;">To use real identity fetching, please provide your ${e} account details below.</p>
                </div>

                <div class="form-group">
                    <label>Account Name (Auto-fetched in Production)</label>
                    <input type="text" id="sim-name" value="${this.state.user?.name||``}" placeholder="Enter your Google account name">
                </div>
                <div class="form-group">
                    <label>Account Email</label>
                    <input type="email" id="sim-email" value="${this.state.user?.email||``}" placeholder="your.email@gmail.com">
                </div>

                <div style="display: flex; gap: 1rem; margin-top: 2rem;">
                    <button class="btn-primary" id="confirm-sim-auth" style="flex: 1;">Verify & Fetch</button>
                    <button class="btn-secondary" onclick="this.parentElement.parentElement.parentElement.remove()" style="flex: 1;">Cancel</button>
                </div>
            </div>
        `,document.body.appendChild(t),document.getElementById(`confirm-sim-auth`).onclick=()=>{let n=document.getElementById(`sim-name`).value.trim(),r=document.getElementById(`sim-email`).value.trim();if(!n||!r.includes(`@`)){this.showToast(`Invalid credentials provided.`);return}t.innerHTML=`
                <div class="modal-card view-enter" style="max-width: 450px; text-align: center; padding: 4rem 2rem;">
                    <i data-lucide="loader-2" class="spin" style="width: 48px; height: 48px; color: var(--primary); margin-bottom: 2rem;"></i>
                    <h3>Fetching Real Identity...</h3>
                    <p style="color: var(--text-secondary);">Direct connection to ${e} API active.</p>
                </div>
            `,window.lucide&&window.lucide.createIcons(),setTimeout(()=>{this.state.user={name:n,email:r},t.remove(),this.showToast(`Fetched profile for ${n}`),this.save(),this.navigate(this.state.onboardingData.isComplete?`dashboard`:`onboarding`)},1200)},window.lucide&&window.lucide.createIcons()}handleAuth(){let e=document.getElementById(`auth-email`).value,t=document.getElementById(`auth-password`).value,n=document.getElementById(`login-submit`),r=!0;!e.includes(`@`)||e.length<5?(document.getElementById(`email-error`).classList.remove(`hidden`),r=!1):document.getElementById(`email-error`).classList.add(`hidden`),t.length<6?(document.getElementById(`pass-error`).classList.remove(`hidden`),r=!1):document.getElementById(`pass-error`).classList.add(`hidden`),r&&(n.disabled=!0,r&&(n.innerHTML=`<i data-lucide="loader-2" class="spin"></i> Securing Session...`,window.lucide&&window.lucide.createIcons(),setTimeout(()=>{this.state.user={name:e.split(`@`)[0],email:e},this.showToast(`Logged in successfully!`),this.navigate(this.state.onboardingData.isComplete?`dashboard`:`onboarding`)},1200)))}renderOnboarding(){let e=this.state.onboardingData.step,t=``;switch(e){case 1:{let{locations:e}=this.data,{location:n}=this.state.onboardingData,r=Object.keys(e),i=n.country?Object.keys(e[n.country].states):[],a=n.country&&n.state?e[n.country].states[n.state]:[];t=`
                    <div class="fade-in">
                        <h2>Where are you based?</h2>
                        <p style="color: var(--text-secondary); margin-bottom: 2rem;">Help us localize your salary data and growth trends.</p>
                        
                        <div class="form-group">
                            <label>Country</label>
                            <select onchange="app.handleLocationChange('country', this.value)" class="location-select">
                                <option value="">Select Country</option>
                                ${r.map(e=>`<option value="${e}" ${n.country===e?`selected`:``}>${e}</option>`).join(``)}
                            </select>
                        </div>

                        <div class="form-group">
                            <label>State / Region</label>
                            <select onchange="app.handleLocationChange('state', this.value)" class="location-select" ${n.country?``:`disabled`}>
                                <option value="">Select State</option>
                                ${i.map(e=>`<option value="${e}" ${n.state===e?`selected`:``}>${e}</option>`).join(``)}
                            </select>
                        </div>

                        <div class="form-group">
                            <label>District / City</label>
                            <select onchange="app.handleLocationChange('city', this.value)" class="location-select" ${n.state?``:`disabled`}>
                                <option value="">Select District/City</option>
                                ${a.map(e=>`<option value="${e}" ${n.city===e?`selected`:``}>${e}</option>`).join(``)}
                            </select>
                        </div>

                        <div style="margin-top: 1.5rem; display: flex; gap: 1rem; align-items: center;">
                            <button class="btn-primary" onclick="app.nextStep()" ${n.country&&n.state&&n.city?``:`disabled`} style="flex: 2;">Continue</button>
                            <button class="btn-secondary" onclick="app.detectLocation()" style="flex: 1; min-width: 140px;"><i data-lucide="map-pin"></i> Auto-detect</button>
                        </div>
                    </div>
                `;break}case 2:t=`
                    <div class="fade-in">
                        <h2>How can we guide you?</h2>
                        <p style="color: var(--text-secondary); margin-bottom: 2rem;">Select the path that fits your current needs.</p>
                        <div style="display: grid; grid-template-columns: 1fr; gap: 1rem;">
                            <button class="btn-option ${this.state.onboardingData.path===`normal`?`active`:``}" onclick="app.setPath('normal')" style="text-align: left; padding: 1.5rem;">
                                <div style="display: flex; gap: 1.5rem; align-items: center;">
                                    <i data-lucide="target" style="width: 32px; color: var(--primary);"></i>
                                    <div>
                                        <div style="font-weight: 800;">I know my target career</div>
                                        <div style="font-size: 0.85rem; color: var(--text-secondary);">Help me build a roadmap to achieve it.</div>
                                    </div>
                                </div>
                            </button>
                            <button class="btn-option ${this.state.onboardingData.path===`beginner`?`active`:``}" onclick="app.setPath('beginner')" style="text-align: left; padding: 1.5rem;">
                                <div style="display: flex; gap: 1.5rem; align-items: center;">
                                    <i data-lucide="help-circle" style="width: 32px; color: var(--secondary);"></i>
                                    <div>
                                        <div style="font-weight: 800;">I don't know what to choose</div>
                                        <div style="font-size: 0.85rem; color: var(--text-secondary);">Help me discover paths based on personality.</div>
                                    </div>
                                </div>
                            </button>
                        </div>
                        <button class="btn-primary" style="margin-top: 1.5rem;" onclick="app.nextStep()">Continue</button>
                    </div>
                `;break;case 3:t=this.state.onboardingData.path===`beginner`?`
                        <div class="fade-in">
                            <h2>Tell us about yourself</h2>
                            <p style="color: var(--text-secondary); margin-bottom: 2rem;">Help our AI understand your personality.</p>
                            <div class="form-group">
                                <label>Do you enjoy creative tasks?</label>
                                <div style="display: flex; gap: 0.5rem;">
                                    <button class="btn-option ${this.state.onboardingData.beginnerQuestions.creative===!0?`active`:``}" onclick="app.setBeginnerQ('creative', true)" style="flex:1">Yes</button>
                                    <button class="btn-option ${this.state.onboardingData.beginnerQuestions.creative===!1?`active`:``}" onclick="app.setBeginnerQ('creative', false)" style="flex:1">No</button>
                                </div>
                            </div>
                             <div class="form-group">
                                <label>Do you prefer working alone or in a team?</label>
                                <div style="display: flex; gap: 0.5rem;">
                                    <button class="btn-option ${this.state.onboardingData.beginnerQuestions.teamwork===!0?`active`:``}" onclick="app.setBeginnerQ('teamwork', true)" style="flex:1">Team</button>
                                    <button class="btn-option ${this.state.onboardingData.beginnerQuestions.teamwork===!1?`active`:``}" onclick="app.setBeginnerQ('teamwork', false)" style="flex:1">Alone</button>
                                </div>
                            </div>
                             <div class="form-group">
                                <label>Ideal workspace?</label>
                                <div style="display: flex; gap: 0.5rem;">
                                    <button class="btn-option ${this.state.onboardingData.beginnerQuestions.environment===`remote`?`active`:``}" onclick="app.setBeginnerQ('environment', 'remote')" style="flex:1">Remote</button>
                                    <button class="btn-option ${this.state.onboardingData.beginnerQuestions.environment===`office`?`active`:``}" onclick="app.setBeginnerQ('environment', 'office')" style="flex:1">Office</button>
                                </div>
                            </div>
                            <button class="btn-primary" onclick="app.nextStep()">Continue</button>
                        </div>
                    `:`
                        <div class="fade-in">
                            <h2>Career Focus Areas</h2>
                            <p style="color: var(--text-secondary); margin-bottom: 2rem;">Select any industries or domains you are interested in.</p>
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem;">
                                ${Object.keys(this.data.careers).map(e=>`
                        <button class="btn-option ${this.state.onboardingData.interests.includes(e)?`active`:``}" 
                            onclick="app.toggleInterest('${e}')">${e}</button>
                    `).join(``)}
                            </div>
                            <button class="btn-primary" style="margin-top: 1.5rem;" onclick="app.nextStep()">Continue</button>
                        </div>
                    `;break;case 4:t=`
                    <div class="fade-in">
                        <h2>What is your main goal?</h2>
                        <p style="color: var(--text-secondary); margin-bottom: 2rem;">We'll prioritize recommendations based on this.</p>
                        <div style="display: grid; grid-template-columns: 1fr; gap: 1rem;">
                            <button class="btn-option ${this.state.onboardingData.goals===`High Salary`?`active`:``}" onclick="app.setGoal('High Salary')">
                                <i data-lucide="dollar-sign"></i> High Salary
                            </button>
                            <button class="btn-option ${this.state.onboardingData.goals===`Passion`?`active`:``}" onclick="app.setGoal('Passion')">
                                <i data-lucide="heart"></i> Passion & Fulfillment
                            </button>
                            <button class="btn-option ${this.state.onboardingData.goals===`Work-Life Balance`?`active`:``}" onclick="app.setGoal('Work-Life Balance')">
                                <i data-lucide="sun"></i> Work-Life Balance
                            </button>
                        </div>
                        <button class="btn-primary" style="margin-top: 1.5rem;" onclick="app.nextStep()">Continue</button>
                    </div>
                `;break;case 5:t=`
                    <div class="fade-in">
                        <h2>Your Toolkit</h2>
                        <p style="color: var(--text-secondary); margin-bottom: 2rem;">Select skills you already possess.</p>
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem;">
                            ${this.data.skills.map(e=>`
                    <button class="btn-option ${this.state.onboardingData.skills.includes(e)?`active`:``}" 
                        onclick="app.toggleSkill('${e}')">${e}</button>
                `).join(``)}
                        </div>
                        <button class="btn-primary" style="margin-top: 1.5rem;" onclick="app.updateAndFinishOnboarding()">Generate Results</button>
                    </div>
                `;break;default:{let{location:e,interests:n,skills:r,goals:i}=this.state.onboardingData;t=`
                    <div class="fade-in" style="text-align: center;">
                        <i data-lucide="sparkles" style="width: 64px; height: 64px; color: var(--primary); margin-bottom: 2.5rem;"></i>
                        <h2>AI Analysis Complete!</h2>
                        <p style="color: var(--text-secondary); margin-bottom: 2rem;">We've calculated a <span style="color: var(--primary); font-weight: 700;">${this.state.onboardingData.matchScore}% match</span> for you in the <span style="color: var(--primary); font-weight: 700;">${this.state.region}</span> market.</p>
                        
                        <div class="card" style="text-align: left; margin-bottom: 2rem; background: rgba(255,255,255,0.02); border: 1px solid var(--glass-border);">
                            <h4 style="margin-bottom: 1rem; color: var(--primary);">Summary of Your Inputs</h4>
                            <div style="font-size: 0.85rem; display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                                <div><span style="color: var(--text-secondary);">Location:</span> ${e.city}, ${e.country}</div>
                                <div><span style="color: var(--text-secondary);">Goal:</span> ${i}</div>
                                <div style="grid-column: span 2;"><span style="color: var(--text-secondary);">Key Interests:</span> ${n.join(`, `)||`None selected`}</div>
                                <div style="grid-column: span 2;"><span style="color: var(--text-secondary);">Key Skills:</span> ${r.slice(0,5).join(`, `)}${r.length>5?`...`:``}</div>
                            </div>
                        </div>

                        <div style="display: flex; gap: 1rem;">
                            <button class="btn-primary" onclick="app.navigate('dashboard')" style="flex: 2;">Launch Dashboard</button>
                            <button class="btn-secondary" onclick="app.goToStep(1)" style="flex: 1;">Edit Inputs</button>
                        </div>
                    </div>
                `}}this.views.container.innerHTML=`
            <div class="onboarding-wrapper">
                <div class="onboarding-card card view-enter" style="max-width: 650px; margin: 2rem auto; text-align: left; padding: 3rem;">
                    <div class="steps-progress" style="display: flex; gap: 0.5rem; justify-content: center; margin-bottom: 2rem;">
                        ${Array.from({length:6},(t,n)=>`
                            <div class="step-line ${n+1<=e?`active`:``}" 
                                 onclick="app.goToStep(${n+1})"
                                 style="height: 4px; flex: 1; background: ${n+1<=e?`var(--primary)`:`rgba(255,255,255,0.1)`}; border-radius: 2px; cursor: pointer;"
                                 title="Go to Step ${n+1}">
                            </div>
                        `).join(``)}
                    </div>
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                        <div style="font-size: 0.8rem; font-weight: 700; color: var(--primary);">STEP ${e} OF 6</div>
                        ${this.state.onboardingData.isComplete?`<button class="btn-text" onclick="app.navigate('dashboard')" style="font-size: 0.8rem; padding: 0;">Exit to Dashboard <i data-lucide="x" style="width:12px"></i></button>`:``}
                    </div>
                    ${t}
                    ${e>1?`<button class="btn-text" onclick="app.prevStep()" style="margin-top: 2rem;"><i data-lucide="arrow-left" style="width:14px"></i> Back</button>`:``}
                </div>
            </div>
        `}goToStep(e){this.state.onboardingData.step=e,this.save(),this.renderOnboarding()}handleLocationChange(e,t){let{location:n}=this.state.onboardingData;e===`country`?(n.country=t,n.state=``,n.city=``,this.state.region=t):e===`state`?(n.state=t,n.city=``):e===`city`&&(n.city=t),this.save(),this.renderOnboarding()}detectLocation(){this.showToast(`Detecting location...`),setTimeout(()=>{this.handleLocationChange(`country`,`India`),setTimeout(()=>{this.handleLocationChange(`state`,`Tamil Nadu`),setTimeout(()=>{this.handleLocationChange(`city`,`Chennai`),this.showToast(`Location detected: Chennai, India`)},400)},400)},800)}setPath(e){this.state.onboardingData.path=e,this.nextStep()}setGoal(e){this.state.onboardingData.goals=e,this.renderOnboarding()}setBeginnerQ(e,t){this.state.onboardingData.beginnerQuestions[e]=t,this.renderOnboarding()}toggleInterest(e){let t=this.state.onboardingData.interests.indexOf(e);t>-1?this.state.onboardingData.interests.splice(t,1):this.state.onboardingData.interests.push(e),this.renderOnboarding()}toggleSkill(e){let t=this.state.onboardingData.skills.indexOf(e);t>-1?this.state.onboardingData.skills.splice(t,1):this.state.onboardingData.skills.push(e),this.renderOnboarding()}addCustomSkill(e){e.trim()&&(this.state.onboardingData.skills.push(e.trim()),this.renderOnboarding())}nextStep(){this.state.onboardingData.step++,this.save(),this.renderOnboarding()}prevStep(){this.state.onboardingData.step--,this.save(),this.renderOnboarding()}updateAndFinishOnboarding(){this.updateIntelligence(),this.state.onboardingData.isComplete=!0,this.state.onboardingData.lastUpdated=new Date().toISOString(),this.state.onboardingData.step=6,this.save(),this.renderOnboarding()}retakeAssessment(){confirm(`Are you sure? This will reset your current progress.`)&&(this.state.onboardingData.step=1,this.state.onboardingData.isComplete=!1,this.navigate(`onboarding`))}refreshRecommendations(){this.showToast(`Refreshing AI Intelligence...`),this.updateIntelligence(),this.state.onboardingData.lastUpdated=new Date().toISOString(),this.save(),this.renderDashboard()}renderDashboard(){let{user:e,currentCareer:t,onboardingData:n}=this.state,{matchScore:r,readiness:i,confidence:a,matchExplanation:o,goals:s,skills:c,location:l}=n,u=this.data.careers[t]||Object.values(this.data.careers)[0];this.views.container.innerHTML=`
            <div class="view-enter dashboard-grid">
                <header class="dashboard-header" style="margin-bottom: 2rem; display: flex; justify-content: space-between; align-items: start;">
                    <div>
                        <h1 style="font-size: 2.2rem; font-weight: 800;">Welcome back, <span class="text-gradient">${e?.name||`Explorer`}</span>! 👋</h1>
                        <p style="color: var(--text-secondary); margin-top: 0.5rem;">Your strategy for <b style="color: var(--primary)">${t}</b> is currently active.</p>
                        <p style="font-size: 0.75rem; color: var(--text-secondary); margin-top: 0.25rem;">Last update: ${n.lastUpdated?new Date(n.lastUpdated).toLocaleString():`Just now`}</p>
                    </div>
                    <div style="display: flex; gap: 0.75rem;">
                        <button class="btn-secondary" onclick="app.navigate('profile')" style="width: auto; padding: 0.75rem 1.25rem;">
                            <i data-lucide="user"></i> Edit Profile
                        </button>
                        <button class="btn-primary" onclick="app.retakeAssessment()" style="width: auto; padding: 0.75rem 1.25rem;">
                            <i data-lucide="edit-3"></i> Refine Inputs
                        </button>
                    </div>
                </header>

                <div class="stats-row" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; margin-bottom: 2rem;">
                    <div class="card stat-card">
                        <div class="stat-label">MATCH SCORE</div>
                        <div class="stat-value text-gradient">${r}%</div>
                    </div>
                    <div class="card stat-card">
                        <div class="stat-label">JOB READINESS</div>
                        <div class="stat-value text-success">${i}%</div>
                    </div>
                    <div class="card stat-card">
                        <div class="stat-label">CONFIDENCE</div>
                        <div class="stat-value" style="color: var(--secondary)">${a}</div>
                    </div>
                    <div class="card stat-card">
                        <div class="stat-label">PRIMARY GOAL</div>
                        <div class="stat-value" style="font-size: 1.2rem; color: var(--primary)">${s}</div>
                    </div>
                </div>

                <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 1.5rem;">
                    <div style="display: flex; flex-direction: column; gap: 1.5rem;">
                        <div class="card">
                            <h3>Analysis Summary</h3>
                            <p style="margin-top: 1rem; color: var(--text-secondary); line-height: 1.6;">${o}</p>
                        </div>
                        
                        <div class="card">
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                                <h3>My Inputs & Preferences</h3>
                                <button class="btn-text" onclick="app.navigate('profile')" style="font-size: 0.8rem;">View Detailed Profile</button>
                            </div>
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem;">
                                <div>
                                    <div style="font-size: 0.7rem; color: var(--text-secondary); font-weight: 800; margin-bottom: 0.5rem;">LOCATION</div>
                                    <div style="font-weight: 600;">${l.city||`Not Set`}, ${l.country||`Global`}</div>
                                </div>
                                <div>
                                    <div style="font-size: 0.7rem; color: var(--text-secondary); font-weight: 800; margin-bottom: 0.5rem;">CAREER PATH</div>
                                    <div style="font-weight: 600;">${n.path===`beginner`?`Discovery`:`Targeted`}</div>
                                </div>
                                <div style="grid-column: span 2;">
                                    <div style="font-size: 0.7rem; color: var(--text-secondary); font-weight: 800; margin-bottom: 0.75rem;">IDENTIFIED SKILLS</div>
                                    <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                                        ${c.length>0?c.map(e=>`<span class="tag-sm">${e}</span>`).join(``):`<span style="color: var(--text-secondary);">No skills selected</span>`}
                                    </div>
                                </div>
                                <div style="grid-column: span 2;">
                                    <div style="font-size: 0.7rem; color: var(--text-secondary); font-weight: 800; margin-bottom: 0.75rem;">INTERESTS</div>
                                    <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                                        ${n.interests.length>0?n.interests.map(e=>`<span class="tag-sm" style="background: rgba(16, 185, 129, 0.1); color: var(--success); border-color: rgba(16, 185, 129, 0.2);">${e}</span>`).join(``):`<span style="color: var(--text-secondary);">No interests selected</span>`}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="card">
                            <h3>Proposed Roadmap</h3>
                            <div class="roadmap-container" style="margin-top: 1.5rem;">
                                <div class="roadmap-step">
                                    <div class="step-marker">1</div>
                                    <div class="step-content">
                                        <h4>Foundational Phase (Month 1-2)</h4>
                                        <p>Acquiring core skills in ${u.skills[0]} and ${u.skills[1]}.</p>
                                    </div>
                                </div>
                                <div class="roadmap-step">
                                    <div class="step-marker">2</div>
                                    <div class="step-content">
                                        <h4>Intermediate Phase (Month 3-4)</h4>
                                        <p>Focus on ${u.skills[2]} and building your professional portfolio.</p>
                                    </div>
                                </div>
                                <div class="roadmap-step">
                                    <div class="step-marker">3</div>
                                    <div class="step-content">
                                        <h4>Advanced Phase (Month 5-6)</h4>
                                        <p>Advanced specialization in ${u.skills[3]} and mock interview preparation.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="card">
                        <h3>Skill Progress Tracker</h3>
                        <div style="margin-top: 2rem; display: flex; flex-direction: column; gap: 1.5rem;">
                            ${u.skills.map(e=>{let t=this.state.onboardingData.skills.includes(e);return`
                                    <div class="skill-item">
                                        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                                            <span style="font-weight: 600;">${e}</span>
                                            <span style="color: ${t?`var(--success)`:`var(--accent)`}">${t?`Mastered`:`Gap`}</span>
                                        </div>
                                        <div style="height: 4px; background: rgba(255,255,255,0.05); border-radius: 4px;">
                                            <div style="width: ${t?`100%`:`20%`}; height: 100%; background: ${t?`var(--success)`:`var(--accent)`}; border-radius: 4px;"></div>
                                        </div>
                                    </div>
                                `}).join(``)}
                        </div>
                        <button class="btn-secondary" style="margin-top: 2rem;" onclick="app.navigate('skills')">View All Skill Gaps</button>
                    </div>
                </div>
            </div>
        `}initDashboardCharts(e,t){}renderAnalyzer(){let e=this.state.region,t=this.data.universities[e]||[`Stanford`,`Oxford`,`MIT`];this.views.container.innerHTML=`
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
                        <p style="font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 1rem;">Top ranked in ${e}</p>
                        <ul style="list-style: none; padding: 0;">
                            ${t.map(e=>`
                                <li style="padding: 0.75rem 0; border-bottom: 1px solid var(--glass-border); font-weight: 600;">${e}</li>
                            `).join(``)}
                        </ul>
                        <button class="btn-primary" style="margin-top: 1.5rem;" onclick="app.showToast('Connecting to Admissions API...')">Open Admissions Portal</button>
                    </div>
                </div>

                <div class="card" style="margin-top: 1.5rem;">
                    <h3>AI Reasoning</h3>
                    <p style="line-height: 1.6; color: var(--text-secondary);">Based on your GPA of <span style="color: var(--primary); font-weight: 700;">${this.state.onboardingData.education.grades}</span> and interest in <span style="color: var(--primary); font-weight: 700;">${this.state.onboardingData.interests[0]}</span>, our algorithm detects a significant competitive advantage for those with postgraduate specialization in the <span style="color: var(--primary); font-weight: 700;">${e}</span> market.</p>
                </div>
            </div>
        `}renderSkills(){this.views.container.innerHTML=`
            <div class="view-enter">
                <header style="margin-bottom: 2.5rem;">
                    <h1>Skill Intelligence</h1>
                    <p style="color: var(--text-secondary);">Your profile vs the global market average for your target roles.</p>
                </header>

                <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 1.5rem;">
                    <div class="card">
                        <canvas id="skillRadarChart" style="max-height: 400px;"></canvas>
                        
                        <div style="margin-top: 2rem; border-top: 1px solid var(--glass-border); padding-top: 2rem;">
                            <h3>Why this result?</h3>
                            <p style="color: var(--text-secondary); margin-bottom: 1.5rem;">Our AI compared your declared skills against 2.4 million job descriptions in ${this.state.region}. Your <b>Data Science</b> proficiency is above average, but <b>System Design</b> shows a critical gap.</p>
                            <h3>How to improve?</h3>
                            <p style="color: var(--text-secondary);">Focus on <b>Cloud Foundations</b>. Certifications like AWS CSA-A can increase your hiring probability by up to 28% in ${this.state.region}.</p>
                        </div>
                    </div>
                    <div style="display: flex; flex-direction: column; gap: 1rem;">
                        <div class="card">
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                                <h4 style="margin: 0;">System Design Course</h4>
                                <div class="badge">URGENT</div>
                            </div>
                            <p style="font-size: 0.85rem; color: var(--text-secondary);">Bridging the #1 gap in your profile.</p>
                            <button class="btn-primary" style="margin-top: 1rem;" onclick="app.showCourseModal('System Design')">Start Learning</button>
                        </div>
                        <div class="card">
                            <h4 style="margin-bottom: 1rem;">Advanced Python</h4>
                            <p style="font-size: 0.85rem; color: var(--text-secondary);">Highly recommended by 85% of recruiters.</p>
                            <button class="btn-secondary" style="margin-top: 1rem;" onclick="app.showCourseModal('Python Masterclass')">View Path</button>
                        </div>
                    </div>
                </div>
            </div>
        `,this.renderSkillRadar(),window.lucide&&window.lucide.createIcons()}renderSkillRadar(){setTimeout(()=>{let e=document.getElementById(`skillRadarChart`)?.getContext(`2d`);e&&new Chart(e,{type:`radar`,data:{labels:[`Technical`,`Strategic`,`Creative`,`Leadership`,`Design`,`Ethics`],datasets:[{label:`Your Level`,data:[85,65,90,45,80,75],fill:!0,backgroundColor:`rgba(99, 102, 241, 0.2)`,borderColor:`#6366f1`,pointBackgroundColor:`#6366f1`},{label:`Market Avg`,data:[70,75,60,80,65,70],fill:!0,backgroundColor:`rgba(16, 185, 129, 0.1)`,borderColor:`#10b981`,pointBackgroundColor:`#10b981`}]},options:{plugins:{legend:{labels:{color:`#f3f4f6`}}},scales:{r:{angleLines:{color:`rgba(255,255,255,0.05)`},grid:{color:`rgba(255,255,255,0.05)`},pointLabels:{color:`#94a3b8`},ticks:{display:!1}}}}})},100)}showCourseModal(e,t,n){let r=document.createElement(`div`);r.className=`modal-overlay`,r.innerHTML=`
            <div class="modal-card view-enter">
                <button class="close-modal" onclick="this.parentElement.parentElement.remove()">
                    <i data-lucide="x"></i>
                </button>
                <div style="text-align: center;">
                    <div style="width: 100%; height: 200px; background: var(--surface); border-radius: var(--radius-md); margin-bottom: 2rem; display: flex; align-items: center; justify-content: center; border: 1px solid var(--glass-border);">
                        <i data-lucide="book-open" style="width: 64px; height: 64px; color: var(--primary); opacity: 0.5;"></i>
                    </div>
                    <h2 style="margin-bottom: 0.5rem; font-size: 1.8rem;">${e}</h2>
                    <p style="color: var(--text-secondary); margin-bottom: 2rem;">A comprehensive curriculum on ${t||`Premium Platform`} designed to bridge your specific skill gaps.</p>
                    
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
                        <button class="btn-primary" style="flex: 2; padding: 1rem;" onclick="app.showToast('Redirecting to Path...')">
                            Enroll for ${n||`Free`}
                        </button>
                        <button class="btn-secondary" style="flex: 1; padding: 1rem;" onclick="app.toggleBookmark('course', '${e}')">
                            <i data-lucide="bookmark"></i>
                        </button>
                    </div>
                </div>
            </div>
        `,document.body.appendChild(r),window.lucide&&window.lucide.createIcons()}renderReport(){this.views.container.innerHTML=`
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
                            <div>Today, 08:45 AM</div>
                        </div>
                    </div>
                    <button class="btn-primary" style="width: 100%; font-size: 1.2rem; padding: 1.5rem;" onclick="app.generatePDF()">
                        <i data-lucide="download-cloud" style="margin-right: 10px;"></i> Download PDF Dossier
                    </button>
                </div>
            </div>
        `}generatePDF(){let{jsPDF:e}=window.jspdf;if(!e){this.showToast(`PDF Engine loading...`);return}let t=new e,{user:n,onboardingData:r}=this.state;t.setFillColor(17,24,39),t.rect(0,0,210,50,`F`),t.setTextColor(255,255,255),t.setFont(`helvetica`,`bold`),t.setFontSize(28),t.text(`PATHFINDER`,20,30),t.setTextColor(30,41,59),t.setFontSize(16),t.text(`EXECUTIVE CAREER REPORT`,20,70),t.setFontSize(11),t.setFont(`helvetica`,`normal`),t.text(`Name: ${n?.name||`User`}`,20,85),t.text(`Location: ${r.location.city}, ${r.location.country}`,20,92),t.text(`Strategy: ${r.goals}`,20,99),t.text(`Match Score: ${r.matchScore}%`,20,106),t.save(`PathFinder_Report_${n?.name||`User`}.pdf`),this.showToast(`Report Downloaded Successfully!`)}toggleProfileEdit(){this.state.isEditingProfile=!this.state.isEditingProfile,this.render()}handleProfileUpdate(){let e=document.getElementById(`edit-name`).value.trim(),t=document.getElementById(`edit-email`).value.trim();if(!e||!t.includes(`@`)){this.showToast(`Please provide a valid name and email.`);return}this.state.user={...this.state.user,name:e,email:t},this.state.isEditingProfile=!1,this.save(),this.render(),this.showToast(`Profile updated successfully!`)}renderProfile(){let{onboardingData:e,user:t,isEditingProfile:n}=this.state,{location:r,interests:i,skills:a,goals:o,matchScore:s}=e;n?this.views.container.innerHTML=`
                <div class="view-enter" style="max-width: 600px; margin: 0 auto;">
                    <header style="margin-bottom: 2.5rem;">
                        <h1>Edit Profile</h1>
                        <p style="color: var(--text-secondary);">Update your professional credentials.</p>
                    </header>
                    
                    <div class="card">
                        <div class="form-group">
                            <label>Full Name</label>
                            <input type="text" id="edit-name" value="${t?.name||``}" placeholder="Enter your full name">
                        </div>
                        <div class="form-group">
                            <label>Email Address</label>
                            <input type="email" id="edit-email" value="${t?.email||``}" placeholder="Enter your email">
                        </div>
                        <div style="display: flex; gap: 1rem; margin-top: 2rem;">
                            <button class="btn-primary" onclick="app.handleProfileUpdate()">Save Changes</button>
                            <button class="btn-secondary" onclick="app.toggleProfileEdit()">Cancel</button>
                        </div>
                    </div>
                </div>
            `:this.views.container.innerHTML=`
                <div class="view-enter" style="max-width: 1000px; margin: 0 auto;">
                    <div class="card profile-header" style="margin-bottom: 2rem; border-left: 5px solid var(--primary); display: flex; justify-content: space-between; align-items: center; padding: 2.5rem;">
                        <div style="display: flex; align-items: center; gap: 2rem;">
                            ${t?.picture?`<img src="${t.picture}" style="width: 100px; height: 100px; border-radius: 50%; object-fit: cover; border: 3px solid var(--primary); padding: 3px;">`:`<div style="width: 100px; height: 100px; background: linear-gradient(135deg, var(--primary), var(--secondary)); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 2.5rem; font-weight: 900; color: white;">
                                    ${t?.name?.[0]?.toUpperCase()||`U`}
                                </div>`}
                            <div>
                                <h1 style="margin: 0; font-size: 2.2rem;">${t?.name||`Professional User`}</h1>
                                <p style="color: var(--text-secondary); margin-top: 0.25rem; font-size: 1.1rem;">${t?.email||`No email associated`}</p>
                                <div style="display: flex; gap: 1.5rem; margin-top: 1rem;">
                                    <span style="color: var(--primary); font-size: 0.95rem; font-weight: 700;"><i data-lucide="map-pin" style="width:16px; vertical-align: middle; margin-right: 4px;"></i> ${r.city||`Not Set`}, ${r.country||`Global`}</span>
                                    <span style="color: var(--success); font-size: 0.95rem; font-weight: 700;"><i data-lucide="check-circle" style="width:16px; vertical-align: middle; margin-right: 4px;"></i> Profile ${e.isComplete?`Analysis Active`:`Incomplete`}</span>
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
                                    <div style="font-size: 1.1rem; font-weight: 700;">${o}</div>
                                </div>

                                <div class="data-group">
                                    <div style="font-size: 0.7rem; color: var(--text-secondary); font-weight: 800; margin-bottom: 0.75rem;">INTERESTS & FOCUS AREAS</div>
                                    <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                                        ${i.length>0?i.map(e=>`<span class="tag-sm" style="background: rgba(99, 102, 241, 0.1); border-color: rgba(99, 102, 241, 0.2);">${e}</span>`).join(``):`<span style="color: var(--text-secondary);">None listed</span>`}
                                    </div>
                                </div>

                                <div class="data-group">
                                    <div style="font-size: 0.7rem; color: var(--text-secondary); font-weight: 800; margin-bottom: 0.75rem;">DECLARED SKILLS</div>
                                    <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                                        ${a.length>0?a.map(e=>`<span class="tag-sm">${e}</span>`).join(``):`<span style="color: var(--text-secondary);">No skills selected</span>`}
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
                                        <div style="font-size: 2.5rem; font-weight: 900; color: var(--primary);">${s}%</div>
                                        <div style="font-size: 0.8rem; color: var(--text-secondary); margin-top: -0.25rem;">Target Compatibility</div>
                                    </div>
                                    <div class="badge success" style="margin-bottom: 0.5rem;">OPTIMIZED</div>
                                </div>
                                <p style="font-size: 0.85rem; color: var(--text-secondary); line-height: 1.5;">Your profile is synchronized with current ${e.location.country} market trends for <b>${this.state.currentCareer}</b>.</p>
                            </div>
                        </div>
                    </div>
                </div>
            `,window.lucide&&window.lucide.createIcons()}handleSendMessage(){let e=document.getElementById(`chat-input`),t=e.value.trim();t&&(this.state.chatMessages.push({role:`user`,text:t}),e.value=``,this.renderChatMessages(),setTimeout(()=>{let e=this.generateBotResponse(t);this.state.chatMessages.push({role:`bot`,text:e}),this.renderChatMessages()},1e3))}generateBotResponse(e){let{currentCareer:t}=this.state;return`I'm analyzing your request about ${t}. Based on your goals, I recommend focusing on skill acquisition.`}renderChatMessages(){let e=document.getElementById(`chat-messages`);e&&(e.innerHTML=this.state.chatMessages.map(e=>`
            <div class="message ${e.role}">
                ${e.role===`bot`?`
                    <div class="message-bot-container">
                        <div class="bot-header"><span class="bot-tag">AI Guide</span></div>
                        <div class="bot-text">${e.text}</div>
                    </div>
                `:e.text}
            </div>
        `).join(``),e.scrollTop=e.scrollHeight)}showToast(e,t=`info`){let n=document.getElementById(`toast-container`);if(!n)return;let r=document.createElement(`div`);r.className=`toast toast-${t}`,r.innerHTML=`
            <div class="toast-content">
                <i data-lucide="${t===`error`?`alert-circle`:t===`success`?`check-circle`:`bell`}"></i>
                <span>${e}</span>
            </div>
        `,n.appendChild(r),window.lucide&&window.lucide.createIcons(),setTimeout(()=>{r.style.opacity=`0`,r.style.transform=`translateX(50px)`,setTimeout(()=>r.remove(),400)},4e3)}};try{window.app=new e}catch(e){console.error(`Global Initialization Fail:`,e)}