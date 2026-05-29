import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import { FaSearch } from "react-icons/fa";
import { GiWindsock } from "react-icons/gi";
import { WiHumidity } from "react-icons/wi";
import './App.css'
import cold from './assets/ice.png'
import sunny from './assets/sun.png'
import rain from './assets/rin.png'


const Weather = ({icon,temp,city,cont,lat,long,hum,wind})=>{

  return(
    <>
    <div className="image">
      <img src={icon} alt="weather" />
    </div>
   
      <div className="temp">{temp}°c</div>
      <div className="city">{city}</div>
      <div className="cont">{cont}</div>
      <div className="land">
        <div >
          <span className="lat">
            latitude
          </span>
          <span>
            {lat}
          </span>
        </div>
        <div >
          <span className="long">
            longitude
          </span>
          <span>
            {long}
          </span>
         </div>
      </div>
          <div className="footer">
            <div className="humidity">
              <WiHumidity className='icon'/>
              <div className="element">
              <span style={{display:"block"}}>{hum}%</span>
              

              </div>
              <div>Humidity</div>
            </div>
            <div className="wind">
              <GiWindsock className='icon'/>
              <div className="element">

              <span style={{display:"block"}}>{wind}%</span>
              
              </div>
              <div>Wind speed</div>
            </div>
          </div>

          <div className="copy">
            <p>desinged by <span>Suthan</span></p>
          </div>
       
      
    </>
  )
}


function App() {
  let [text,settext] = useState("chennai")
  let [temp,settemp] = useState(0)
  let [city,setcity] = useState("")
  let [cont,setcont] = useState("")
  let [latitude,setlatitude] = useState(0.01)
  let [longitude,setlongitude] = useState(0.01)
  let [hum,sethum] = useState(0)
  let [wind,setwind] = useState(0)
  let [citynotfound,setnotfound] = useState(false)
  let [loading,setloading] = useState(true)
  let [icon,seticon] = useState(sunny)

  var images = [{
    "01d":sunny,
    "10d":rain,
    "o4d":cold
  }]

  
 async function search()
  {
    try{
      let  result = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=5cb819e35db371b8261eb584ab7e5cd9`);
      var data = await result.json()
       let iconCode = data.weather[0].icon;
      if(!citynotfound){
          settemp(data.main.temp)
          setcity(data.name)
          setwind(data.wind.speed)
          setlatitude(data.coord.lat)
          setlongitude(data.coord.lon)
          sethum(data.main.humidity)
          seticon(images[0][iconCode] || sunny);
          

      }
      
       
    }
    catch(err){
        console.log("Error accourd:",err);
        setnotfound(true)
        
    }
    finally{
      setloading(false)
    }
    
  }

  function handlecity(e){
      settext(e.target.value)
      
      
  }
  
  function keysearch(e){
    if(e.key ==="eneter"
    ){
      search()
    }
  }

  useEffect(()=>{
    search()
  },[])


  return (
    <>
    <div className="continer">
      <div className="input-field">
        <input type="text" className='field' value={text} placeholder='   Enter the city...' onKeyDown={keysearch} onChange={handlecity}/>
        <div className="search">
          <FaSearch onClick={search}/>
        </div>
      </div>
    {loading &&  <center style={{fontSize:"18px",padding:"3px",color:"yellow"}}><h4>Loading...</h4></center> }
    {citynotfound &&  <center style={{fontSize:"10px",marginTop:"10px",color:"yellow"}}><h1>please enter the proper location</h1></center> }
    {!loading && !citynotfound && <Weather icon = {icon} temp = {temp} city = {city} cont = {cont} lat = {latitude} long = {longitude} hum = {hum} wind= {wind}/>}

    </div>
    </>
  )
}

export default App
