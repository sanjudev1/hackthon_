import React, { useMemo } from "react"
import SubChild from "./subchild"

function Child(){
    console.log("flowers re-arraning rendering")
   
    return (
        <>
        <h1>bithday decoration...with flowers</h1>
        <SubChild/>
        </>
    )
}
export default React.memo(Child)