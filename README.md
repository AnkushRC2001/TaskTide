# TaskTide 🌊

Welcome to **TaskTide**, a friendly, lighthearted project management tool designed to help you catch the perfect wave of productivity!

---

## ✨ Features
- **Ocean-Themed UI**: Lighthearted, bubbly design for a stress-free workflow.
- **Sequential Task IDs**: Like Jira, but friendlier (e.g., `WAVE-1`, `WAVE-2`).
- **Joyful Kanban Board**: Drag-and-drop tasks between "To Do", "In Progress", and "Done".
- **GitHub Sync**: Fetch and update issues directly from your repositories.
- **Robust Validations**: Powered by Zod to keep your project board organized.

---

## 🏁 Getting Started

### Prerequisites
- **Node.js**: Version 18.0.0 or higher.
- **NPM**: (Comes with Node.js) or Yarn.
- **SQLite**: No separate installation required (local file-based).

### Installation & Setup
1. **Install Dependencies**:
   ```bash
   npm install
   ```
2. **Configure Environment**:
   Create a `.env` file in the root directory:
   ```env
   DATABASE_URL="file:./dev.db"
   # Optional: Add a GitHub Token to avoid rate limits
   # GITHUB_TOKEN="your_personal_access_token_here"
   ```
3. **Initialize Database**:
   ```bash
   npx prisma db push
   npx prisma generate
   ```
4. **Catch the Wave!** 🏄‍♂️:
   ```bash
   npm run dev
   ```
   Live at: **[http://localhost:3000](http://localhost:3000)**

---

## 📖 User Manual

### Adventures (Projects)
- **Start an Adventure**: Create projects to organize your epic workflows.
- **Bouncy Keys**: Every adventure has a unique key (2-6 chars, e.g., `WAVE`).
- **Dashboard**: View all active adventures on "Your Adventures".

### Board Interaction
- **Move with Ease**: Simply drag-and-drop tasks between columns.
- **Surf IDs**: Tasks are numbered with your project key (e.g., `SURF-1`).
- **Priority Bubbles**: Color-coded badges (Low, Medium, High).

### Rules (Validations)
- **Project Name**: Max 50 characters.
- **Project Key**: 2-6 Alphanumeric, must be unique!
- **Task Title**: 1-100 characters required.

---
*Ride the wave of productivity!* 🏄‍♂️
