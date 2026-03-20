import Card from './components/Card';
import Input from './components/Input';
import './App.css';
import { useWeather } from './context/Weather';
import { useEffect } from 'react';

function App() {
  const weather = useWeather();

  useEffect(() => {
    weather.fetchCurrentUserLocationData();
  }, []);

  const handleRefresh = () => {
    if (weather.searchCity) {
      weather.fetchData(); // refresh searched city
    } else {
      weather.fetchCurrentUserLocationData(); // refresh current location
    }
  };

  return (
    <div className="app-container">
      <h1 className="title">🌦️ Weather App</h1>

      <Input />

      <Card />

      <button className="refresh-btn" onClick={handleRefresh}>
        🔄 Refresh
      </button>
    </div>
  );
}

export default App;
