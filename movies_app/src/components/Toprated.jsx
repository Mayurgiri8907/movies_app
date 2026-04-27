import React, { useEffect, useState } from 'react'
import axios from "../utils/axios";
import Card from './Card';

function Toprated() {

  const [toprated,settoprated] = useState([])

  const gettoprated  = async () => {
    try {
      const res = await axios.get(`/movie/top_rated?language=en-US&page=1`);
      settoprated(res.data.results);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(()=>{
    gettoprated();
  },[])

  return (
    <div className=" mt-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {toprated.map((toprated) => (
          <Card key={toprated.id} toprated={toprated} />
        ))}
      </div>
  )
}

export default Toprated