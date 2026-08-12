import Sidebar from "../components/dashboard/Sidebar";
import Navbar from "../components/dashboard/Navbar";
import CurrentWeather from "../components/dashboard/CurrentWeather";
import WeatherDetails from "../components/dashboard/WeatherDetails";
import HourlyForecast from "../components/dashboard/HourlyForecast";
import DailyForecast from "../components/dashboard/DailyForecast";
import OtherCities from "../components/dashboard/OtherCities";
import Footer from "../components/dashboard/Footer";
import LoadingSkeleton from "../components/dashboard/LoadingSkeleton";
import ErrorState from "../components/dashboard/ErrorState";
import { useWeather } from "../context/WeatherContext";
import "./Dashboard.css";

export default function Dashboard() {
  const { bundle, isLoading, error, unit, searchCity, resetToDefaultLocation } = useWeather();

  return (
    <div className="dashboard-shell">
      <Sidebar />

      <main className="dashboard-main">
        <Navbar />

        {isLoading && <LoadingSkeleton />}

        {!isLoading && error && (
          <ErrorState message={error} onRetry={resetToDefaultLocation} />
        )}

        {!isLoading && !error && bundle && (
          <>
            <div className="dashboard-grid">
              <div className="dashboard-col dashboard-col--left">
                <CurrentWeather data={bundle.current} unit={unit} />
                <OtherCities unit={unit} onSelectCity={searchCity} />
              </div>

              <div className="dashboard-col dashboard-col--right">
                <WeatherDetails data={bundle.current} />
                <HourlyForecast hours={bundle.hourly} unit={unit} />
                <DailyForecast days={bundle.daily} unit={unit} />
              </div>
            </div>

            <Footer />
          </>
        )}
      </main>
    </div>
  );
}
