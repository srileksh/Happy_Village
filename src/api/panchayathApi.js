import axios from "axios";
import axiosApi from "./axiosInstance";

export const getPanchayathCount = async () => {
  try {
    const response = await axiosApi.get("/admin/allCounts");
    return response;
  } catch (err) {
    console.log("Error fetching Panchayath data:", err);
    
  }
};

// export const getWardDetails = async () =>{
//     try{
//         const response = await axiosApi.get("")

//     }catch(err){

//     }
// }
