import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import PanchaytCard from '../component/Home/PanchaytCard'


function HomePage() {
    const [panchayathData, setPanchayathData] = useState([])
  const navigate = useNavigate()

  const details = async () => {
    try {
      const res = await axios.get('https://wcfmvw9r-3000.inc1.devtunnels.ms/api/v1/admin/allCounts')
      setPanchayathData(res.data)
    } catch (err) {
      console.error("Error fetching Panchayath data", err)
    }
  }

  useEffect(() => {
    details()
  }, [])

  const handleCardClick = (panchayathName) => {
    navigate('/ward', { state: { panchayathName } })
  }

  

  return (
    <div className='py-[30px] px-[50px] lg:px-[80px] xl:px-[100px]'>
      <h1 className='text-3xl font-bold'>Dashboard</h1>
      <p>Manage your panchayat data and ward information</p>

      <div className='flex  gap-[20px] lg:gap-[40px] 2xl:gap-0 justify-between mt-[30px]'>
        {panchayathData.map((data, index) => (
          <PanchaytCard
            key={index}
            data={data}
            onClick={() => handleCardClick(data.Panchayath)}
          />
        ))}
      </div>
    </div>
  )
}

export default HomePage


