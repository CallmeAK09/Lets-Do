<div align="center">

<img src="./public/lets-do-logo.png" alt="Let's DO Logo" width="96" />

# ✅ Let's **DO**

### *Plan it. Track it. Get it done.* 🚀

<p>
  A modern, responsive dark-themed task management dashboard built with <strong>React 19</strong>, <strong>Vite 8</strong>, and <strong>Oxlint</strong> — featuring real-time statistics, smart duplicate validation, localStorage persistence, scrollable task lists, and clean pagination.
</p>

<br />

<img src="./docs/hero-banner.svg" alt="Let's DO Animated Banner" width="100%" />

</div>

---

## ✨ Key Features

- 📊 **Live Task Dashboard (`TaskStats`)** — Real-time cards displaying **Total Tasks**, **Active Tasks**, and **Completed Tasks** with subtle hover elevation and color-coded metrics.
- ➕ **Smart Task Creation (`NewTask`)** — Validates non-empty submissions (`"Please enter a task."`), blocks duplicate active tasks case-insensitively (`"This task already exists!"`), includes an inline clear (`×`) button, and auto-dismisses validation alerts after 3 seconds.
- 🔍 **Instant Filtering (`TaskFilters`)** — Switch smoothly between **All**, **Active**, and **Completed** views while automatically resetting pagination to page `1`.
- 📋 **Interactive & Scrollable Task List (`TasksList`)** — Custom animated checkboxes, strikethrough styling for completed tasks, one-click delete (`🗑 Delete`), context-aware empty state messages, and an internally scrollable list container (`max-height: 800px`) with a styled thin scrollbar.
- 📄 **Smart Pagination (`Pagination`)** — Paginates `5` tasks per page (`tasksPerPage = 5`) on **All** and **Active** views, dynamically displaying `Previous`, page numbers `1..3`, ellipsis (`...`), last page, and `Next` when exceeding 3 pages, plus automatic page clamping when tasks are deleted.
- 💾 **Automatic Persistence (`localStorage`)** — Saves and restores your task list under the `"tasks"` key in `window.localStorage` using `crypto.randomUUID()` for unique task IDs.
- 📱 **Responsive Sticky Layout** — Sticky top navigation bar (`Header`), centered `75%` desktop width (`85%` on tablets `<= 1024px`, `100%` on mobile `<= 768px`), and body scrolling with hidden scrollbars.

---

## 🖥️ Animated UI Preview

<div align="center">
  <img src="./docs/ui-preview.svg" alt="Let's DO Animated UI Preview" width="100%" />
</div>

---

## 🏗️ Architecture & State Flow

State is managed centrally in [`src/App.jsx`](./src/App.jsx) and flows cleanly down to six focused UI components:

<div align="center">
  <img src="./docs/architecture-flow.svg" alt="Let's DO Animated Component Architecture" width="100%" />
</div>

| Component | File | Responsibility |
| :--- | :--- | :--- |
| 🧭 **Header** | [`src/components/Header.jsx`](./src/components/Header.jsx) | Sticky top brand bar featuring `lets-do-logo.png`, title, and tagline |
| 📊 **TaskStats** | [`src/components/TaskStats.jsx`](./src/components/TaskStats.jsx) | 3-column summary grid for `totalTasks`, `activeTasks`, and `completedTasks` |
| ✍️ **NewTask** | [`src/components/NewTask.jsx`](./src/components/NewTask.jsx) | Controlled input form with clear button, empty check, and duplicate detection |
| 🎛️ **TaskFilters** | [`src/components/TaskFilters.jsx`](./src/components/TaskFilters.jsx) | Filter buttons (`all`, `active`, `completed`) that reset `currentPage` to `1` |
| ✅ **TasksList** | [`src/components/TasksList.jsx`](./src/components/TasksList.jsx) | Scrollable list rendering task checkboxes, delete buttons, and empty states |
| 🔢 **Pagination** | [`src/components/Pagination.jsx`](./src/components/Pagination.jsx) | Page controls (`5` tasks/page) shown when `filter !== "completed"` and `totalPages > 0` |

---

## 🛠️ Tech Stack

| Category | Technology | Version |
| :--- | :--- | :--- |
| ⚛️ **UI Library** | React & React DOM | `^19.3.1` |
| ⚡ **Build Tool** | Vite & `@vitejs/plugin-react` | `^8.4.0` / `^6.3.0` |
| 🛠️ **DevTools** | `@vitejs/devtools` (serve mode) | `^0.8.3` |
| 🧹 **Linter** | Oxlint (`react` & `oxc` plugins) | `^1.94.0` |
| 🎨 **Styling** | Vanilla CSS3 (per-component stylesheets) | — |

---

## 📁 Project Structure

```text
lets-do/
├── public/
│   └── lets-do-logo.png          # 🖼️ Brand logo & favicon
├── docs/
│   ├── hero-banner.svg           # ✨ Animated README hero banner
│   ├── ui-preview.svg            # 🖥️ Animated dashboard preview
│   └── architecture-flow.svg     # 🏗️ Animated state & component flow
├── src/
│   ├── components/
│   │   ├── Header.jsx / .css     # 🧭 Sticky top header
│   │   ├── TaskStats.jsx / .css  # 📊 3-card task metrics
│   │   ├── NewTask.jsx / .css    # ➕ Add task form & validation
│   │   ├── TaskFilters.jsx / .css# 🔍 All / Active / Completed tabs
│   │   ├── TasksList.jsx / .css  # ✅ Scrollable task items
│   │   └── Pagination.jsx / .css # 📄 Page navigation controls
│   ├── App.jsx                   # 🧠 Central state, filtering, pagination & localStorage
│   ├── App.css                   # 📐 Dashboard container layout
│   ├── index.css                 # 🎨 Global gradient theme & hidden body scrollbar
│   └── main.jsx                  # 🚀 React entry point (StrictMode)
├── .oxlintrc.json                # 🧹 Oxlint React & Oxc rules
├── index.html                    # 🌐 HTML shell & favicon link
├── package.json                  # 📦 Dependencies & scripts
└── vite.config.js                # ⚙️ Vite + React + DevTools configuration
```

---

## 🚀 Getting Started

### 1️⃣ Install Dependencies

```bash
npm install
```

### 2️⃣ Start Development Server

```bash
npm run dev
```

### 3️⃣ Lint the Codebase

```bash
npm run lint
```

### 4️⃣ Build & Preview for Production

```bash
npm run build
npm run preview
```

---

## 🎨 Design System & Responsive Breakpoints

### Color Palette

| Role | Color | Hex |
| :--- | :--- | :--- |
| 🌌 **App Background** | Deep Navy Gradient | `#101827` → `#0B1F3A` |
| 🖤 **Sticky Header** | Pure Black | `#000000` |
| 🃏 **Card Surface** | Slate Navy | `#192A43` |
| 🔲 **Borders & Track** | Steel Blue | `#243B60` |
| 💙 **Primary Accent** | Electric Blue | `#168BFF` |
| 💚 **Completed Accent** | Emerald Green | `#16C765` |
| ❤️ **Delete / Error** | Coral Red | `#FF6B6B` |

### Responsive Widths

| Viewport | Breakpoint | Main Sections Width | Tasks List Max Height |
| :--- | :--- | :---: | :---: |
| 🖥️ **Desktop** | `> 1024px` | `75%` | `800px` |
| 📱 **Tablet** | `<= 1024px` | `85%` | `800px` |
| 📲 **Mobile** | `<= 768px` | `100%` | `800px` |
| 🤏 **Small Mobile** | `<= 480px` | `100%` | `640px` |

---

<div align="center">

Made with 💙 using **React 19** + **Vite 8**

</div>
