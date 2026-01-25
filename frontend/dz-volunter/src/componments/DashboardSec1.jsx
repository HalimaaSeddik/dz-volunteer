import { FiSearch } from "react-icons/fi";
import { Link } from "react-router-dom";
function DashboardSec1({ profiledata }) {
    const upcomingMissions = profiledata?.upcoming_missions || [];

    if (upcomingMissions.length === 0) {
        return (
            <div className="container mx-auto bg-white m-16 shadow-2xs shadow-gray-300 rounded-2xl py-16 text-center">
                <h2 className="text-3xl font-bold text-gray-600 mb-4">No Upcoming Missions</h2>
                <p className="text-lg text-gray-500">You don't have any upcoming missions at the moment. Check back later or create a new mission!</p>
                <div className="mt-6">
                  <Link to="/missions">
                   <button className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary-dark" >
                        Visit Missions
                    </button></Link>
                </div>
            </div>
        );
    }

    return (
        <>
            {upcomingMissions.map((item, index) => (
                <div key={index} className="container mx-auto bg-white m-16 shadow-2xs shadow-gray-300 rounded-2xl py-16">
                    <div className="flex justify-between px-4">
                        <div className="flex">
                            <FiSearch />
                            <div>
                                <p className="text-2xl font-bold">{item.organization?.name || 'Organization'}</p>
                                <p>{item.wilaya || 'Location'}</p>
                            </div>
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-gray-500">{item.title || 'Mission Title'}</p>
                        </div>
                    </div>
                    <hr className="my-4 border-gray-300" />
                    <div className="flex justify-between px-4">
                        <div className="flex">
                            <p className="text-lg">Date: {item.date || 'N/A'}</p>
                        </div>
                        <div>
                            <p className="text-lg">Status: {item.status || 'N/A'}</p>
                        </div>
                    </div>
                </div>
            ))}
        </>
    );
}

export default DashboardSec1;  