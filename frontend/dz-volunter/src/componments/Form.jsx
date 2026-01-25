import Signup from "../pages/Signup"
import { useState ,useEffect, use} from "react";
import Button from "./Button";


function Form({volunteer,text,up,inputData,setInputData,currentData,onClick,btnlable}){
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
        {id:3,label:"Registration Number",type:"number",placeholder:"Organisation’s Number"},
        {id:4,label:"Creation Date",type:"date",placeholder:"Organisation creation date"},
        {id:5,label:"Wilaya",type:"number",placeholder:"Organisation Wilaya"},
        {id:6,label:"Description",type:"email",placeholder:"Small description for your organisation"},
        {id:7,label:"Logo",type:"password",placeholder:"Download your organisation logo"},
        {id:8,label:"Responsibal Name",type:"text",placeholder:"Organisation responsibal name"},
        {id:9,label:"Email",type:"email",placeholder:"Your password "},
        {id:10,label:"Password",type:"password",placeholder:"your password"},
        
    ]
    //sign in organization page
    const data4=[
         {id:1,label:"Organisation Name",type:"text",placeholder:"Your Organisation Name"},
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
    useEffect(() => {
        
    },[])
   
return(<>

 <form action="">
            <div className="grid container mx-auto mb-4 gap-2 content-center  place-content-center">
            <h1 className="font-bold text-xl  text-left  pt-8 pb-8">{text}</h1>
            {currentData.map((item)=>(
                <div key={item.id} className="grid container mx-auto mb-4 gap-2 content-center  place-content-center ">
                    <label htmlFor="" className="w-full">{item.label}</label>
                    <input type={item.type} 
                    value = {inputData[item.label] || ""}
                    name={item.label}
                    onChange = {(e) => setInputData({...inputData , [e.target.name] : e.target.value })}
                    className=" w-[540px] rounded-[10px] h-15  bg-[#F5F5F5] " placeholder={item.placeholder}/>
                </div>
            ))}
            </div>

        </form>
</>)}
/*

    if(volunteer){
        if(up){
            return(<>
                  <form action="">
            <div className="grid container mx-auto mb-4 gap-2 content-center  place-content-center">
            <h1 className="font-bold text-xl  text-left  pt-8 pb-8">{text}</h1>
            {currentData.map((item)=>(
                <div key={item.id} className="grid container mx-auto mb-4 gap-2 content-center  place-content-center ">
                    <label htmlFor="" className="w-full">{item.label}</label>
                    <input type={item.type} 
                    value = {inputData[item.label]}
                    name={item.label}
                    onChange = {(e) =>{{}
                    setInputData({...inputData , [e.target.name] : e.target.value });
                        }}
                    className=" w-[540px] rounded-[10px] h-15  bg-[#F5F5F5] " placeholder={item.placeholder}/>
                </div>
            ))}
            </div>

        </form>
</>
            )
        }
        else{
    return(
        <form action="">
            <div className="grid container mx-auto mb-4 gap-2 content-center  place-content-center">
            <h1 className="font-bold text-xl  text-left  pt-8 pb-8">{text}</h1>
            {data1.map((item)=>(
                <div key={item.id} className="grid container mx-auto mb-4 gap-2 content-center  place-content-center ">
                    <label htmlFor="" className="w-full">{item.label}</label>
                    <input type={item.type} className="w-[540px]  rounded-[10px] h-15  bg-[#F5F5F5] "
                    value = {inputData[item.label]|| ""}
                    onChange = {(e) =>
                    setInputData({...inputData, [e.target.name] : e.target.value })
                        }
                    placeholder={item.placeholder}/>
                </div>
            ))}
            </div>
        
        </form>
    )}
} else {
    if(up){
    return(
        <form action="">
             <div className="grid container mx-auto mb-4 gap-2 content-center  place-content-center">
            <h1 className="font-bold text-xl  text-left  pt-8 pb-8">{text}</h1>
               {data3.map((item)=>(
                <div key={item.id} className="grid container mx-auto mb-4 gap-2 content-center  place-content-center ">
                    <label htmlFor="" className="w-full">{item.label}</label>
                    <input type={item.type}  
                     className="w-[540px]  rounded-[10px] h-15  bg-[#F5F5F5] " placeholder={item.placeholder} 
                      value = {inputData[item.label] || ""}
                    onChange = {(e) =>
                    setInputData({...inputData, [e.target.name] : e.target.value })}
                     />
                </div>
            ))}
            </div>
        
        </form>)}
    else{
       return(
        <form action="">
             <div className="grid container mx-auto mb-4 gap-2 content-center  place-content-center">
            <h1 className="font-bold text-xl  text-left  pt-8 pb-8">{text}</h1>
               {data4.map((item)=>(
                <div key={item.id} className="grid container mx-auto mb-4 gap-2 content-center  place-content-center ">
                    <label htmlFor="" className="w-full">{item.label}</label>
                    <input type={item.type} className="w-[540px]  rounded-[10px] h-15  bg-[#F5F5F5] " placeholder={item.placeholder}
                    
 value = {inputData[item.label] || ""}
                    onChange = {(e) =>
                    setInputData({...inputData, [e.target.name] : e.target.value })}

                    />
                </div>
            ))}
            </div>
        
        </form>) 
    }    
    }}*/
export default Form;    









   /* if(window.location.href.includes("signuporg")){
        return(
            <form action="">
                {data2.map((item)=>(
                    <div key={item.id} className="grid container mx-auto mb-4 gap-2 content-center  place-content-center ">
                        <label htmlFor="" className="w-full">{item.label}</label>
                        <input type={item.type} className="w-[540px]  rounded-[10px] h-15  bg-[#F5F5F5] " placeholder={item.placeholder}/>
                    </div>
                ))}
            
            </form>
        )
    }      */  