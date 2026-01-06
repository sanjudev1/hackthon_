import CustomCarousel from "./components/CustomCarosules"
import CustomNavbar from "./components/CustomNavbar"
import GetRecipes from "./components/fetchProducts"



import Parent from "./components/parent"
  

function Home(){
  return(<>
 
<CustomNavbar/>
    <CustomCarousel/>
   
   
    <GetRecipes/>
  
   
  </>)
}
export default Home