
import Button from "../componments/Button";
import homepic from  "../assets/img/homepicture.png"
import Navbar from "../componments/Navbar";
import About from "./About";
import Cards from "../componments/Cards";
import Section from "../componments/Section";
import Footer from "../componments/Footer";
import { use } from "react";
import { useState ,useEffect} from "react";
import { getCardsData, getMissions } from "../api/mission";
import { Link } from "react-router-dom";
function Home(){
  const [data,setData] = useState([]);
  useEffect(() => {
    async function fetchData() {
      try{
const newdata = await getCardsData();
setData(newdata)
      }
     catch (error) {
        console.error("Error fetching data:", error);}

    };
    fetchData();
    console.log(data)
  },[]);
  
    return(<>
    <Navbar navtrue={true}/>
     <div className="grid grid-cols-2 container mx-auto content-center justify-between gap-x-86 m-54">
        <div className="grid">
        <h1 className="text-6xl font-bold text-black ">Make changes and
help the world</h1>
<p className="">Join hands with others to create a positive impact. Contribute your time, skills, 
    and energy to meaningful causes and see the difference you can make in your community and beyond</p>
    <div className="flex justify-around">
    <p>join on :</p>
     <Link to="/Signuporg"> <Button text={"organisation"} bgcolor={"bg-primary"} width={"w-[154px]"} height={"h-[45px]"} /></Link>
    <p>or</p>
    <Link to="/Signupvolunteer">  <Button text={"volunteer"} bgcolor={"bg-white border-2 border-primary text-primary  "} style={"boreder-8 boreder-primary"} 
    width={"w-[154px]"} height={"h-[45px]"} /></Link>
     </div>
     </div>
     <div>
        <img src={homepic} alt="picture" />
     </div>
     </div>

<About/>
<div className='container mx-auto pb-12'>
  <h1 className='font-bold text-4xl mb-18'>Missions</h1>
  <div className='grid grid-cols-1 lg:grid-cols-3 gap-10'>
 {data && data?.map((item, index) =>{ return (<Cards key={index} id={item.id} data={item} title={item.title} text={item.short_description} />)})} 

  </div>
  <div className='w-full flex justify-center'>
    <Link to="/missions">  <Button text={"see all missions"}  bgcolor={"bg-primary  mt-[30px]"} width={"w-[192px]"}  height={"h-[45px]"} /></Link>
</div>
</div>
<Section/>


      <Footer/>
    </>)
}
export default Home;



  
     


  
