
import { Link } from "react-router-dom";
import homepic from  "../assets/img/homepicture.png"
function Cards({title,text,img,id,data}){
    return(
        <>
       
            <Misssion mission={data} id={id}/>
        </>
    )
}

export default Cards;
