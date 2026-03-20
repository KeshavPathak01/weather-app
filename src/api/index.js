const baseUrl=process.env.REACT_APP_BASE_URL;

export const getUserDataForCity=async(city)=>{
   const response=await fetch(baseUrl+`${city}`+'&aqi=yes')
   return await response.json();
}


export const getUserDataForLocation=async(lat,long)=>{
   const response=await fetch(baseUrl+`${lat},${long}`+'&aqi=yes')
   return await response.json();
}
