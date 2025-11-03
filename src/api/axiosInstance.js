import axios from "axios";
const axiosApi = axios.create({
    baseURL:"https://happyvillage.publicvm.com/happyvillage/api/v1",
   
    headers: {
    "Content-Type": "application/json",
  },

})
export default axiosApi;