import React from "react";
import { Link } from "react-router-dom";  
import homepic from  "../assets/img/homepicture.png"
function Misssion({ mission ,id}) {

  // Calculate progress for progress bar
  //const fillPercentage = mission.fill_percentage || 0;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-2xl mt-10">
      {/* Mission Image */}
      <div className="w-full h-64 bg-gray-200 rounded-xl overflow-hidden mb-6 flex items-center justify-center">
        {homepic ? (
          <img
            src={homepic}
            alt={mission.title}
            className="object-cover w-full h-full"
          />
        ) : (
          <span className="text-gray-500">No Image Available</span>
        )}
      </div>

      {/* Title and Status */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-3xl font-bold text-gray-800">{mission.title}</h1>
        <span
          className={`px-3 py-1 rounded-full text-white text-sm font-semibold ${
            mission.status === "PUBLISHED" ? "bg-green-500" : "bg-gray-400"
          }`}
        >
          {mission.status}
        </span>
      </div>

      {/* Short description */}
      <p className="text-gray-700 mb-6">{mission.short_description}</p>

      {/* Volunteers Info */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-2">Volunteers</h2>
        <div className="flex items-center justify-between mb-2">
          <span>
            {mission.accepted_volunteers} / {mission.required_volunteers} Accepted
          </span>
          <span>{mission.remaining_places} Places Left</span>
        </div>
        {/* Progress bar */}
        <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-4 bg-green-500"
            style={{ width: `${mission.fill_percentage}%` }}
          ></div>
        </div>
      </div>

      {/* Organization */}
      {mission.organization && (
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-gray-800">Organization</h2>
          <p className="text-gray-700">{mission.organization.name}</p>
        </div>
      )}

      {/* ODD / Type */}
      {mission.odd && (
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-gray-800">ODD</h2>
          <p className="text-gray-700">{mission.odd.name}</p>
        </div>
      )}
  
      {/* Mission Type */}
      {mission.mission_type && (
        <div>
          <h2 className="text-lg font-semibold text-gray-800">Type</h2>
          <p className="text-gray-700">{mission.mission_type}</p>
        </div>
      )}

         <Link to={`/mission-detail/${id}`}>  
               <p className="text-primary underline items-center text-right font-bold content-center place-items-center "> read more</p>
                </Link>
    </div>
  );
};

export default Misssion;
