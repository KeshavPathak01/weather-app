import React from 'react';
import { useWeather } from '../context/Weather';

const Card = () => {
  const { data } = useWeather();

  if (!data) {
    return <p className="loading">Loading weather...</p>;
  }

  const { location, current } = data;

  return (
    <div className="card">
      <div className="card-top">
        <img
          src={current?.condition?.icon}
          alt="weather icon"
          className="weather-icon"
        />
        <h2 className="temp">{current?.temp_c}°C</h2>
      </div>

      <div className="card-middle">
        <h3 className="city">{location?.name}</h3>
        <p className="region">
          {location?.region}, {location?.country}
        </p>
      </div>

      <div className="card-bottom">
        <p className="condition">{current?.condition?.text}</p>
      </div>
    </div>
  );
};

export default Card;