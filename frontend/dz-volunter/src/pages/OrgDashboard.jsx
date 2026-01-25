import Navbar from "../componments/Navbar";
import { useState, useEffect, use } from "react";
import { getOrganisationMissions, createMission, getODDs, getMissionApplications, validateHours, updateMission, deleteMission } from "../api/organisation";
import toast from 'react-hot-toast';

function OrgDashboard() {
  const token = JSON.parse(localStorage.getItem("tokens"))?.access;
  const [missions, setMissions] = useState([]);
  const [odds, setOdds] = useState([]);
  const [applications, setApplications] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    short_description: '',
    full_description: '',
    date: '',
    start_time: '',
    end_time: '',
    wilaya: '',
    commune: '',
    full_address: '',
    meeting_point: '',
    required_volunteers: 1,
    mission_type: 'ONE_TIME',
    status: 'DRAFT',
    odd: '',
    causes: [],
    experience_level: 'BEGINNER',
    required_skills: [],
    requires_verification: false
  });

  useEffect(() => {
    async function fetchData() {
      try {
        const missionData = await getOrganisationMissions(token);
        console.log(missionData);
        setMissions(missionData.results || []);
        
        console.log("trying to fetch applications", missionData.results?.length || 0);

        // Fetch applications for each mission
        if (missionData.results && missionData.results.length > 0) {
          console.log("trying to fetch applications", missionData.results);
          const appPromises = missionData.results.map(mission => getMissionApplications(token, mission.id));
          console.log("prommmissss",appPromises);
          const appData = await Promise.all(appPromises);
          
          // Flatten and add mission info
          const allApps = appData.flat().map(app => ({ ...app, mission: missionData.results.find(m => m.id === app.mission) }));
          setApplications(allApps);
        }

        const oddData = await getODDs(token);
        setOdds(oddData.results || []);
        console.log(oddData);
      } catch (error) {
        console.error("Error fetching data:", error);
        toast.error("Failed to load data.");
      }
    }
   
    if (token) fetchData();
     
  }, [token]);
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === 'causes' || name === 'required_skills') {
      setFormData(prev => ({ ...prev, [name]: value.split(',').map(s => s.trim()) }));
    } else if (type === 'checkbox') {
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createMission(token, formData);
      toast.success("Mission created successfully!");
      setFormData({
        title: '',
        short_description: '',
        full_description: '',
        date: '',
        start_time: '',
        end_time: '',
        wilaya: '',
        commune: '',
        full_address: '',
        meeting_point: '',
        required_volunteers: 1,
        mission_type: 'ONE_TIME',
        status: 'DRAFT',
        odd: '',
        causes: [],
        experience_level: 'BEGINNER',
        required_skills: [],
        requires_verification: false
      });
      // Refresh missions
      const data = await getOrganisationMissions(token);
      setMissions(data || []);
    } catch (error) {
      console.error("Error creating mission:", error);
      toast.error("Failed to create mission.");
    }
  };

  const handleValidate = async (missionId, participationId, hours) => {
    try {
      await validateHours(token, missionId, [{ participation_id: participationId, was_present: true, hours: hours, rating: 5, comment: "Validated" }]);
      toast.success("Hours validated successfully!");
      // Refresh applications
      const appPromises = missions.map(mission => getMissionApplications(token, mission.id));
      const appData = await Promise.all(appPromises);
      const allApps = appData.flat().map(app => ({ ...app, mission: missions.find(m => m.id === app.mission) }));
      setApplications(allApps);
    } catch (error) {
      console.error("Error validating hours:", error);
      toast.error("Failed to validate hours.");
    }
  };

  const handleUpdateMission = async (missionId, newStatus) => {
    let respons;
    try {
         console.log("missionid",missionId,newStatus) ;
       respons = await updateMission(token, missionId, { status: newStatus });
      
      console.log(respons);
      toast.success("Mission updated successfully!");
      // Refresh missions
      const data = await getOrganisationMissions(token);
      setMissions(data.results || []);
    } catch (error) {
        console.log(token);
      console.error("Error updating mission:", error);
      toast.error("Failed to update mission.");
    }
  };


  const handleDeleteMission = async (missionId) => {
    if (window.confirm("Are you sure you want to delete this mission?")) {
      try {
        await deleteMission(token, missionId);
        toast.success("Mission deleted successfully!");
        // Refresh missions
        const data = await getOrganisationMissions(token);
        setMissions(data.results || []);
      } catch (error) {
        console.error("Error deleting mission:", error);
        toast.error("Failed to delete mission.");
      }
    }
  };

  return (
    <div className="bg-[#F5F5F5] pb-20">
      <Navbar navtrue={true} />
      <div className="container mx-auto px-4 m-16 shadow-2xs pb-20 p-8 shadow-gray-300 bg-white rounded-2xl">
        <h1 className="text-4xl font-bold mb-10">Organization Dashboard</h1>
        
        <div className="mb-6">
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            {showForm ? 'Hide' : 'Create New Mission'}
          </button>
        </div>

        {showForm && <div className="mb-10">
            <h2 className="text-3xl font-bold mb-5">Create New Mission</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium">Title</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                  className="w-full p-2 border border-gray-300 rounded"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Short Description</label>
                <input
                  type="text"
                  name="short_description"
                  value={formData.short_description}
                  onChange={handleInputChange}
                  required
                  className="w-full p-2 border border-gray-300 rounded"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Full Description</label>
                <textarea
                  name="full_description"
                  value={formData.full_description}
                  onChange={handleInputChange}
                  required
                  className="w-full p-2 border border-gray-300 rounded"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Date</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  required
                  className="w-full p-2 border border-gray-300 rounded"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Start Time</label>
                <input
                  type="time"
                  name="start_time"
                  value={formData.start_time}
                  onChange={handleInputChange}
                  required
                  className="w-full p-2 border border-gray-300 rounded"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">End Time</label>
                <input
                  type="time"
                  name="end_time"
                  value={formData.end_time}
                  onChange={handleInputChange}
                  required
                  className="w-full p-2 border border-gray-300 rounded"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Wilaya</label>
                <input
                  type="text"
                  name="wilaya"
                  value={formData.wilaya}
                  onChange={handleInputChange}
                  required
                  className="w-full p-2 border border-gray-300 rounded"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Commune</label>
                <input
                  type="text"
                  name="commune"
                  value={formData.commune}
                  onChange={handleInputChange}
                  required
                  className="w-full p-2 border border-gray-300 rounded"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Full Address</label>
                <input
                  type="text"
                  name="full_address"
                  value={formData.full_address}
                  onChange={handleInputChange}
                  required
                  className="w-full p-2 border border-gray-300 rounded"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Meeting Point</label>
                <input
                  type="text"
                  name="meeting_point"
                  value={formData.meeting_point}
                  onChange={handleInputChange}
                  required
                  className="w-full p-2 border border-gray-300 rounded"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Required Volunteers</label>
                <input
                  type="number"
                  name="required_volunteers"
                  value={formData.required_volunteers}
                  onChange={handleInputChange}
                  required
                  className="w-full p-2 border border-gray-300 rounded"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Mission Type</label>
                <select
                  name="mission_type"
                  value={formData.mission_type}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 rounded"
                >
                  <option value="ONE_TIME">One Time</option>
                  <option value="RECURRING">Recurring</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium">Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 rounded"
                >
                  <option value="DRAFT">Draft</option>
                  <option value="PUBLISHED">Published</option>
                  <option value="ONGOING">Ongoing</option>
                  <option value="COMPLETED">Completed</option>
                  <option value="CANCELLED">Cancelled</option>
                  <option value="ARCHIVED">Archived</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium">ODD</label>
                <select
                  name="odd"
                  value={formData.odd}
                  onChange={handleInputChange}
                  required
                  className="w-full p-2 border border-gray-300 rounded"
                >
                  <option value="">Select ODD</option>
                  {Array.isArray(odds) && odds.map((odd) => (
                    <option key={odd.id} value={odd.id}>
                      {odd.title_fr}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium">Causes (comma separated)</label>
                <input
                  type="text"
                  name="causes"
                  value={formData.causes.join(', ')}
                  onChange={handleInputChange}
                  placeholder="e.g. ENVIRONMENT, EDUCATION"
                  className="w-full p-2 border border-gray-300 rounded"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Required Skills (optional, comma separated)</label>
                <input
                  type="text"
                  name="required_skills"
                  value={formData.required_skills.join(', ')}
                  onChange={handleInputChange}
                  placeholder="e.g. Communication, Teamwork"
                  className="w-full p-2 border border-gray-300 rounded"
                />
              </div>
              <div>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="requires_verification"
                    checked={formData.requires_verification}
                    onChange={handleInputChange}
                    className="mr-2"
                  />
                  Requires Verification
                </label>
              </div>
              <div>
                <label className="block text-sm font-medium">Experience Level</label>
                <select
                  name="experience_level"
                  value={formData.experience_level}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 rounded"
                >
                  <option value="BEGINNER">Beginner</option>
                  <option value="INTERMEDIATE">Intermediate</option>
                  <option value="EXPERIENCED">Experienced</option>
                </select>
              </div>
              <button type="submit" className="bg-primary text-white px-4 py-2 rounded">
                Create Mission
              </button>
            </form>
        </div>
        }

        <div className="flex space-x-8">
          <div className="flex-1">
            <h2 className="text-3xl font-bold mb-5">Your Missions</h2>
            {Array.isArray(missions) && missions.length > 0 ? <ul className="space-y-4">
              {missions.map((mission, index) => (
                <li key={mission.id || index} className="p-4 border border-gray-200 rounded">
                  <h3 className="text-xl font-bold">{mission.title}</h3>
                  <p>{mission.short_description}</p>
                  <p>Date: {mission.date}</p>
                  <div className="flex items-center space-x-2 mt-2">
                    <label>Status:</label>
                    <select
                      value={mission.status}
                      onChange={(e) => handleUpdateMission(mission.id, e.target.value)}
                      className="p-1 border border-gray-300 rounded"
                    >
                      <option value="DRAFT">Draft</option>
                      <option value="PUBLISHED">Published</option>
                      <option value="ONGOING">Ongoing</option>
                      <option value="COMPLETED">Completed</option>
                      <option value="CANCELLED">Cancelled</option>
                      <option value="ARCHIVED">Archived</option>
                    </select>
                    <button
                      onClick={() => handleDeleteMission(mission.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul> : <p>No missions found.</p>}
          </div>

          <div className="flex-1">
            {
              applications?.length > 0 && applications.map(app => <div key={app.id} className="border p-4 mb-2 rounded">
                <p><strong>Mission:</strong> {app.mission?.title}{applications.title}</p>
                <p><strong>Volunteer:</strong> {app.volunteer?.first_name} {app.volunteer?.last_name}</p>
                <p><strong>Hours Claimed:</strong> {app.hours}</p>
                <p><strong>Status:</strong> {app.status}</p>
                <button 
                  onClick={() => handleValidate(app.mission?.id, app.id, app.hours)}
                  className="bg-green-500 text-white px-4 py-2 rounded mt-2"
                >
                  Validate Hours
                </button>
              </div>)}


{applications?.length === 0 && (
  <p>No applications to validate.</p>
)}
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrgDashboard;