# GitHub Explorer

A modern, feature-rich web application for discovering, analyzing, and organizing GitHub repositories. Built with React and powered by the GitHub API, this application provides an intuitive interface for exploring repositories with advanced search, analytics, and bookmarking capabilities.

This allows you to explore GitHub repos according to the language, stars and update time and helps you to bookmark it and show some stats about the repo.

## 🚀 Features

- **🔍 Smart Search**: Search through millions of GitHub repositories with powerful filtering options
- **📊 Detailed Analytics**: View comprehensive repository statistics including top contributors and issue distribution with beautiful charts
- **📚 Bookmarks & Notes**: Save your favorite repositories and add personal notes (stored locally in your browser)
- **🎨 Modern UI**: Beautiful gradient design with smooth animations and responsive layout
- **📱 Responsive Design**: Works seamlessly on desktop and mobile devices

## 📋 Table of Contents

- [Project Structure](#project-structure)
- [Dependencies & Modules](#dependencies--modules)
- [Components](#components)
- [Hooks](#hooks)
- [Utilities](#utilities)
- [Getting Started](#getting-started)
- [Usage](#usage)

## 📁 Project Structure

```
github-explorer/
├── public/
├── src/
│   ├── components/
│   │   ├── IntroPage.jsx          # Introduction/welcome page
│   │   ├── SearchBar.jsx           # Search input component
│   │   ├── FilterSelect.jsx        # Filter dropdown component
│   │   ├── RepositoryCard.jsx      # Repository display card
│   │   ├── RepositoryChart.jsx     # Analytics charts component
│   │   ├── BookmarkedRepos.jsx     # Bookmarks view component
│   │   ├── BookmarkButton.jsx      # Bookmark toggle button
│   │   └── NoteModal.jsx           # Note editing modal
│   ├── hooks/
│   │   ├── useLocalStorage.js      # LocalStorage hook
│   │   └── useGitHubStats.js       # GitHub stats fetching hook
│   ├── utils/
│   │   └── api.js                  # GitHub API functions
│   ├── App.jsx                     # Main application component
│   ├── main.jsx                    # Application entry point
│   └── index.css                   # Global styles and animations
├── index.html                      # HTML template
├── package.json                    # Dependencies and scripts
└── README.md                       # This file
```

## 📦 Dependencies & Modules

### Production Dependencies

#### **React** (`^18.3.1`)

- **Purpose**: Core JavaScript library for building user interfaces
- **Usage**: Used throughout the application for component-based architecture, state management, and UI rendering
- **Key Features Used**:
  - Functional components with hooks (`useState`, `useEffect`)
  - Component composition and props
  - Event handling

#### **React DOM** (`^18.3.1`)

- **Purpose**: React package for DOM rendering
- **Usage**: Renders React components to the browser DOM
- **Key Features Used**:
  - `ReactDOM.createRoot()` for rendering the app
  - Client-side rendering

#### **Chart.js** (`^4.4.1`)

- **Purpose**: Powerful charting library for data visualization
- **Usage**: Provides the core charting functionality for repository analytics
- **Key Features Used**:
  - Bar charts for contributor statistics
  - Doughnut charts for issue distribution
  - Chart configuration and customization

#### **React-ChartJS-2** (`^5.2.0`)

- **Purpose**: React wrapper for Chart.js
- **Usage**: Enables easy integration of Chart.js charts into React components
- **Key Features Used**:
  - `<Bar>` component for bar charts
  - `<Doughnut>` component for pie/doughnut charts
  - React-friendly chart rendering

### Development Dependencies

#### **Vite** (`^7.2.4`)

- **Purpose**: Next-generation frontend build tool
- **Usage**: Development server, build tooling, and hot module replacement
- **Key Features Used**:
  - Fast development server
  - Optimized production builds
  - ES module support

#### **@vitejs/plugin-react** (`^4.2.1`)

- **Purpose**: Vite plugin for React support
- **Usage**: Enables JSX transformation and React Fast Refresh
- **Key Features Used**:
  - JSX/TSX compilation
  - Hot module replacement for React components

#### **Tailwind CSS** (`^3.4.18`)

- **Purpose**: Utility-first CSS framework
- **Usage**: Styling throughout the application
- **Key Features Used**:
  - Utility classes for layout, colors, spacing
  - Responsive design utilities
  - Custom animations and gradients
  - Backdrop blur effects

#### **PostCSS** (`^8.5.6`)

- **Purpose**: CSS transformation tool
- **Usage**: Processes Tailwind CSS and applies transformations
- **Key Features Used**:
  - Tailwind CSS processing
  - Autoprefixer integration

#### **Autoprefixer** (`^10.4.22`)

- **Purpose**: Automatically adds vendor prefixes to CSS
- **Usage**: Ensures cross-browser compatibility
- **Key Features Used**:
  - Automatic vendor prefixing
  - Browser compatibility

## 🧩 Components

### **App.jsx** (Main Application Component)

- **Purpose**: Root component that manages application state and routing logic
- **Key Responsibilities**:
  - Manages repository search state
  - Handles bookmark and note storage
  - Controls view switching (Explore vs Bookmarks)
  - Manages intro page display
  - Coordinates API calls and data fetching
- **State Management**:
  - `repos`: Array of fetched repositories
  - `loading`: Loading state for API calls
  - `searchQuery`: Current search input
  - `filter`: Current filter selection
  - `bookmarks`: Array of bookmarked repositories (localStorage)
  - `notes`: Object mapping repo IDs to notes (localStorage)
  - `showBookmarks`: Boolean to toggle between views
  - `hasSeenIntro`: Boolean to control intro page display

### **IntroPage.jsx** (Introduction/Welcome Page)

- **Purpose**: First-time user introduction page
- **Features**:
  - Welcome message and app title
  - Feature highlights (Smart Search, Analytics, Bookmarks)
  - "Get Started" button to enter the main app
  - Animated gradient background with floating orbs
- **Props**:
  - `onGetStarted`: Callback function when user clicks "Get Started"

### **SearchBar.jsx** (Search Input Component)

- **Purpose**: Search input field with search button
- **Features**:
  - Text input for repository search
  - Enter key support for quick search
  - Styled with glassmorphism effect
- **Props**:
  - `value`: Current search query
  - `onChange`: Handler for input changes
  - `onSearch`: Handler for search action

### **FilterSelect.jsx** (Filter Dropdown)

- **Purpose**: Dropdown menu for filtering and sorting repositories
- **Filter Options**:
  - Sort by stars (descending/ascending)
  - Sort by update date
  - Filter by language (JavaScript, Python, TypeScript, Rust, All)
- **Props**:
  - `value`: Current filter value
  - `onChange`: Handler for filter changes

### **RepositoryCard.jsx** (Repository Display Card)

- **Purpose**: Displays individual repository information
- **Features**:
  - Repository name (clickable link to GitHub)
  - Star count and language badges
  - Description
  - Bookmark button
  - Note button (with indicator if note exists)
  - Analytics chart toggle button
  - Expandable analytics charts
  - Note editing modal
- **Props**:
  - `repo`: Repository object from GitHub API
  - `isBookmarked`: Boolean indicating bookmark status
  - `note`: Current note text for the repository
  - `onToggleBookmark`: Handler for bookmark toggle
  - `onUpdateNote`: Handler for note updates

### **RepositoryChart.jsx** (Analytics Charts)

- **Purpose**: Displays repository statistics in chart format
- **Features**:
  - Top 5 contributors bar chart
  - Open vs Closed issues doughnut chart
  - Loading states
  - Error handling
- **Props**:
  - `repo`: Repository object containing full_name
- **Dependencies**:
  - Uses `useGitHubStats` hook to fetch data
  - Chart.js for rendering

### **BookmarkedRepos.jsx** (Bookmarks View)

- **Purpose**: Displays all bookmarked repositories
- **Features**:
  - Lists all saved repositories
  - Empty state message when no bookmarks exist
  - Reuses RepositoryCard component
- **Props**:
  - `bookmarks`: Array of bookmarked repositories
  - `notes`: Object mapping repo IDs to notes
  - `onToggleBookmark`: Handler for removing bookmarks
  - `onUpdateNote`: Handler for note updates

### **BookmarkButton.jsx** (Bookmark Toggle)

- **Purpose**: Reusable bookmark toggle button
- **Features**:
  - Visual indicator (⭐ when bookmarked, ☆ when not)
  - Color changes based on state
- **Props**:
  - `isBookmarked`: Boolean indicating current state
  - `onClick`: Handler for click events

### **NoteModal.jsx** (Note Editor Modal)

- **Purpose**: Modal dialog for editing repository notes
- **Features**:
  - Textarea for note input
  - Save and Cancel buttons
  - Backdrop blur effect
  - Pre-populated with existing notes
- **Props**:
  - `repo`: Repository object (for display)
  - `note`: Current note text
  - `onSave`: Handler for saving notes
  - `onClose`: Handler for closing modal

## 🎣 Hooks

### **useLocalStorage.js** (LocalStorage Hook)

- **Purpose**: Custom hook for managing localStorage with React state
- **Features**:
  - Synchronizes state with localStorage
  - Automatically saves changes to localStorage
  - Handles JSON serialization/deserialization
  - Error handling for localStorage access
- **Usage**:
  ```javascript
  const [value, setValue] = useLocalStorage("key", initialValue);
  ```
- **Used For**:
  - Storing bookmarks
  - Storing notes
  - Remembering intro page state

### **useGitHubStats.js** (GitHub Stats Hook)

- **Purpose**: Custom hook for fetching repository statistics
- **Features**:
  - Fetches contributor data
  - Fetches issue statistics
  - Manages loading state
  - Handles errors gracefully
- **Returns**:
  - `stats`: Object containing contributors, openIssues, closedIssues
  - `loading`: Boolean indicating loading state
- **Usage**:
  ```javascript
  const { stats, loading } = useGitHubStats(owner, repo);
  ```

## 🛠️ Utilities

### **api.js** (GitHub API Functions)

- **Purpose**: Centralized GitHub API interaction functions
- **Functions**:

#### `searchRepositories(query, filter)`

- **Purpose**: Searches GitHub repositories
- **Parameters**:
  - `query`: Search query string
  - `filter`: Filter/sort option (stars-desc, stars-asc, updated-desc, lang-\*)
- **Returns**: Promise resolving to GitHub API search response
- **Features**:
  - Constructs GitHub search query
  - Handles language filtering
  - Supports sorting by stars or update date
  - Minimum star filter (stars:>1)

#### `getRepoStats(owner, repo)`

- **Purpose**: Fetches detailed statistics for a repository
- **Parameters**:
  - `owner`: Repository owner username
  - `repo`: Repository name
- **Returns**: Promise resolving to stats object
- **Features**:
  - Fetches top 5 contributors
  - Fetches recent commits
  - Fetches all issues (open and closed)
  - Calculates issue distribution
  - Uses Promise.all for parallel requests

## 🎨 Styling

### **index.css**

- **Purpose**: Global styles and custom animations
- **Features**:
  - Tailwind CSS directives
  - Custom `animate-float` animation for floating orbs
  - Custom `animate-fade-in` animation for intro page
  - Custom `animate-pulse-slow` animation for buttons
  - Keyframe definitions for smooth animations

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher recommended)
- npm or yarn package manager

### Installation

1. Clone the repository:

```bash
git clone https://github.com/arshadshaik037/github-repoexplorer.git
cd github-repoexplorer
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and navigate to the URL shown in the terminal (typically `http://localhost:5173`)

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## 📖 Usage

### First Time Users

1. When you first open the app, you'll see the introduction page
2. Click "Get Started" to enter the main application
3. The intro page won't show again (stored in localStorage)

### Searching Repositories

1. Enter a search query in the search bar (e.g., "react", "machine learning")
2. Click "Search" or press Enter
3. Results will appear below, sorted by the selected filter

### Filtering Results

1. Use the filter dropdown to:
   - Sort by stars (most/least)
   - Sort by update date
   - Filter by programming language

### Viewing Analytics

1. Click the 📊 button on any repository card
2. View top contributors (bar chart)
3. View issue distribution (doughnut chart)

### Bookmarking Repositories

1. Click the ⭐ button on any repository card
2. Bookmarked repositories are saved locally
3. Access bookmarks via the "Bookmarks" tab

### Adding Notes

1. Click the 📝 button on any repository card
2. Enter your note in the modal
3. Click "Save Note"
4. Notes are stored locally and persist across sessions

## 🔧 Technology Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Charts**: Chart.js + React-ChartJS-2
- **API**: GitHub REST API
- **Storage**: Browser localStorage

## 📝 Notes

- All bookmarks and notes are stored locally in your browser
- The app uses the public GitHub API (no authentication required for basic features)
- Rate limiting may apply for GitHub API requests
- The intro page state is remembered using localStorage

## 🎯 Key Features Explained

### Local Storage Persistence

- Bookmarks and notes persist across browser sessions
- Uses the `useLocalStorage` hook for seamless state management
- Data is stored as JSON in browser localStorage

### Responsive Design

- Mobile-first approach with Tailwind CSS
- Responsive breakpoints for different screen sizes
- Touch-friendly interface elements

### Performance Optimizations

- Parallel API requests using Promise.all
- Limited results display (top 10 repositories)
- Efficient state management with React hooks
- Fast development experience with Vite

## 🔗 API Endpoints Used

- `GET /search/repositories` - Search repositories
- `GET /repos/{owner}/{repo}/contributors` - Get contributors
- `GET /repos/{owner}/{repo}/commits` - Get commits
- `GET /repos/{owner}/{repo}/issues` - Get issues

---

Built with ❤️ using React and the GitHub API
# GitHub-repos-explorer
