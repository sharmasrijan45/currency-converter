import { useState , useEffect } from "react";

function UseCurrencyInfo ( currency){
  


    const [data , setData] = useState({})
useEffect ( ( )=> {  

   let url = `https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies/${currency}.json`
    let Api = fetch(url)
    Api.then((res) => res.json())
    .then((res)=> setData(res[currency]))
} , [currency])
 return data
}

export default  UseCurrencyInfo