import SearchIcon from '@mui/icons-material/Search';
import InputAdornment from '@mui/material/InputAdornment';

import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css';
import { useState } from 'react';

export default function SearchBox({updateInfo}){
    let [city,setCity]=useState("");
    let [error,setError]=useState(false);
    const API_URL="https://api.openweathermap.org/data/2.5/weather";
    const API_KEY="228fa16c20adbe754022f549affeb63f";

    let getWeatherInfo=async()=>{
        try{
            let response=await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
       let jsonResponse= await response.json();
           let result={
            city: city,
             temp: jsonResponse.main.temp,
             tempMin: jsonResponse.main.temp_min,
             tempMax: jsonResponse.main.temp_max,
             humidity: jsonResponse.main.humidity,
             feelsLike: jsonResponse.main.feels_like,
             weather: jsonResponse.weather[0].description,
       };
       console.log(result);
       return result;
    }catch(err){
        throw err;
    }
    
    }
  

    let handleChange=(event)=>{
        setCity(event.target.value);
    }

    let handleSubmit=async (event)=>{
        try{
            if (event) event.preventDefault();
        console.log(city);
        setCity("");
        let newInfo= await getWeatherInfo();
        updateInfo(newInfo);
        setError(false);
        } catch(err){
            setError(true);
        }
    }

    return(
        <div  className="SearchBox">
            <form onSubmit={handleSubmit}>
                 <TextField
  id="city"
  label="City Name"
  variant="outlined"
  required
  value={city}
  onChange={handleChange}
  InputProps={{
    endAdornment: (
      <InputAdornment position="end">
        <SearchIcon
          onClick={handleSubmit}
          sx={{ cursor: "pointer" }}
        />
      </InputAdornment>
    ),
  }}
/>
                 <br /><br />
                 
                 {error && <p style={{color: "red"}}>No such place exists!  </p>}
            </form>
        </div>
    )
}