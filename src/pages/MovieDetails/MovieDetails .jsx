import { useState, useEffect } from "react"
import { useParams } from 'react-router-dom'

function MovieDetails() {
  const token = import.meta.env.VITE_TMDB_TOKEN
  const {id} = useParams();
  const [details, setDetails] = useState(null);
  const [credits, setCredits] = useState(null);
  const [similar,setSimilar] = useState([]);
  const [vids, setVids] = useState([]);

  useEffect(()=>{
    async function fetchDetials(){
      try{
        const response = await fetch(`https://api.themoviedb.org/3/movie/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      if(!response.ok){throw Error('Fetching the main details failed')}
       const data = await response.json();
       setDetails(data)
      }
      catch(err){
        console.log(err.message)
      }
    }
    async function fetchCredits(){
      try{
        const response = await fetch(`https://api.themoviedb.org/3/movie/${id}/credits`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      if(!response.ok){throw Error('Fetching the main details failed')}
       const data = await response.json();
       setCredits(data)
      }
      catch(err){
        console.log(err.message)
      }
    }
    async function fetchSimilar(){
      try{
        const response = await fetch(`https://api.themoviedb.org/3/movie/${id}/similar`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      if(!response.ok){throw Error('Fetching the main details failed')}
       const data = await response.json();
       setSimilar(data.results)
      }
      catch(err){
        console.log(err.message)
      }
    }
    async function fetchVids(){
      try{
        const response = await fetch(`https://api.themoviedb.org/3/movie/${id}/videos`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      if(!response.ok){throw Error('Fetching the main details failed')}
       const data = await response.json();
       setVids(data.results)
      }
      catch(err){
        console.log(err.message)
      }
    }

    fetchDetials()
    fetchCredits()
    fetchSimilar()
    fetchVids()
  },[id])

console.log("details:", details)
console.log("credits:", credits)
console.log("similar:", similar)
console.log("vids:", vids)

  return (
    <div>MovieDetails </div>
  )
}

export default MovieDetails 