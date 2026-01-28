import { use, useEffect, useState } from "react";
import Button from "./Button";
import { CgProfile } from "react-icons/cg";
import { mySkills, getAllSkills, addSkill, removeSkill, updateVolunteerProfile, myMission } from "../api/volunteer";
import toast from 'react-hot-toast';

function DashboardSec2({profiledata}) {
  const [skills, setSkills] = useState([]);
  const [allSkills, setAllSkills] = useState([]);
  const [editMode, setEditMode] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState("");
  const [editPersonalMode, setEditPersonalMode] = useState(false);
  const [personalData, setPersonalData] = useState({
    first_name: profiledata.first_name || '',
    last_name: profiledata.last_name || '',
    email: profiledata.email || '',
    commune: profiledata.commune || ''
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [showActiveMissions, setShowActiveMissions] = useState(false);

  const token = JSON.parse(localStorage.getItem("tokens"))?.access;

  useEffect(() => {
    setPersonalData({
      first_name: profiledata.first_name || '',
      last_name: profiledata.last_name || '',
      email: profiledata.email || '',
      commune: profiledata.commune || ''
    });
  }, [profiledata]);

  useEffect(() => { 
   async function fetchData() {
         try{
   const newdata = await mySkills(token);
   setSkills(newdata || [])
         }
        catch (error) {
           console.error("Error fetching data:", error);}
   
       };
       fetchData();
     },[token]);

  useEffect(() => {
    if (editMode) {
      async function fetchAllSkills() {
        try {
          const data = await getAllSkills(token);
          setAllSkills(data || []);
        } catch (error) {
          console.error("Error fetching all skills:", error);
        }
      }
      fetchAllSkills();
    }
  }, [editMode, token]);

  const handleAddSkill = async () => {
    if (selectedSkill) {
      try {
        await addSkill(token, selectedSkill);
        const newdata = await mySkills(token);
        setSkills(newdata || []);
        setSelectedSkill("");
      } catch (error) {
        console.error("Error adding skill:", error);
      }
    }
  };

  const handleRemoveSkill = async (skillId) => {
    try {
      await removeSkill(token, skillId);
      const newdata = await mySkills(token);
      setSkills(newdata || []);
    } catch (error) {
      console.error("Error removing skill:", error);
    }
  };

  const toggleEditMode = () => {
    setEditMode(!editMode);
  };

  const toggleEditPersonalMode = () => {
    setEditPersonalMode(!editPersonalMode);
  };

  const handlePersonalChange = (e) => {
    setPersonalData({
      ...personalData,
      [e.target.name]: e.target.value
    });
  };

  const handleSavePersonal = async () => {
    try {
      await updateVolunteerProfile(token, personalData);
      toast.success("Profile updated successfully!");
      setEditPersonalMode(false);
    } catch (error) {
      console.error("Error saving personal info:", error);
      toast.error("Failed to update profile. Please try again.");
    }
  };

  const handleUploadPicture = async () => {
    if (!selectedFile) return;
    const formData = new FormData();
    formData.append('profile_picture', selectedFile);
    try {
      await updateVolunteerProfile(token, formData);
      toast.success("Profile picture updated!");
      setSelectedFile(null);
      setShowActiveMissions(false);
    } catch (error) {
      console.error("Error uploading picture:", error);
      toast.error("Failed to upload picture.");
    }
  };

    return (
            <div className="container mx-auto px-4  m-16 shadow-2xs pb-20 p-8 shadow-gray-300 bg-white rounded-2xl">
                <div className="flex content-center items-center gap-5 shadow-gray-300 shadow-2xs  m-10">
                   <CgProfile  className="rounded-full border-0 w-36 h-36 text-white bg-gray-500"/>
                    <Button text={"Upload Profile Picture"} onClick={() => setShowActiveMissions(!showActiveMissions)} bgcolor={"bg-primary"} width={"w-[200px]"} height={"h-[45px]"} />
                </div>
                <hr className="border-gray-300" />
                
                {showActiveMissions && (
                  <div className="container mx-auto px-4 shadow-2xs shadow-gray-300 border-2 border-gray-200 rounded-2xl mb-10">
                    <h1 className="font-bold text-4xl m-10">Upload Profile Picture</h1>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setSelectedFile(e.target.files[0])}
                      className="mb-4"
                    />
                    {selectedFile && (
                      <div className="mb-4">
                        <img src={URL.createObjectURL(selectedFile)} alt="Preview" className="w-32 h-32 rounded-full" />
                        <Button text={"Upload"} onClick={handleUploadPicture} bgcolor={"bg-green-500"} width={"w-[100px]"} height={"h-[35px]"} />
                      </div>
                    )}
                  </div>
                )}
                
                <div className="container mx-auto px-4 shadow-2xs shadow-gray-300 border-2 mb-10 border-gray-200 rounded-2xl">
                <div className="flex content-center items-center gap-5 m-10 justify-between">
                    <h1 className="font-bold text-4xl">Personal informations</h1>
                 <Button text={editPersonalMode ? "Cancel" : "Edit"} onClick={toggleEditPersonalMode} bgcolor={"bg-primary"} width={"w-[154px]"} height={"h-[45px]"} />
                </div>
                {editPersonalMode ? (
                  <div className="p-4">
                    <div className="mb-4">
                      <label className="block text-gray-700">First Name</label>
                      <input
                        type="text"
                        name="first_name"
                        value={personalData.first_name}
                        onChange={handlePersonalChange}
                        className="border border-gray-300 rounded p-2 w-full"
                      />
                    </div>
                    <div className="mb-4">
                      <label className="block text-gray-700">Last Name</label>
                      <input
                        type="text"
                        name="last_name"
                        value={personalData.last_name}
                        onChange={handlePersonalChange}
                        className="border border-gray-300 rounded p-2 w-full"
                      />
                    </div>
                    <div className="mb-4">
                      <label className="block text-gray-700">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={personalData.email}
                        onChange={handlePersonalChange}
                        className="border border-gray-300 rounded p-2 w-full"
                      />
                    </div>
                    <div className="mb-4">
                      <label className="block text-gray-700">Address</label>
                      <input
                        type="text"
                        name="commune"
                        value={personalData.commune}
                        onChange={handlePersonalChange}
                        className="border border-gray-300 rounded p-2 w-full"
                      />
                    </div>
                    <Button text={"Save"} onClick={handleSavePersonal} bgcolor={"bg-green-500"} width={"w-[100px]"} height={"h-[35px]"} />
                  </div>
                ) : (
                  <table className="w-full border-collapse">
                    <tbody>
  <tr className="border-b">
    <th className="text-left py-2 px-4">First Name</th>
    <th className="text-left py-2 px-4">Last Name</th>
    <th className="text-left py-2 px-4">Email</th>
    <th className="text-left py-2 px-4">Address</th>
    
  </tr>
  <tr>
    <td className="py-2 px-4">{personalData.first_name}</td>
    <td className="py-2 px-4">{personalData.last_name}</td>
    <td className="py-2 px-4">{personalData.email}</td>
    <td className="py-2 px-4">{personalData.commune}</td>
  </tr>
                    </tbody>
</table>
                )}

                </div>

                 <div className="container mx-auto px-4 shadow-2xs shadow-gray-300 border-2 border-gray-200 rounded-2xl">
                <div className="flex content-center items-center gap-5 m-10 justify-between">
                    <div>
                    <h1 className="font-bold text-4xl">Motivation</h1>
                    {editMode ? (
                      <div>
                        <div className="mb-4">
                          <select
                            value={selectedSkill}
                            onChange={(e) => setSelectedSkill(e.target.value)}
                            className="border border-gray-300 rounded p-2 mr-2"
                          >
                            <option value="">Select a skill to add</option>
                            {Array.isArray(allSkills) && allSkills.map((skill) => (
                              <option key={skill.id} value={skill.id}>
                                {skill.name}
                              </option>
                            ))}
                          </select>
                          <Button text={"Add Skill"} onClick={handleAddSkill} bgcolor={"bg-primary"} width={"w-[100px]"} height={"h-[35px]"} />
                        </div>
                        <ul>
                          {Array.isArray(skills) && skills.map((skill, index) => (
                            <li key={index} className="text-lg text-gray-700 mb-2 flex justify-between items-center">
                              {skill.name}
                              <Button text={"Remove"} onClick={() => handleRemoveSkill(skill.id)} bgcolor={"bg-red-500"} width={"w-[80px]"} height={"h-[30px]"} />
                            </li>
                          ))}
                        </ul>
                        <Button text={"Done"} onClick={toggleEditMode} bgcolor={"bg-primary"} width={"w-[100px]"} height={"h-[35px]"} />
                      </div>
                    ) : (
                      <div>
                        {Array.isArray(skills) && skills.length > 0 ? 
                          <ul>
                            {skills.map((skill, index) => (
                              <li key={index} className="text-lg text-gray-700 mb-2">
                                {skill.name}
                              </li>

                              
                            ))} 
                          </ul>
                       :  <p className="">No skills available.</p>}
                      </div>
                    )}
                    </div>
                 <Button text={editMode ? "Cancel" : "Edit"} onClick={toggleEditMode} bgcolor={"bg-primary"} width={"w-[154px]"} height={"h-[45px]"} />
                </div>
                
                </div>
               </div>
            
    );
}

export default DashboardSec2;   