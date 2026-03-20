import React from "react";
import { useWeather } from "../context/Weather";

const Input = () => {
    const { searchCity, setSearchCity, fetchData } = useWeather();

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            fetchData();
        }
    };

    return (
        <div className="input-container">
            <input
                className="input-field"
                type="text"
                placeholder="🔍 Search city..."
                value={searchCity || ""}
                onChange={(e) => setSearchCity(e.target.value)}
                onKeyDown={handleKeyDown}
            />

            <button className="search-btn" onClick={fetchData}>
                Search
            </button>
        </div>
    );
};

export default Input;