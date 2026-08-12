# Skylin Weather

A desktop weather dashboard built with **React + Vite + TypeScript**, based on
a Figma design and adapted to a purple / sky-blue / navy visual theme. It
defaults to **Kigali, Rwanda**, uses Celsius and km/h, and lets you search any
city (try Nairobi, Lagos, Kampala, Accra, Monrovia, or London).

## Getting started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

No API key is required to try the app — see **Weather data** below.

## Project structure

```
src/
├── api/
│   └── weatherApi.ts        # The ONLY file that calls fetch(). Components never call fetch directly.
├── components/
│   ├── WeatherIcon.tsx       # Maps a condition to a lucide icon + color
│   ├── landing/               # Components used only on the landing page
│   │   ├── LandingHero.tsx
│   │   ├── LoadingIndicator.tsx
│   │   ├── CTAButtons.tsx
│   │   └── SkyIllustration.tsx
│   └── dashboard/              # Components used only on the dashboard
│       ├── Sidebar.tsx
│       ├── Navbar.tsx
│       ├── SearchBar.tsx
│       ├── CurrentWeather.tsx
│       ├── WeatherDetails.tsx  # "Today's Highlight" grid
│       ├── HourlyForecast.tsx
│       ├── DailyForecast.tsx   # "10 Day Forecast"
│       ├── OtherCities.tsx
│       ├── LoadingSkeleton.tsx
│       ├── ErrorState.tsx
│       └── Footer.tsx
├── context/
│   └── WeatherContext.tsx    # Shared state: active city, unit, loading/error
├── pages/
│   ├── Landing.tsx            # Route: /
│   └── Dashboard.tsx          # Route: /dashboard
├── types/
│   └── weather.ts             # All shared TypeScript types
├── utils/
│   ├── condition.ts           # Normalizes provider text into a WeatherCondition
│   ├── format.ts              # Date/temperature/label formatting helpers
│   └── mockWeather.ts         # Deterministic mock data + city catalogue
├── App.tsx                    # Routes + WeatherProvider
├── main.tsx
└── index.css                  # Design tokens (colors, radii, shadows, fonts)
```

## How the pieces fit together

1. **`App.tsx`** wraps the whole app in `WeatherProvider` and sets up two
   routes: `/` (landing) and `/dashboard`.
2. **`WeatherContext`** owns the shared state — the currently loaded weather
   bundle, the loading/error flags, and the selected temperature unit — and
   exposes `searchCity()` and `toggleUnit()` for components to call.
3. **`weatherApi.ts`** is the single place that knows how to fetch weather.
   Every component calls `getCurrentWeather()`, `getForecast()`,
   `searchWeatherByCity()`, or `getCitySummary()` — never `fetch()` directly.
4. Components are grouped by the page that uses them (`landing/`,
   `dashboard/`), each with its own small CSS file next to the component.

## Weather data & your API key

By default (no `.env` file), the app uses realistic **mock data** generated
in `src/utils/mockWeather.ts` — so `npm install && npm run dev` works
immediately, with no signup required. A small built-in city catalogue
(Kigali, Nairobi, Kampala, Lagos, Accra, Monrovia, London, New York) powers
search while in this mode.

To connect a real weather API:

1. Get a free API key from [WeatherAPI.com](https://www.weatherapi.com/)
   (or another provider of your choice).
2. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
3. Fill in your key:
   ```
   VITE_WEATHER_API_KEY=your_real_key
   VITE_WEATHER_API_URL=https://api.weatherapi.com/v1
   ```
4. Restart `npm run dev`. The app automatically switches from mock data to
   live data — no component code needs to change.

If you use a different provider, you only need to edit **one function**:
`mapProviderResponse()` inside `src/api/weatherApi.ts`. It converts the raw
API JSON into the app's internal `WeatherBundle` type; everything else in the
app already understands that shape.

`.env` is git-ignored, so your key is never committed.

## Landing page behavior

The landing page shows a short loading animation (a progress bar filling
over ~2.2 seconds, driven by `useEffect` + `setInterval` in
`src/pages/Landing.tsx`). While it runs, the call-to-action buttons are
disabled; once it completes, they become active and navigate to
`/dashboard`.

## Loading & error states

- While weather data is being fetched, the dashboard shows a shimmering
  skeleton (`LoadingSkeleton.tsx`) instead of the real cards.
- If a fetch fails (bad city, network issue, etc.), a friendly
  `ErrorState.tsx` is shown with a "Try Again" button — the app never
  crashes on a failed request.

## Responsive behavior

The desktop layout (matching the Figma design) is the priority, but the
dashboard grid collapses to a single column and the sidebar hides below
~900–1100px, and the landing page stacks its illustration below the text on
narrow screens.

## Scripts

```bash
npm run dev       # start the dev server
npm run build     # type-check (tsc -b) and build for production
npm run preview   # preview the production build locally
npm run lint      # run oxlint
```
