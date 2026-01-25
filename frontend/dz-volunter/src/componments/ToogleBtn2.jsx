import { useState } from "react";
import { Link } from "react-router-dom";
import { LuLayoutDashboard } from "react-icons/lu";
import { CgProfile } from "react-icons/cg";
export default function ToggleButton2({defalt}) {
  const [active, setActive] = useState(defalt);
  return (
    <div className="flex w-full flex-1/2 border border-green-600 overflow-hidden">
      {/* Volunteer */}
    <div className="w-full">  
    <Link to="/dashboard-volunteer">  <button
        onClick={() => setActive("dashboard-volunteer")}
        className={`gap-6 flex flex-1/2 h-full justify-center w-full p-4 text-sm font-medium transition-all duration-300
          ${
            active === "dashboard-volunteer"
              ? "bg-green-600 text-white"
              : "bg-white text-green-600"
          }`}
      >
             <LuLayoutDashboard className="text-black  border-0 w-10 h-10"/>
       <p className=" flex text-3xl text-black  font-bold text-center content-center items-center">Dashboard</p> 
      </button></Link>
        </div>
      {/* Organisation */}
 <div className="w-full"> <Link to="/profile-volunteer"><button
        onClick={() => setActive("profile-volunteer")}
        className={`gap-6 justify-center flex flex-1/2 w-full h-full p-4 text-sm font-medium transition-all duration-300
          ${
            active === "profile-volunteer"
              ? "bg-green-600 text-white"
              : "bg-white text-green-600"
          }`}
      > <CgProfile  className="rounded-full  border-0 w-10 h-10 text-white bg-gray-500"/>
       <p className="flex text-3xl font-bold text-black  text-center content-center items-center">Profile </p> 

        
      </button></Link></div> 
    </div>
  );
}


