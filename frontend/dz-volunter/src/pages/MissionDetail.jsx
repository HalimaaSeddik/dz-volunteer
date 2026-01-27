import MissionSection from "../componments/MissionSection";
import Navbar from "../componments/Navbar";
import Footer from "../componments/Footer";
import Card from "../componments/Card";
import Cards from "../componments/Cards";
import { useEffect,useState } from "react";
import { getmissiondetail , getCardsData} from "../api/mission";
import { useParams } from "react-router-dom";
import Mision from "./Misssion.jsx"
function MissionDetail(){
    const { id } = useParams();

  const [data,setData] = useState({});
 const [carddata,setCardData] = useState([]);
  useEffect(() => {
    async function fetchData() {
      try{
const newdata = await getCardsData();
setCardData(newdata)
      }
     catch (error) {
        console.error("Error fetching data:", error);}

    };
    fetchData();
    console.log(data)
  },[]);
      useEffect(() => {
       async function missiondetail(id) {
             try{
       const newdata= await getmissiondetail(id);
       setData(newdata);
             }
            catch (error) {
               console.error("Error in joining missions :", error);}
       
           };
          missiondetail(id);
    }, []);
 return(<>
    <Navbar navtrue={true}/>
    <MissionSection  />
    <div className="container mx-auto mt-32 mb-32">
        <div className="flex">
            <div className="w-3/4 mr-8">
        <h1 className="text-4xl font-bold text-black mb-8">Mission discription</h1>

        <p className="text-lg text-gray-700 mb-4">
        {data.full_description}</p>

         <h1 className="text-4xl font-bold text-black mb-8">Required competencies:</h1>

       <ul>
        {Array.isArray(data?.required_skills) && data?.required_skills?.map((skill, index) => (
           <li key={index} className="text-lg text-gray-700 mb-4">{skill.name}</li>
        ))
        }
       </ul>
       </div>
       <div>
        <Card date={data?.date} location={data?.commune} />
       </div>

</div>
<h1 className="text-5xl mt-11 mb-11 font-extrabold">Missions you may be intrested in</h1>
<div className="flex flex-wrap gap-4 pb-12">

{Array.isArray(carddata) && carddata.map((item) => (
  item && (
    <Cards
      key={item.id}
      id={item.id}
      dataM={item}
      title={item.title}
      text={item.short_description}
    />
  )
))}

    </div></div>

    <Footer/>
    </>)

}

export default MissionDetail;
