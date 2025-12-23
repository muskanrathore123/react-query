import axios from "axios";

export async function deleteData(id:number) {
    let resp= await axios.delete(`https://683d7872199a0039e9e5999a.mockapi.io/id/${id}`)
    return resp.data
}