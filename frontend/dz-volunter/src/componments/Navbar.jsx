import Button from "./Button";
import logo from "../assets/img/logo.png"
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { getVolunteerProfile } from "../api/volunteer";
import { getOrgProfile } from "../api/organisation";
import { CgProfile } from "react-icons/cg";
function Navbar({navtrue}) {
    const [user, setUser] = useState(null);
    const [userType, setUserType] = useState(null);
    const token = JSON.parse(localStorage.getItem("tokens"))?.access;

    useEffect(() => {
        if (token) {
            async function fetchProfile() {
                try {
                    const data = await getVolunteerProfile(token);
                    setUser(data);
                    setUserType('volunteer');
                } catch (error) {
                    try {
                        const data = await getOrgProfile(token);
                        setUser(data);
                        setUserType('organization');
                    } catch (error) {
                        console.error("Error fetching profile:", error);
                    }
                }
            }
            fetchProfile();
        }
    }, [token]);

    const handleLogout = () => {
        localStorage.removeItem("tokens");
        window.location.href = "/";
    };

    if(navtrue){
return(
<nav className="w-full h-12 flex justify-around   items-center bg-amber-100">
    <div className="flex space-x-20">
        <div className="flex justify-between">
        <img src={logo} alt="logo" />
  <h1 className="font-bold text-2xl  ml-4 mr-6 text-primary">DZ-Volonteer</h1>
  </div>
  <div className="flex justify-around items-center  w-[315px]">
   <a href="#">About Us</a>
 <Link to="/missions">  Missions</Link> 
     <a href="#">Organizations</a>
  </div>
  </div>
 {token ? (
     <div className="flex items-center space-x-4">
         <span>{user ? (userType === 'volunteer' ? `${user.first_name} ${user.last_name}` : user.name) : "Loading..."}</span>
         <img src={CgProfile|| "/default-avatar.png"} alt="Profile" className="w-8 h-8 rounded-full" />
         <Button text={"Logout"} onClick={handleLogout} bgcolor={"bg-red-500"} width={"w-[100px]"} className="rounded-full" height={"h-[36px]"} />
     </div>
 ) : (
     <Link to="/login"> <Button text={"Sign in"} bgcolor={"bg-primary"} width={"w-[114px]"} height={"h-[36px]"} /></Link>
 )}
    </nav>
)
    }
    else{

return(
<nav className="w-full h-12 flex justify-around   items-center ">
    <div className="flex space-x-20">
        <div className="flex justify-between">
        <img src={logo} alt="logo" />
  <h1 className="font-bold text-2xl  ml-4 mr-6 text-primary">DZ-Volonteer</h1>
  </div>
  </div>
  <div></div>
    </nav>
)


    }

}

export default Navbar;
