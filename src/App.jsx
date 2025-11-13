import React, { useState } from 'react'
import axios from 'axios'

function App() {
  const[data, setData] = useState({});
  const[location, setLocation] = useState('')
  
  const api_url =`https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=6186bc7c9adb556909862828a73d1253&units=metric`;

  const searchLocation = (event) => {
    if(event.key === 'Enter') {
    axios.get(api_url).then((response) => {
        setData(response.data)
        console.log(response.data)
    })
    setLocation('')
    }

  }


  return (
    <>
     <div className="app">
     <div className="search">
      <input type="text" 
        value={location}
        onKeyUp ={searchLocation}
        onChange={event => setLocation(event.target.value)}
        placeholder='Enter Location'
      />
     </div>
      <div className="container">
        <div className="top">
          <div className="locations">
            <p>{data.name}</p>
          </div>
          <div className="temp">
          {data.main ? <h1>{data.main.temp.toFixed()}°F</h1> : null}
            
          </div>
           <div className="description">
            {data.weather ? <p>{data.weather[0].main}</p> : null}
          </div>
        </div>
        {data.name != undefined && 
          <div className="bottom">
          <div className="feels">
            {data.main ? <p className='bold'>{data.main.feels_like.toFixed()}°F</p> : null}
            <p>Feels Like</p>

          </div>
            <div className="humidity">
             {data.main ? <p className='bold'>{data.main.humidity}</p> : null}
            <p>Humidity</p>
          </div>
           <div className="wind">
            {data.wind ? <p className='bold'>{data.wind.speed.toFixed()}</p> : null}
            <p>Wind speed</p>
          </div>
        </div>
        }
      
      </div>
     </div>
    </>
  )
}

export default App
