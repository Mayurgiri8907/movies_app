import React, { useEffect, useState } from 'react'
import axios from "../utils/axios";
import Card from './Card';

function Movies() {

  const [movies,setmovies] = useState([])
  const getMovies = async () => {
    try {
      const res = await axios.get(`/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc`);
      setmovies(res.data.results);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(()=>{
    getMovies();
  },[])

  return (
    <div className=" mt-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {movies.map((movie) => (
          <Card key={movie.id} movie={movie} />
        ))}
      </div>
  )
}

export default Movies
