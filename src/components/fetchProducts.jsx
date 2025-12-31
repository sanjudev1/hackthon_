import { useState } from "react";
import { useEffect } from "react"
import { CustomSpinner } from "./customSpinner";
import { Link } from "react-router";


function GetRecipes(){
    const [recipes,setrecipes]=useState("")
    useEffect(()=>{
        fetch('https://dummyjson.com/recipes')
        .then(res => res.json())
        .then((response)=>{
            setrecipes(response.recipes)
        });
            },[])

    return(<>
      {recipes.length>0?<>
      {recipes.map(each=><Link to={`/${each.id}`}><img src={each.image} style={{width:"300px"}}/></Link>)}
      </>:<CustomSpinner/>}
    </>)
}
export default GetRecipes