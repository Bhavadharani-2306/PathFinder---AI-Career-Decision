# PathFinder – AI Career Decision Platform

An AI-powered career decision platform that helps users explore career options, compare career paths, identify skill gaps, understand market trends, and build a personalized career roadmap.

Website Link : https://bhavadharani-2306.github.io/PathFinder---AI-Career-Decision/

---

## Overview

PathFinder lets users enter their location, interests, skills, education, and career goals to get personalized guidance. It brings career recommendations, comparisons, skill-gap analysis, market insights, learning paths, and a roadmap together in one platform.

---

## Key Features

- **Personalized Career Guidance** – recommendations based on user profile
- **Career Dashboard** – overview of progress, direction, and recommendations
- **Career Comparison** – compare paths by skills, salary, growth, and risk
- **Decision Analyzer** – evaluate how well a career fits the user's profile
- **Skill Gap Analysis** – highlights skills to develop
- **Market Insights** – industry trends, growth, salary, and demand data
- **Career Library** – structured info on career domains and companies
- **Career Roadmap** – step-by-step preparation plan
- **AI Career Assistant** – interactive Q&A for career guidance
- **Career Reports** – downloadable summaries
- **Profile Management** & **Google Sign-In**

---

## Supported Career Domains

PathFinder currently contains structured career information for multiple domains:

- **Technology & Software**
- **Data Science & AI**
- **Business & Finance**
- **Creative Arts & Design**
- **Healthcare & Medicine**

Each career domain contains information such as:

- Required skills
- Salary ranges
- Relevant companies
- Industry trends
- Growth indicators
- Career risk
- Preparation time
- Recommended learning paths

---

## Tech Stack

### Frontend & Core Technologies

- **HTML5**
- **CSS3**
- **JavaScript**
- **Vite**

### Visualization & UI

- **Recharts**
- **Framer Motion**
- **Lucide React**

### Utilities

- **jsPDF**
- **Canvas Confetti**

### Authentication

- **Google Identity Services**

---

## Project Architecture

```text
                     User Profile
                          │
                          ▼
          ┌─────────────────────────────┐
          │ Interests + Skills          │
          │ Education + Goals           │
          │ Location + Readiness        │
          └─────────────────────────────┘
                          │
                          ▼
              Career Decision Engine
                          │
                          ▼
               Career Data & Logic
                          │
          ┌───────────────┼───────────────┐
          ▼                ▼               ▼
      Career            Career          Skill Gap
   Recommendation      Comparison       Analysis
          │                │               │
          └───────────────┼───────────────┘
                          │
          ┌───────────────┼───────────────┐
          ▼                ▼               ▼
      Market            Learning        Career
      Insights           Paths          Roadmap
          │                │               │
          └───────────────┼───────────────┘
                          ▼
               Dashboard & Reports
                          │
                          ▼
                AI Career Assistant
```

---

## Project Structure

```
PathFinder---AI-Career-Decision/
├── index.html
├── app.js
├── style.css
├── index-Fq0mwVW1.js
├── index-B8DcWnOG.css
├── package.json
├── package-lock.json
└── README.md

```

---

## Setup

```bash
git clone https://github.com/Bhavadharani-2306/PathFinder---AI-Career-Decision.git
cd PathFinder---AI-Career-Decision
npm install
npm run dev       # start dev server
npm run build      # build for production
npm run preview    # preview production build
```

Deployed as a static site via **GitHub Pages**.

---

## Future Enhancements

- Real-time job market and salary data via APIs
- Resume-based career recommendations
- Advanced AI/LLM career conversations
- More countries, industries, and career domains

---

## Conclusion

**PathFinder** aims to make career planning more structured, personalized, and accessible.

Instead of relying only on general career information, the platform brings together **profile-based decision support, career comparison, skill-gap analysis, market insights, learning paths, career roadmaps, and career reports** in a single application.

The goal is to help users make better-informed career decisions and understand the practical steps required to move toward their desired career.

---
