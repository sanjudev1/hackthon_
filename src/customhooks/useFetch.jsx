import { useEffect, useState } from "react";
const useFetch=(url)=>{

    const [data,setdata]=useState("")
    const [loading,setloading]=useState(true)
    useEffect(()=>{
        fetch(url)
        .then(res => res.json())
        .then((response)=>{
            setloading(false)
            setdata(response)
        });
            },[])
    return {data,loading}


}

export default useFetch