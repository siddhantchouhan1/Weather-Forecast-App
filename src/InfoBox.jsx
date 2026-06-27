import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import './InfoBox.css';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import WbSunnyIcon from '@mui/icons-material/WbSunny';


export default function InfoBox({info}){
    const INIT_URL="https://images.unsplash.com/photo-1680352267694-a7fd4c33d4e1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZHVzdHklMjB3ZWF0aGVyfGVufDB8fDB8fHww";

    const HOT_URL="https://images.unsplash.com/photo-1652442808708-6511a4e51e8e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGhvdCUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D";
    const COLD_URL="https://images.unsplash.com/photo-1631663938364-2258022c06ec?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzh8fGNvbGQlMjB3ZWF0aGVyfGVufDB8fDB8fHww";
    const RAIN_URL="https://images.unsplash.com/photo-1672442665593-d69f0314adb1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTl8fHJhaW55JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";

    return(
        <div className="InfoBox">
            <div className="cardContainer">
             <Card className="weather-card" sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={
            info.humidity > 80 ? RAIN_URL : info.temp > 15 ? HOT_URL : COLD_URL
        }
        
      />
      <CardContent>
        

  <div className="hero">
    <div className="temp-large">{Math.round(info.temp)}°</div>
    <div className="city-name">{info.city}</div>
    <div className="weather-desc">{info.weather}</div>
  </div>

  <Typography gutterBottom variant="h5" component="div"></Typography>
        <Typography gutterBottom variant="h5" component="div">
        {info.city}{" "}
        {info.humidity > 80 ? (< ThunderstormIcon/>): info.temp > 15 ? (< WbSunnyIcon/>): (< AcUnitIcon/>)}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>

            <div className="stats-grid">
             <div className="stat-item">Temperature: {info.temp}°C</div>
             <div className="stat-item">Humidity: {info.humidity}</div>
              <div className="stat-item">Min Temp: {info.tempMin}°C</div>
               <div className="stat-item">Max Temp: {info.tempMax}°C</div>
          </div>

               <p>The Weather can be described as <i>{info.weather}</i> and feels like {info.feelsLike}°C</p>
         </Typography>
      </CardContent>

    </Card>
    </div>

        </div>
    )
}