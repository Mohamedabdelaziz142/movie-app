import {useState, useEffect} from 'react'
import Card from '../../components/Card/Card';
import {Link} from 'react-router-dom'
import './Home.css'
 function Home() {
  const token = import.meta.env.VITE_TMDB_TOKEN
  const [movies, setMovies] = useState([]);
  const [TV, setTv] = useState([]);

  useEffect(()=>{
    async function fetchMovies(){ 
    try{
      const response = await fetch(
      "https://api.themoviedb.org/3/trending/movie/day?language=en-US",
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      if(!response.ok){throw Error("Failed to fetch")}
      const data = await response.json();
      setMovies(data.results)
  } catch(err){
    console.log(err.message)
  }
  }

  async function fetchTv(){ 
    try{
      const response = await fetch(
      "https://api.themoviedb.org/3/trending/tv/day?language=en-US",
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      if(!response.ok){throw Error("Failed to fetch")}
      const data = await response.json();
      setTv(data.results)
  } catch(err){
    console.log(err.message)
  }
  } 
  fetchMovies()
  fetchTv()
  },[])
  console.log(movies)
  return (
    <div className='home-page'>
        <h2 className='home-title'>Trending Movies Today</h2>
        <div className='home'>
          {movies.map((movie)=>(
            <Link to={`/movie/${movie.id}`} key={movie.id}>
            <Card 
              title={movie.title}
              poster_path={movie.poster_path}
              release_date={movie.release_date}
              vote_average={movie.vote_average}
            />
          </Link>
                ))}
        </div>

        <h2 className='home-title'>Trending TV Shows Today</h2>
        <div className='home'>
          {TV.map((tv)=>(
            <Link to={`/tv/${tv.id}`} key={tv.id}>
            <Card 
              title={tv.name}
              poster_path={tv.poster_path}
              release_date={tv.first_air_date}
              vote_average={tv.vote_average}
              type="tv"
            />
          </Link>
                ))}
        </div>
    </div>
  )
}

export default Home
