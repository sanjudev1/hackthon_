import { useSelector, useDispatch } from 'react-redux'
import CustomNavbar from './CustomNavbar'
import { decrement, increment } from '../swiggyproducts/recipe'
function Cart(){
    let cartproducts=useSelector((state)=>{
        console.log(state)
        return state.cart.recipes
    })
    let dispatch=useDispatch()
    // update ==>usedispatch use cheyali
    // accces ==> useSelector
    return(<>
    <CustomNavbar/>
    <div style={{textAlign:"center"}}>
        {cartproducts.length>0 && cartproducts.map(e=><><img src={e.image} style={{width:"300px"}}/>
        <h1><button onClick={()=>{dispatch(decrement(e))}}>-</button>{e.quantity}<button onClick={()=>{dispatch(increment(e))}}>+</button></h1>
        </>)}
      
    </div>
    </>)
}
export default Cart