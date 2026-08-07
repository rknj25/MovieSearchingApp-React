import React, { useState } from 'react'
import axios from 'axios';
import './App.css'

const App = () => {
  const [input,setInput]=useState("");
  const [movie,setMovie]=useState([]);
  const ms=async()=>{
    try{
       const response=await axios.get(`https://www.omdbapi.com/?s=${input}&apikey=9d60b11b`)
      
      setMovie(response.data.Search);
    }
    catch{
      console.log("Api not Working..");
      
    }
  }
  return (
    <div>
      <input type='text' value={input} onChange={(e)=>setInput(e.target.value)}/>
      <button onClick={ms}>Search Movie</button>
      <div className='container'>
          {movie.map((item)=>(
        <div key={item.omdbID} className='child'>
          <p>{item.Title}</p>
          <img src={item.Poster} alt="Movie Poster"/>
        </div>
      ))}
      </div>
      
    </div>
  )
}

export default App
