import React, { useEffect, useState } from "react";
import { FaArrowLeft } from "react-icons/fa6";
import { CiSearch } from "react-icons/ci";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

function HouseDetails() {
  const navigate = useNavigate();
  const location = useLocation();

  const { panchayathName, wardNo } = location.state || {}; //panchayathName and wardNo are pulled from location.state. The || {} avoids errors if state is undefined.

  const [query, setQuery] = useState("");

  const [data, setData] = useState([]);

  const [refreshData, setRefreshData] = useState(false)

  const houseTable = async () => {
    try {
      const res = await axios.get(
        `https://wcfmvw9r-3000.inc1.devtunnels.ms/api/v1/admin/familyDetails?Panchayath=${panchayathName}&WardNo=${wardNo}&page=1&limit=`
      );
      setData(res.data.houses);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    houseTable();
  }, [refreshData]);

  useEffect(() => {
    const searchHouse = async () => {
      try {
        if (query.length < 4) return;

        const res = await axios.get(
          `https://wcfmvw9r-3000.inc1.devtunnels.ms/api/v1/admin/searchHouse?keyvalue=${query}&Panchayath=${panchayathName}&WardNo=${wardNo}`
        );
        console.log(res);

        setData(res.data.results);
      } catch (error) {
        console.log(error);
      }
    };

    searchHouse();
  }, [query]);

  function handleClick(houseId) {
    navigate(`/basic/${houseId}`, {
      state: { panchayathName, wardNo, houseId },
    }); //Navigates to /basic/<houseId> and passes the same panchayathName, wardNo, and houseId in location.state for the next page to use.
  }

  function handleOnChange(e) {
    const value = e.target.value 
    
    setQuery(value);

    if(!value)
        setRefreshData(prevValue => !prevValue)
  }

  return (
    <div className="py-[25px] px-[50px] lg:px-[80px] xl:px-[100px]">
      <div className="flex  items-center gap-[10px] text-[#7181ee]">
        <p>
          <FaArrowLeft />
        </p>
        <p onClick={() => navigate(-1)}>Back to Dasboard</p>
      </div>
      <h1 className="text-[25px] lg:text-3xl font-bold mt-[15px]">
        {panchayathName}-Ward{wardNo}
      </h1>
      <p className="mt-[10px]">Manage ward information and house data</p>
      <div className="border-0 shadow-2xl mt-[20px] rounded-2xl">
        <div className="flex justify-between border-b-1  border-gray-300 py-[25px] px-[20px]">
          <div>
            <h1 className="text-[20px] font-bold ">House Directory</h1>
          </div>
          <div className="flex justify-center items-center border-1 border-[#a3b0c5] text-[#a3b0c5] placeholder-shown:text-[#a3b0c5] px-[10px] py-[8px] gap-[5px] rounded-[10px]">
            <p className="text-[#a3b0c5] ">
              <CiSearch />
            </p>
            <input
              className="flex-1 outline-none"
              type="text"
              onChange={handleOnChange}
              placeholder="Search houses.."
            />
          </div>
        </div>
        <table className="w-full  border-collaps">
          <thead className="bg-gray-100">
            <tr className="text-[#707d8f] bg-[#f9fafb] ">
              <th className=" px-4 py-2 text-left text-[15px]">Sl No</th>
              <th className=" px-4 py-2 text-left text-[15px]">
                HOUSE DETAILS
              </th>
              <th className=" px-4 py-2 text-left text-[15px]">HOUSE HOLDER</th>
              <th className=" px-4 py-2 text-left text-[15px]">
                MEMBERS COUNT
              </th>
              <th className=" px-4 py-2 text-left text-[15px]">
                RATIONCARD TYPE
              </th>
              <th className=" px-4 py-2 text-left text-[15px]">ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {data && data.length > 0 ? (
              data.map((item, index) => (
                <tr
                  key={index}
                  className="hover:bg-gray-50 border-b-1 border-gray-300"
                >
                  <td className="px-4 py-3">{index + 1}</td>
                  <td className="px-4 py-3">
                    <p className="font-semibold">{item.HouseNo}</p>
                    <p className="text-[#707d8f]">{item.HouseName}</p>
                  </td>
                  <td className="px-4 py-3 font-semibold">
                    {item.HouseholdHead}
                  </td>
                  <td className="px-4 py-3">{item.FamilymembersNO}</td>
                  <td className="px-4 py-3">{item.RationCardType}</td>
                  <button onClick={() => handleClick(item.id)} role="button">
                    <td className="px-4 py-3  text-[#534ae6]  ">
                      View Details
                    </td>
                  </button>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center py-4 text-gray-500">
                  No data found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default HouseDetails;
