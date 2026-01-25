
import logo from "../assets/img/logo.png"
import { FaFacebookSquare } from "react-icons/fa";
import { RiInstagramFill } from "react-icons/ri";
import { BsLinkedin } from "react-icons/bs";
import { CgMusicNote } from "react-icons/cg";
function Footer() {
  return (
    <>
    <footer className="bg-primary text-center  items-center  w-full text-white py-4 pt-10 pb-10">

 <div className="flex space-x-20 justify-around">
        <div className="flex justify-between">
        <img src={logo} alt="logo" />
  <h1 className="font-bold text-2xl  ml-4 mr-6 ">DZ-Volonteer</h1>
  </div>
  <div className="flex justify-around items-center  w-[304px]">
   <a href="#">About Us</a>
    <a href="#">Missions</a>
     <a href="#">Organizations</a>
  </div>
<div className="flex justify-around w-[113px] text-center items-center" >
  <FaFacebookSquare className="size-8" />
  <RiInstagramFill className="size-8" />
  <BsLinkedin className="size-8" />
  <CgMusicNote className="size-8" />
  </div>
  </div>
     
    </footer>
     <div className=" mx-auto text-center content-center  h-15 bg-white  text-black">
        <p className="items-center">&copy; 2026 DZ Volunteer. All rights reserved.</p>
      </div></>
  );
}export default Footer;