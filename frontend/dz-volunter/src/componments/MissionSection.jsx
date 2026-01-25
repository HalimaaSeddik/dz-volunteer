
import { FiSearch } from "react-icons/fi";
function MissionSection({missiondetail, onSearchChange}) {
    if (!missiondetail) {
        return (
            <div className="mb-18 bg-primary text-white   flex flex-col items-center h-[406px] gap-4">
                <div className="container mx-auto  content-center"> 
              <h1 className="text-6xl mt-20 font-extrabold">Find your next missions </h1>
              <div className="relative mt-20 w-[533px]">

          <FiSearch className="absolute left-3 top-3 text-gray-400" />
  <input
    type="text"
    className="pl-10 h-12 w-full rounded bg-white text-black"
    placeholder="Search by title, address or organisation"
    onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
  /></div>
          </div>
        </div>
    );
}

else {
    return (
        <div className="mb-18 bg-primary text-white   flex flex-col items-center h-[233px] gap-4">
         
    </div>
);
}}

export default MissionSection;