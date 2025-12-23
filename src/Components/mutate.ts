import axios from "axios";

export async function updateData(obj:Object) {
   let resp = await axios.post('https://683d7872199a0039e9e5999a.mockapi.io/id', obj)
   return resp.data;
}