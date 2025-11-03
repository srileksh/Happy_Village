// import React, { useEffect, useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import axios from 'axios'
// import PanchaytCard from '../component/Home/PanchaytCard'
// import usePachayathStore from '../store/panchyathStore'


// function HomePage() {

//   const navigate = useNavigate()

//  const {fetchPanchayathData} = usePachayathStore()

  

//   useEffect(() => {
//     fetchPanchayathData();
//   }, [fetchPanchayathData]);


//   const handleCardClick = (panchayathName) => {
//     navigate('/ward', { state: { panchayathName } })
//   }

  

//   return (
//     <div className='py-[30px] px-[50px] lg:px-[80px] xl:px-[100px]'>
//       <h1 className='text-3xl font-bold'>Dashboard</h1>
//       <p>Manage your panchayat data and ward information</p>

//       <div className='grid grid-cols-2  gap-[20px] lg:gap-[40px] 2xl:gap-10 justify-between mt-[30px]'>
//         {panchayathData.map((data, index) => (
//           <PanchaytCard
//             key={index}
//             data={data}
//             onClick={() => handleCardClick(data.Panchayath)}
//           />
//         ))}
//       </div>
//     </div>
//   )
// }

// export default HomePage


import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import PanchaytCard from '../component/Home/PanchaytCard';
import usePachayathStore from '../store/panchyathStore';

function HomePage() {
  const navigate = useNavigate();

  const { fetchPanchayathData, panchayathData, loading, error } = usePachayathStore();

  useEffect(() => {
    fetchPanchayathData();
  }, [fetchPanchayathData]);

  const handleCardClick = (panchayathName) => {
    navigate('/ward', { state: { panchayathName } });
  };

  if (loading) return <p>Loading Panchayath data...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className='py-[30px] px-[50px] lg:px-[80px] xl:px-[100px]'>
      <h1 className='text-3xl font-bold'>Dashboard</h1>
      <p>Manage your panchayat data and ward information</p>

      <div className='grid grid-cols-2 gap-[20px] lg:gap-[40px] 2xl:gap-10 justify-between mt-[30px]'>
        {panchayathData.map((data, index) => (
          <PanchaytCard
            key={index}
            data={data}
            onClick={() => handleCardClick(data.Panchayath)}
          />
        ))}
      </div>
    </div>
  );
}

export default HomePage;
