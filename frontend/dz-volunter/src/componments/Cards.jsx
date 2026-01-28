
import { Link } from "react-router-dom";
import homepic from  "../assets/img/homepicture.png"
import Misssion from "../pages/Misssion";
function Cards({title,text,img,id,dataM}){
    return(
        <>
  {/*       <div className="w-[314px] h-[314px] rounded-2xl border-2 border-gray-400 shadow-white shadow-2xs ">
            <img src={homepic} alt="mission" className="w-[378px] h-[173px]"/>
            <div className="m-3">
                        <h2 className="font-bold">{title}
                           </h2>
            <p>{text} </p>
         <Link to={`/mission-detail/${id}`}>  
               <p className="text-primary underline items-center text-right font-bold content-center place-items-center "> read more</p>
                </Link>
</div>
        </div> */}


<Misssion mission={dataM} id={id}/>






        </>
    )
}

export default Cards;