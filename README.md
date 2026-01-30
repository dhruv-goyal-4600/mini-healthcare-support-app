# 🏥 Mini Healthcare Support Web App

**Concept-Level Application for NGO Rapid Response**

![Project Status](https://img.shields.io/badge/Status-Prototype-blue) ![License](https://img.shields.io/badge/License-MIT-green)

## 📌 Problem Statement
NGOs receiving high volumes of healthcare support requests often struggle to prioritize them manually. This application aims to:
1.  **Digitize** the intake process for clarity and speed.
2.  **Provide "AI-Powered" Insights** to instantly highlight emergencies and trends.
3.  **Support Decision Making** by reducing the cognitive load on human coordinators.

## 🛠️ Tech Stack
-   **Frontend**: React (Vite)
-   **Styling**: Vanilla CSS (Glassmorphism + Responsive Design)
-   **State Management**: React `useState` + `localStorage` (for persistence)
-   **Deployment**: Vercel / Netlify Ready

## 🧠 AI-Based Data Summary (The "Brain")
The core feature of this app is the **AI Summary Panel**. Instead of just a list, it acts as an intelligent assistant:
-   **Analysis**: It scans all local submissions to calculate the most common needs.
-   **Alerts**: It instantly flags any "Emergency Help" requests with a visual warning.
-   **Natural Language Generation**: It constructs human-readable sentences (e.g., *"The most urgent category appears to be Medicine Assistance..."*) rather than just raw numbers.

## 🚀 How to Run Locally

1.  **Clone the repository** (if applicable) or download the source.
2.  **Install Dependencies**:
    ```bash
    npm install
    ```
3.  **Start the Development Server**:
    ```bash
    npm run dev
    ```
4.  Open the link provided in the terminal (usually `http://localhost:5173`).

## 🌍 Live Deployment Guide

### Option 1: Vercel (Recommended)
1.  Push this code to a GitHub repository.
2.  Log in to [Vercel](https://vercel.com).
3.  Click **"Add New"** > **"Project"**.
4.  Import your repository.
5.  Click **"Deploy"**. (Vite is automatically detected).

### Option 2: Netlify Drop
1.  Run `npm run build` locally.
2.  Drag and drop the created `dist` folder into [Netlify Drop](https://app.netlify.com/drop).

## 🔮 Future Improvements
-   [ ] **Backend Integration**: Connect to a real database (Firebase/Supabase).
-   [ ] **Real LLM API**: Integrate OpenAI/Gemini API for deeper sentiment analysis of messages.
-   [ ] **Geolocation**: Auto-detect patient location for logistics planning.
