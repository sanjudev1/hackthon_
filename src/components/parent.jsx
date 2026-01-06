import { useCallback, useMemo, useState } from "react"
import Child from "./child"


function Parent(){
 let arr=[1,2,3,4,5]
  console.log("parent is rendering..")
     const[name,setname]=useState("mahesh")
  const handlechnage=(e)=>{
   setname(e.target.value)
  }
  const weekend=useCallback(()=>{
  console.log("weeeking")
  },[])
  const totalSum=useMemo(()=>{
    return arr.reduce((prev,presnt)=>{
    console.log("calculating...")
    return presnt+prev})
  },[])
  return(
    <div>
      <select onChange={handlechnage}>
        <option value={"mahesh"}>mahesh</option>
        <option value={"naresh"}>naresh</option>
        <option value={"rajesh"}>rajesh</option>
      </select>
      <h1>happy birthday {name} </h1>
      <Child totalSum={totalSum} fn={weekend} />
      
    </div>
  )
}
export default Parent