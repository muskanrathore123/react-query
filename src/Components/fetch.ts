import axios from "axios";

export async function fetchData(){
    console.log('fetcher is runig');
    
let resp = await axios.get('https://683d7872199a0039e9e5999a.mockapi.io/id')
return resp.data;
}