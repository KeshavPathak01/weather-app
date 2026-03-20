import {createContext, useContext, useState} from "react";
import {getUserDataForCity,getUserDataForLocation} from "../api/index"

const WeatherContext=createContext(null);

export const useWeather=()=>{
    return useContext(WeatherContext);
}

export const WeatherProvider=(props)=>{
    const [data,setData]=useState(null);
    const [searchCity,setSearchCity]=useState(null);

    const fetchData=async()=>{
        console.log(searchCity);
          const response=await getUserDataForCity(searchCity);
          setData(response)
    }

    const fetchCurrentUserLocationData=()=>{
        navigator.geolocation.getCurrentPosition((position)=>
        getUserDataForLocation(position.coords.latitude,position.coords.longitude).then((data)=>setData(data)))
    }

    return <WeatherContext.Provider value={{searchCity,data,fetchData,setSearchCity,fetchCurrentUserLocationData}}>{props.children}</WeatherContext.Provider>
}