import React, { useEffect, useState } from 'react'
import axios from "../utils/axios";
import Card from './Card';

function Popular() {

  const [popular,setpopular] = useState([])
  const getpopular = async () => {
    try {
      const res = await axios.get(`/movie/popular?language=en-US&page=1`);
      setpopular(res.data.results);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(()=>{
    getpopular();
  },[])

  return (
    <div className=" mt-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {popular.map((popular) => (
          <Card key={popular.id} popular={popular} />
        ))}
      </div>
  )
}

export default Popular
