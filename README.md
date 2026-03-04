# WorldWise

A interactive travel tracking application that allows users to mark cities and countries they've visited on a dynamic world map. Built with modern React and Vite for optimal performance.

## Project Overview

WorldWise is a full-featured web application designed to help travelers track their adventures across the globe. Users can log cities they've visited, add personal notes, view them on an interactive map, and maintain a comprehensive record of their travel history. The app combines geolocation capabilities, an interactive map interface, and persistent data storage to create a seamless travel tracking experience.

## Features

- **Interactive World Map**: Powered by Leaflet and React-Leaflet for smooth, responsive map interactions
- **City Logging**: Add cities to your travel log with country, date visited, and personal notes
- **Geolocation**: Automatically detect your current location and use it to pin new city entries
- **City List View**: Browse all visited cities in an organized, easy-to-scan list format
- **Country Statistics**: View a summary of countries visited with flag emojis
- **Authentication**: Simple login system with user profile display
- **Reverse Geocoding**: Automatically fetch country and city information based on map coordinates
- **Responsive Design**: Clean, modern UI with CSS modules for component-scoped styling
- **Protected Routes**: Secure app features behind authentication
- **Date Picker**: Choose the exact date you visited a city with an intuitive date picker
- **Search & Filter**: Navigate through your travel history efficiently
- **Lazy Loading**: Optimized performance with code splitting and lazy-loaded routes

## Tech Stack

**Frontend Framework:**

- React 19.1.1
- React Router DOM 7.9.4 (client-side routing)
- React Hooks (state management, custom hooks)

**Map & Geolocation:**

- Leaflet 1.9.4
- React-Leaflet 5.0.0
- Browser Geolocation API

**Utilities:**

- React DatePicker 8.8.0

**Build & Development:**

- Vite 7.1.7 (fast build tool)
- Vite React Plugin 5.0.4

**Backend:**

- JSON Server (mock API for development)

**Code Quality:**

- ESLint 9.36.0
- ESLint React Plugin
- ESLint React Hooks Plugin

## Folder Structure

```
worldwise/
├── src/
│   ├── components/           # Reusable React components
│   │   ├── AppNav.jsx       # Navigation for app section
│   │   ├── Button.jsx       # Reusable button component
│   │   ├── City.jsx         # Individual city details view
│   │   ├── CityItem.jsx     # City card in list
│   │   ├── CityList.jsx     # List of all cities
│   │   ├── CountryItem.jsx  # Country summary card
│   │   ├── CountryList.jsx  # List of countries visited
│   │   ├── Form.jsx         # Add/edit city form
│   │   ├── Footer.jsx       # App footer
│   │   ├── Logo.jsx         # App logo
│   │   ├── Map.jsx          # Interactive map component
│   │   ├── Message.jsx      # Info/error messages
│   │   ├── PageNav.jsx      # Navigation for public pages
│   │   ├── Sidebar.jsx      # Sidebar with city/country lists
│   │   ├── Spinner.jsx      # Loading spinner
│   │   ├── SpinnerFullPage.jsx # Full page loading spinner
│   │   ├── User.jsx         # User profile display
│   │   └── *.module.css     # Component styles
│   ├── contexts/             # React Context providers
│   │   ├── CitiesContext.jsx # Cities state management
│   │   └── FakeAuthContext.jsx # Authentication context
│   ├── hooks/                # Custom React hooks
│   │   ├── useGeolocation.js # Geolocation hook
│   │   └── useUrlSearchParams.jsx # URL search params hook
│   ├── pages/                # Page-level components
│   │   ├── AppLayout.jsx    # App main layout
│   │   ├── Homepage.jsx     # Landing page
│   │   ├── Login.jsx        # Login page
│   │   ├── PageNotFound.jsx # 404 page
│   │   ├── Pricing.jsx      # Pricing page
│   │   ├── Product.jsx      # Product info page
│   │   ├── ProtectRouter.jsx # Route protection component
│   │   └── *.module.css     # Page styles
│   ├── App.jsx              # Main app component with routing
│   ├── main.jsx             # React DOM entry point
│   └── index.css            # Global styles
├── data/
│   └── cities.json          # Mock database for cities
├── public/
│   └── cities.json          # Public copy of cities data
├── package.json             # Project dependencies
├── vite.config.js           # Vite configuration
├── eslint.config.js         # ESLint configuration
└── index.html               # HTML entry point
```

## Installation & Setup

### Prerequisites

- Node.js 16+ and npm (or yarn)

### Steps

1. **Clone the repository** (if applicable)

   ```bash
   git clone <repository-url>
   cd worldwise
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5173`

4. **Start the backend mock server** (in a separate terminal)
   ```bash
   npm run server
   ```
   The JSON Server will run on `http://localhost:9000` and serve the cities data

## Usage

### Development

- **Hot Module Replacement (HMR)**: Changes are reflected instantly in the browser
- **Code Splitting**: Routes are lazy-loaded for better performance

### Running

```bash
# Development mode with live reload
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Lint code with ESLint
npm lint
```

### Using the Application

1. **Visit the homepage** to learn about the app
2. **Click "Start Tracking Now"** to navigate to login
3. **Log in** with demo credentials (email: `jack@example.com`, password: `qwerty`)
4. **Add a city**:
   - Click on the map to select a location
   - Or use "Get Your Position" to use geolocation
   - Fill in city details, notes, and visit date
   - Submit to save
5. **View your travels**: Cities appear on the map and in the sidebar list
6. **Browse statistics**: See countries visited with flag emojis
7. **Click on cities**: View detailed information about each visited location

## Environment Variables

No environment variables are required for development. The app uses:

- **Mock API**: JSON Server running on `http://localhost:9000` (local development)
- **Geolocation API**: Browser's native geolocation (requires user permission)
- **Reverse Geocoding API**: `https://api.bigdatacloud.net/data/reverse-geocode-client` (free public API)

## Architecture & State Management

### Context API with useReducer

The app uses React Context API with `useReducer` for state management:

- **CitiesContext**: Manages cities data (CRUD operations, loading states)
- **AuthContext**: Manages user authentication state

### Custom Hooks

- `useGeolocation`: Wraps browser geolocation API with loading and error states
- `useUrlSearchParams`: Syncs URL parameters with map coordinates

## What I Learned

- **React Router v7**: Nested routes, lazy loading with Suspense, protected routes
- **Context API & useReducer**: Managing complex state without Redux
- **React Hooks Best Practices**: Custom hooks, dependency arrays, performance optimization
- **Leaflet & React-Leaflet**: Interactive maps, markers, popups, and custom controls
- **CSS Modules**: Component-scoped styling to avoid naming conflicts
- **Vite**: Modern build tool with fast HMR and optimized production builds
- **Geolocation API**: Browser location services and error handling
- **Async Operations**: Handling API calls, loading states, and error boundaries
- **Date Handling**: Working with date pickers and timestamp formatting
- **ESLint Configuration**: Setting up linting rules for code quality

## Future Improvements

- **Backend API**: Replace JSON Server with a real backend (Node.js/Express, Django, etc.)
- **User Registration**: Add sign-up functionality beyond demo login
- **Data Persistence**: Connect to a database (MongoDB, PostgreSQL, etc.)
- **Photo Upload**: Allow users to attach photos to city entries
- **Share Functionality**: Generate shareable travel maps or export trip data
- **Advanced Filters**: Filter by date range, country, or add custom tags
- **Dark Mode**: Add theme switching capability
- **Mobile App**: Develop native mobile versions using React Native
- **Offline Support**: Implement service workers for offline functionality
- **User Profile**: Expand user profiles with statistics and achievements
- **Social Features**: Add ability to follow friends and compare travels
- **Trip Planning**: Feature to plan future travels and estimate trip duration

## Author

**Mahmoud Fattah**

---

Built as a practice project for the Jonas Schmedtmann React Course. This application demonstrates proficiency in modern React patterns, client-side routing, state management, and interactive UI development.
