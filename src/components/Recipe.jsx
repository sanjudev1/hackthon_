import { useState } from "react"
import { useEffect } from "react"
import { useParams } from "react-router"
import { CustomSpinner } from "./customSpinner"
import { FaStar,FaStarHalfAlt } from "react-icons/fa";
import CustomNavbar from "./CustomNavbar";
import CustomCarousel from "./CustomCarosules";
import useFetch from "../customhooks/useFetch";
function Recipe(){
   let {id} =useParams()
   const{data,loading}=useFetch(`https://dummyjson.com/recipes/${id}`)

    return(<>
    <CustomNavbar/>
    <CustomCarousel/>
    {data?<>
    
    <img src={data.image} style={{width:"300px"}}/>
    <h1>{data.name}</h1>
    <p>Meal type :{data.mealType[0]}</p>
    <p>Rating :{data.rating}</p>
    <p>ReviewCount :{data.reviewCount}</p>
    <p><span style={{fontWeight:"bold"}}>Ratings:</span>{Array(Math.floor(data?.rating)).fill(0).map(each=><FaStar color="#ffc107"/>)}  {Array(Math.ceil(data?.rating)).fill(0).length>Array(Math.floor(data?.rating)).fill(0).length&&  <FaStarHalfAlt color="#ffc107"/>}</p>
    </>:<CustomSpinner/>}
    </>)
}
export default Recipe