import React, { useEffect, useState } from 'react'
import axios from "../utils/axios";
import Card from './Card';
import Dropdown from './Dropdown';

function Trending() {

  const [trending, setTrending] = useState([]) 
  const [select, setSelect] = useState('day')

  const handclick = (option) => {
    setSelect(option)
  }

  const gettrending = async () => {
    try {
      const res = await axios.get(`/trending/movie/${select}?language=en-US`);
      setTrending(res.data.results); 
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    gettrending();
  }, [select])

  return (
    <>
      <Dropdown handclick={handclick} />

      <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {trending.map((trending) => (
          <Card key={trending.id} trending={trending} />
        ))}
      </div>
    </>
  )
}

export default Trending;
