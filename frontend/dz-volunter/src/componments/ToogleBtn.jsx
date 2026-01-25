import { useState } from "react";
import { Link } from "react-router-dom";

export default function ToggleButton({defalt}) {
  const [active, setActive] = useState(defalt);

  return (
    <div className="flex w-fit rounded-lg border border-green-600 overflow-hidden">
      {/* Volunteer */}
    <Link to="/Signupvolunteer">  <button
        onClick={() => setActive("volunteer")}
        className={`px-6 py-2 text-sm font-medium transition-all duration-300
          ${
            active === "volunteer"
              ? "bg-green-600 text-white"
              : "bg-white text-green-600"
          }`}
      >
        volunteer
      </button></Link> 
      {/* Organisation */}
   <Link to="/Signuporg"><button
        onClick={() => setActive("organisation")}
        className={`px-6 py-2 text-sm font-medium transition-all duration-300
          ${
            active === "organisation"
              ? "bg-green-600 text-white"
              : "bg-white text-green-600"
          }`}
      >
        organisation
      </button></Link>
    </div>
  );
}
