import React, { useEffect, useState } from 'react'
import axios from "../utils/axios";
import Card from './Card';

function Tvserial() {

  const [Tvserials,setTvserial] = useState([])
  const getTvserial = async () => {
    try {
      const res = await axios.get(`discover/tv?include_adult=false&include_null_first_air_dates=false&language=en-US&page=1&sort_by=popularity.desc`);
      setTvserial(res.data.results);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(()=>{
    getTvserial();
  },[])

  return (
    <div className=" mt-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {Tvserials.map((tvserial) => (
          <Card key={tvserial.id} tvserial={tvserial} />
        ))}
      </div>
  )
}

export default Tvserial
