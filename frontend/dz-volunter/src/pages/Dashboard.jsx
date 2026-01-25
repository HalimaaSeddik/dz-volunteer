import Navbar from "../componments/Navbar";
import DashboardSec1 from "../componments/DashboardSec1";
import DashboardSec2 from "../componments/DashboardSec2";
import { CgProfile } from "react-icons/cg";
import { TbLayoutDashboardFilled } from "react-icons/tb";
import { LuLayoutDashboard } from "react-icons/lu";
import { use } from "react";
import { useNavigate } from 'react-router-dom';
import ToggleButton2 from "../componments/ToogleBtn2";
import { useState ,useEffect} from "react";
import { getVolunteerProfile } from "../api/volunteer";
function Dashboard({profile}){
   const token = JSON.parse(localStorage.getItem("tokens"))?.access;
const [data,setData] = useState({});
    useEffect(() => {
            async function fetchData() {
              try{
        const newdata= await getVolunteerProfile(token);
        setData(newdata)
              }
             catch (error) {
                console.error("Error fetching data:", error);}
        
            };
            fetchData();
            console.log(data)

    }, []);
     if(profile){
        return(
   
    <div className="bg-[#F5F5F5]  pb-90 ">
        <Navbar navtrue={true}/>

<ToggleButton2 defalt={"dashboard-volunteer"}/>
       
        <DashboardSec1 profiledata={data} />
    </div>
)
}
else{
    return(
   
    <div className="bg-[#F5F5F5]  pb-60 ">
        <Navbar navtrue={true}/>

<ToggleButton2 defalt={"dashboard-volunteer"}/>
       
       
        <DashboardSec2 profiledata={data} />
    </div>
)
}
}
    

export default Dashboard;