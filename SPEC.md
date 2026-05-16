# Global Weather Dashboard - Specification Document

## 1. Project Overview

**Project Name:** Global Weather Dashboard
**Type:** Single Page Application (React)
**Core Functionality:** A visually stunning weather dashboard that fetches real-time weather data for any city worldwide, displays comprehensive country information, and provides a 5-day forecast with beautiful animations.
**Target Users:** Travelers, weather enthusiasts, and anyone seeking quick weather insights for global cities.

---

## 2. UI/UX Specification

### Layout Structure

```
┌─────────────────────────────────────────────────────────────┐
│  HEADER (Fixed)                                            │
│  Logo + App Name | Search Bar | Theme Toggle               │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  MAIN CONTENT (Grid Layout)                                │
│  ┌─────────────────────┬───────────────────────────────────┐│
│  │                     │                                   ││
│  │   CURRENT WEATHER   │       5-DAY FORECAST CARDS       ││
│  │   (Hero Section)    │                                   ││
│  │                     │                                   ││
│  └─────────────────────┴───────────────────────────────────┘│
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐│
│  │            COUNTRY INFO SIDEBAR                        ││
│  │  (Flag, Capital, Population, Currency, Language)       ││
│  └─────────────────────────────────────────────────────────┘│
│                                                             │
├─────────────────────────────────────────────────────────────┤
│  SEARCH HISTORY (Horizontal Scroll - Bottom)               │
└─────────────────────────────────────────────────────────────┘
```

### Responsive Breakpoints
- **Mobile:** < 768px (Single column, stacked layout)
- **Tablet:** 768px - 1024px (Two columns)
- **Desktop:** > 1024px (Full grid layout)

### Visual Design

#### Color Palette
- **Primary Background:** `#0a0f1c` (Deep midnight blue)
- **Secondary Background:** `#141b2d` (Dark navy)
- **Card Background:** `#1a2235` (Muted navy)
- **Accent Primary:** `#00d4ff` (Electric cyan)
- **Accent Secondary:** `#ff6b35` (Warm coral)
- **Accent Tertiary:** `#a855f7` (Vibrant purple)
- **Text Primary:** `#ffffff`
- **Text Secondary:** `#94a3b8` (Slate gray)
- **Success:** `#10b981` (Emerald)
- **Error:** `#ef4444` (Red)
- **Gradient 1:** `linear-gradient(135deg, #0a0f1c 0%, #1a2235 100%)`
- **Gradient 2:** `linear-gradient(135deg, #00d4ff 0%, #a855f7 100%)`

#### Typography
- **Font Family:**
  - Headings: `'Clash Display', sans-serif` (from CDN)
  - Body: `'Satoshi', sans-serif` (from CDN)
  - Fallback: `'Inter', -apple-system, sans-serif`
- **Font Sizes:**
  - H1 (App Title): 28px / 700 weight
  - H2 (City Name): 48px / 700 weight
  - H3 (Section Headers): 24px / 600 weight
  - Body: 16px / 400 weight
  - Small: 14px / 400 weight
  - Caption: 12px / 400 weight

#### Spacing System
- Base unit: 8px
- XS: 4px
- SM: 8px
- MD: 16px
- LG: 24px
- XL: 32px
- XXL: 48px

#### Visual Effects
- **Card Shadows:** `0 8px 32px rgba(0, 212, 255, 0.1)`
- **Hover Glow:** `0 0 40px rgba(0, 212, 255, 0.3)`
- **Glass Effect:** `backdrop-filter: blur(20px); background: rgba(26, 34, 53, 0.8)`
- **Border Radius:**
  - Small: 8px
  - Medium: 16px
  - Large: 24px
  - Full: 50%

### Components

#### 1. Header Component
- Fixed position, glass morphism effect
- Logo with animated weather icon
- Search bar with magnifying glass icon
- Clear button on input

#### 2. Search Bar
- Rounded pill shape
- Icon on left side
- Placeholder: "Search for a city..."
- Focus state: cyan glow border
- Loading state: pulsing animation

#### 3. Current Weather Card
- Large weather icon with condition-specific animation
- City name with country code
- Temperature (large, bold)
- Weather description
- Stats row: Humidity, Wind Speed, Feels Like
- Sunrise/Sunset times

#### 4. Forecast Cards
- 5 horizontal cards on desktop, vertical on mobile
- Each card shows: Day name, Icon, High/Low temp
- Hover effect: lift and glow
- Smooth slide-in animation on load

#### 5. Country Info Sidebar
- Country flag (large, rounded)
- Country name
- Capital city
- Population (formatted with commas)
- Currency with symbol
- Languages (comma separated)
- Animated entrance

#### 6. Search History
- Horizontal scrolling container
- Pill-shaped items with city name
- Click to re-search
- Clear all button
- Delete individual items

#### 7. Weather Animations
Each weather condition has unique animations:
- **Clear/Sunny:** Rotating sun rays, floating particles
- **Cloudy:** Drifting cloud layers
- **Rain:** Falling raindrops with splash
- **Thunderstorm:** Lightning flashes, clouds pulsing
- **Snow:** Falling snowflakes with drift
- **Mist/Fog:** Swirling fog layers

### Animations

#### Page Load Sequence
1. Header slides down (0.3s)
2. Search bar fades in (0.4s, delay 0.2s)
3. Current weather card scales up (0.5s, delay 0.4s)
4. Forecast cards slide in one by one (0.3s each, delay 0.6s+)
5. Country info fades in (0.4s, delay 1.2s)
6. History bar slides up (0.3s, delay 1.4s)

#### Micro-interactions
- Button hover: scale(1.05) + glow
- Card hover: translateY(-4px) + shadow increase
- Input focus: border color transition + glow
- Icon hover: gentle bounce

#### Transition Defaults
- Duration: 0.3s
- Easing: cubic-bezier(0.4, 0, 0.2, 1)

---

## 3. Functionality Specification

### Core Features

#### 1. City Search
- Input city name in search bar
- Press Enter or click search icon
- Debounce: 300ms
- Autocomplete suggestions (optional enhancement)
- Case insensitive search

#### 2. Current Weather Display
- Temperature in Celsius (toggle to Fahrenheit)
- Weather condition description
- Weather icon mapping to conditions
- Humidity percentage
- Wind speed (m/s)
- Feels like temperature
- Pressure (hPa)
- Visibility (m)
- Cloudiness (%)

#### 3. 5-Day Forecast
- API returns 5-day/3-hour forecast
- Group by day, show daily high/low
- Show weather icon for each day
- Display date and day name

#### 4. Country Information
- Fetch country by name from REST Countries API
- Extract: flag, capital, population, currencies, languages
- Handle country name variations
- Fallback if country not found

#### 5. Search History
- Store last 10 searched cities
- Persist to localStorage
- Display as clickable chips
- Delete individual or clear all
- Most recent first

#### 6. Error Handling
- Invalid city: "City not found. Please try again."
- Network error: "Unable to connect. Check your internet."
- API error: "Service unavailable. Please try later."
- Loading state with skeleton/spinner

### User Interactions
- Click search → fetch weather + country
- Click history item → fetch weather for that city
- Click clear history → remove all history
- Press Escape → clear input
- Responsive: tap/click interactions only

### Data Handling
- API responses cached in memory (session)
- Graceful fallbacks for missing data
- Format large numbers (population)
- Format currency symbols

### Edge Cases
- City with spaces: "New York" → encode properly
- Country not found in REST API → show message
- No internet → show offline message
- Empty search → show prompt
- Duplicate search → move to top of history

---

## 4. Technical Architecture

### File Structure
```
src/
├── components/
│   ├── Header/
│   │   ├── Header.jsx
│   │   └── Header.css
│   ├── SearchBar/
│   │   ├── SearchBar.jsx
│   │   └── SearchBar.css
│   ├── CurrentWeather/
│   │   ├── CurrentWeather.jsx
│   │   └── CurrentWeather.css
│   ├── Forecast/
│   │   ├── Forecast.jsx
│   │   └── Forecast.css
│   ├── CountryInfo/
│   │   ├── CountryInfo.jsx
│   │   └── CountryInfo.css
│   ├── SearchHistory/
│   │   ├── SearchHistory.jsx
│   │   └── SearchHistory.css
│   ├── WeatherAnimation/
│   │   ├── WeatherAnimation.jsx
│   │   └── WeatherAnimation.css
│   ├── ErrorMessage/
│   │   ├── ErrorMessage.jsx
│   │   └── ErrorMessage.css
│   └── Loading/
│       ├── Loading.jsx
│       └── Loading.css
├── hooks/
│   ├── useWeather.js
│   ├── useCountry.js
│   ├── useSearchHistory.js
│   └── useDebounce.js
├── services/
│   ├── weatherApi.js
│   └── countryApi.js
├── utils/
│   ├── constants.js
│   ├── helpers.js
│   └── weatherMappings.js
├── context/
│   └── WeatherContext.jsx
├── App.jsx
├── App.css
├── index.css
└── index.jsx
```

### State Management
- React Context for global state
- useState for local component state
- useEffect for side effects
- Custom hooks for logic复用

---

## 5. API Integration

### OpenWeatherMap API
```
Base URL: https://api.openweathermap.org/data/2.5
Current Weather:
  /weather?q={city}&appid={API_KEY}&units=metric

5-Day Forecast:
  /forecast?q={city}&appid={API_KEY}&units=metric
```

### REST Countries API
```
Base URL: https://restcountries.com/v3.1
By Name:
  /name/{country}?fields=name,flag,capital,population,currencies,languages
```

---

## 6. Acceptance Criteria

### Visual Checkpoints
- [ ] Dark theme with cyan/coral accents loads correctly
- [ ] Fonts load (Clash Display + Satoshi)
- [ ] All animations play smoothly (60fps)
- [ ] Weather icons animate based on condition
- [ ] Cards have glass morphism effect
- [ ] Responsive layout works at all breakpoints

### Functional Checkpoints
- [ ] Search returns weather for valid cities
- [ ] 5-day forecast displays correctly
- [ ] Country info shows flag and details
- [ ] History persists after page reload
- [ ] Error messages display for invalid searches
- [ ] Loading states appear during API calls

### Performance Checkpoints
- [ ] Initial load < 3 seconds
- [ ] API calls < 2 seconds
- [ ] Smooth animations without jank
- [ ] No memory leaks from intervals/subscriptions