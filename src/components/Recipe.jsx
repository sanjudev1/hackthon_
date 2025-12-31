import { useState } from "react"
import { useEffect } from "react"
import { useParams } from "react-router"
import { CustomSpinner } from "./customSpinner"
import { FaStar,FaStarHalfAlt } from "react-icons/fa";
import CustomNavbar from "./CustomNavbar";
function Recipe(){
   let {id} =useParams()
   const [recipe,setrecipe]=useState("")
   useEffect(()=>{

    fetch(`https://dummyjson.com/recipes/${id}`)
.then(res => res.json())
.then((response)=>{
   setrecipe(response)
});
   },[])
    return(<>
    <CustomNavbar/>
    {recipe?<>
    
    <img src={recipe.image} style={{width:"300px"}}/>
    <h1>{recipe.name}</h1>
    <p>Meal type :{recipe.mealType[0]}</p>
    <p>Rating :{recipe.rating}</p>
    <p>ReviewCount :{recipe.reviewCount}</p>
    <p><span style={{fontWeight:"bold"}}>Ratings:</span>{Array(Math.floor(recipe?.rating)).fill(0).map(each=><FaStar color="#ffc107"/>)}  {Array(Math.ceil(recipe?.rating)).fill(0).length>Array(Math.floor(recipe?.rating)).fill(0).length&&  <FaStarHalfAlt color="#ffc107"/>}</p>
    </>:<CustomSpinner/>}
    </>)
}
export default Recipe