import { useState } from "react";
import { useEffect } from "react"
import { CustomSpinner } from "./customSpinner";
import { Link } from "react-router";
import { useSelector, useDispatch } from 'react-redux'
import { increment } from "../swiggyproducts/recipe";
import useFetch from "../customhooks/useFetch";

function GetRecipes(){
          const {data,loading}=useFetch("https://dummyjson.com/recipes")
          const dispatch= useDispatch()
    return(<>
      {data.recipes?<div style={{display:"flex",flexWrap:"wrap"}}>
      {data.recipes.map(each=><div style={{display:"flex",flexDirection:"column"}}><Link to={`/${each.id}`}><img loading="lazy" src={each.image} style={{width:"300px"}}/></Link><button onClick={()=>{dispatch(increment(each))}}>add</button></div>)}
      </div>:<CustomSpinner/>}
    </>)
}
export default GetRecipes