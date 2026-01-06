import { useState } from "react";
import { useEffect } from "react"
import { CustomSpinner } from "./customSpinner";
import { Link } from "react-router";
import { useSelector, useDispatch } from 'react-redux'
import { increment } from "../swiggyproducts/recipe";

function GetRecipes(){
    const [recipes,setrecipes]=useState("")
      const dispatch = useDispatch()
    useEffect(()=>{
        fetch('https://dummyjson.com/recipes')
        .then(res => res.json())
        .then((response)=>{
            setrecipes(response.recipes)
        });
            },[])

    return(<>
      {recipes.length>0?<div style={{display:"flex",flexWrap:"wrap"}}>
      {recipes.map(each=><div style={{display:"flex",flexDirection:"column"}}><Link to={`/${each.id}`}><img src={each.image} style={{width:"300px"}}/></Link><button onClick={()=>{dispatch(increment(each))}}>add</button></div>)}
      </div>:<CustomSpinner/>}
    </>)
}
export default GetRecipes