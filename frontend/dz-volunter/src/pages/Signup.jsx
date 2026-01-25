import Form from "../componments/Form";
import Button from "../componments/Button";
import Navbar from "../componments/Navbar";
import  Footer from "../componments/Footer";
import ToggleButton from "../componments/ToogleBtn.jsx";
import { data, Link } from "react-router-dom";
import { useEffect,useState } from "react";
import { volunteerLogin, volunteerRegister } from "../api/volunteer";
import { orgRegister } from "../api/organisation";
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';


function Signup({
    volunteer,
    SignupPage,
    text,
    path,
    btnlable,
}){
const [token, setToken] = useState({});
const [error, setError] = useState("");

const [submit, setSubmit] = useState(false);
        //volunteer signin page
    const data1 = [
        {id:1,label:"Full Name",type:"text",placeholder:"Your first name"},
        {id:2,label:"Email",type:"email",placeholder:"Your last name"},
        {id:3,label:"Password",type:"password",placeholder:"your password"},
    ]
      //volunteer signup page
    const data2 = [
        {id:1,label:"Full Name",type:"text",placeholder:"Your first name"},
        {id:2,label:"Last Name",type:"text",placeholder:"Your last name"},
        {id:3,label:"Birthdate",type:"date",placeholder:"your Birthdate"},
        {id:4,label:"Full Name",type:"text",placeholder:"your Gender"},
        {id:5,label:"Email",type:"email",placeholder:"Your last name"},
        {id:6,label:"Full address",type:"text",placeholder:"your full address"},
        {id:7,label:"Password",type:"password",placeholder:"your password"},
    ]
    //Organisation signup page
    const data3 = [
        {id:1,label:"Organisation Name",type:"text",placeholder:"Your Organisation Name"},
        {id:2,label:"Type",type:"text",placeholder:"Type of your organisation"},
        {id:3,label:"Registration Number",type:"text",placeholder:"Organisation’s Number"},
        {id:4,label:"Creation Date",type:"date",placeholder:"Organisation creation date"},
        {id:5,label:"Wilaya",type:"text",placeholder:"Organisation Wilaya"},
        {id:6,label:"Description",type:"text",placeholder:"Small description for your organisation"},
        {id:7,label:"Logo",type:"text",placeholder:"Download your organisation logo"},
        {id:8,label:"Responsibal Name",type:"text",placeholder:"Organisation responsible name"},
        {id:9,label:"Email",type:"email",placeholder:"Your email"},
        {id:10,label:"Password",type:"password",placeholder:"your password"},
        
    ]
    //sign in organization page
    const data4=[
         {id:1,label:"Organisation Email",type:"text",placeholder:"Your Organisation Name"},
        {id:2,label:"Password",type:"password",placeholder:"your Password"},
    ]
    //forgot password
    const data5=[
         {id:1,label:"New Password",type:"password",placeholder:"your new password"},
        {id:2,label:"Re-enter password",type:"password",placeholder:"renter the new password "},

    ]
      const data6=[
         {id:1,label:"Email",type:"email",placeholder:"Type of your organisation"},

    ]

    // Signup.jsx
let currentData;
if (volunteer) 
    {
        currentData = SignupPage ? data2 : data1;
      
    }
else
     {
        currentData = SignupPage ? data3 : data4;
     }
// create initial state from currentData
const initialState = {};
 let navigate = useNavigate()
currentData.forEach(item => { initialState[item.label] = ""; });
const [inputData, setInputData] = useState(initialState); // ✅ correct initialization
 useEffect(() => {
    if(submit){

   
 const postData = async () => {
     if(volunteer){
        if(SignupPage){
try {
     const newdata= await volunteerRegister(inputData);
     if (newdata && newdata.tokens) {
         localStorage.setItem("tokens", JSON.stringify(newdata.tokens));
         toast.success("Registration successful!");
         navigate(`/dashboard-volunteer`);
     } else {
         toast.error("Registration failed. Please try again.");
     }
       console.log(newdata);
    } catch (error) {
        console.error("Error posting data:", error);
        toast.error("Registration failed. Please check your inputs.");
        setSubmit(false);
    }
    }else{
     try {
     const newdata= await volunteerLogin(inputData, setError);
     if (newdata && newdata.tokens) {
         setToken(newdata.tokens);
         toast.success("Login successful!");
         navigate(`/dashboard-volunteer`);
     } else {
         toast.error("Login failed. Please check your credentials.");
     }
        console.log(newdata);
    } catch (error) {
        console.error("Error posting data:", error);
        toast.error("Login failed. Please try again.");
        setSubmit(false);
    }  
    }
        }

    else{
        if(SignupPage){
    try {
     const newdata= await orgRegister(inputData);
     if (newdata && newdata.tokens) {
         localStorage.setItem("tokens", JSON.stringify(newdata.tokens));
         toast.success("Registration successful!");
         navigate(`/dashboard-org`);
     } else {
         toast.error("Registration failed. Please try again.");
     }
        console.log(newdata);
    } catch (error) {
        console.error("Error posting data:", error.message);
        toast.error("Registration failed. Please check your inputs.");
        setSubmit(false);
    }
        } else{


                try {
     const newdata = await volunteerLogin(inputData, setError);
     if (newdata && newdata.tokens) {
         setToken(newdata.tokens);
         toast.success("Login successful!");
         navigate(`/dashboard-org`);
     } else {
         toast.error("Login failed. Please check your credentials.");
     }
        console.log(newdata);
    } catch (error) {
        console.log(newdata);
        console.error("Error posting data:", error.message);
        toast.error("Login failed. Please try again.");
        setSubmit(false);
    
    }
   
    }}
   
};
    postData() 
    setSubmit(false);
    }} ,[submit]);

    if(SignupPage){
        return(
           <>
            <div className="container mx-auto ">
            <Navbar navtrue={false}/>
            <div className="grid  place-items-center  ">
            <h1 className="font-bold text-center  text-4xl pb-12 pt-32">Sign Up</h1>
            <ToggleButton className="mx-auto " defalt={`${volunteer==true ? "volunteer" :"organisation"}`} />
            </div>
            <Form text={text} volunteer={volunteer} up={SignupPage} onClick={()=>{setSubmit(true)}} currentData={currentData}  inputData={inputData} setInputData={setInputData} height={"h-[45px]"}/>
            <div className="flex justify-center  items-center lg:space-x-32 pt-8 pb-32 mb-22 ">
            <Button text={btnlable} bgcolor={"bg-primary"} width={"w-[154px]"} height={"h-[45px]"}  onClick={()=>{setSubmit(!submit)}}/>
          <Link to={path}>  <p className="text-primary font-bold">have you already a count ? sign in</p></Link></div>
            
        </div>
        <Footer/>
        </>
        )
    }
    else {
    return(
        <>
        <div className="container mx-auto  mb-48 pb-48">
            <Navbar navtrue={false}/>
            <h1 className="font-bold text-center  text-4xl">Sign In</h1>
            <h1 className="font-bold text-xl  text-center  pt-8 pb-8"></h1>
            <Form text={text} volunteer={volunteer} up={SignupPage}  inputData={inputData} currentData={currentData} setInputData={setInputData}/>
            <div className="flex justify-center  items-center lg:space-x-32  pt-8 ">
            <Button text={btnlable} bgcolor={"bg-primary"} width={"w-[154px]"} onClick={()=>{setSubmit(!submit)}} height={"h-[45px]"} />
          <Link to={path}><p className="text-primary font-bold">you dont have a count ? sign up</p></Link>  
            </div>
           
        </div>
         <Footer/></>
        
    )
}}
export default Signup;