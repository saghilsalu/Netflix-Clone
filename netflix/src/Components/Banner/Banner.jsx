import React, { useEffect, useState } from 'react'
import "./Banner.css"
import axios from '../axios.jsx'
import { API_KEY,imageUrl } from '../../constants/constants';

function Banner() {

  const [movies, setMovies] = useState([])
  const [currentIndex, setcurrentIndex] = useState(0)

  useEffect(() => {
    axios.get(`trending/all/week?api_key=${API_KEY}&language=en-US`).then((Response)=>{
      console.log(Response.data.results)
      setMovies(Response.data.results)
    })

    }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setcurrentIndex(index => (index+1)%movies.length);
      
    }, 5000);
  
    return () => clearInterval(interval)
  }, [movies])

  const movie=movies[currentIndex]
  
    
  
  
  return (
    <div className='banner'
    style={{backgroundImage:`url(${movie ? imageUrl+movie.backdrop_path : ""})`}}>

        <div className='content'>
            <h1 className='title'>{movie ? movie.title : ""}</h1>
            <div className='banner_buttons'>
                <button className='button'>Play</button>
                <button className='button'>My list</button>
            </div>
            <h1 className='description'>{movie ? movie.overview : ""}</h1>
        </div>
    <div className="fade_bottom"></div>


    </div>
  )
}

export default Banner