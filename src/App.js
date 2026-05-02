import React, { useEffect, useState } from 'react'
import "./App.css"

const api = {
    key: "57386f624ef592640821fd46659b89a9",
    base: "https://api.openweathermap.org/data/2.5/"
}

function App() {
    const [searchInput,setSearchInput] = useState("");
    const [searchCity,setSearchCity] = useState("");
    const [weatherInfo,setWeatherinfo] = useState('')
    const [loading,setLoading] = useState(false)
    const [errorMes,setErrorMes] = useState('')

    useEffect(()=>{
        const data = async ()=>{
            if (!searchCity) return;
            setLoading(true)
            try {
                const url = `${api.base}weather?q=${searchCity}&units=metric&APPID=${api.key}`
                const res = await fetch(url)
                const wddata = await res.json();
                console.log(wddata)
                if(res.ok){ 
                    setWeatherinfo(`${wddata.name},${wddata.sys.country},${wddata.weather[0].description}`)
                    setErrorMes("")
                } 
                    else {setErrorMes(wddata.message)}
            } catch (error) {
                setErrorMes(error.message)
            }
            setLoading(false)
        }
        data()
    },[searchCity])

    const handleSubmit =(e)=>{
        e.preventDefault();
        setSearchCity(searchInput)
    }
  return (
    <div className='box'>
    <form className='form' onSubmit={handleSubmit}>
    <input 
    type='text' 
    placeholder='Input City'
    value={searchInput} 
    onChange={(e)=>setSearchInput(e.target.value)}
    ></input>
    <button>search</button>
    </form>
    <div className='text'>{loading ? (<div>loading...</div>) :(<>{errorMes ? (<p style={{color: "red"}}>{errorMes}</p>) : (<p>{weatherInfo}</p>)}</>)}</div>
    </div>
  )
}

export default App
