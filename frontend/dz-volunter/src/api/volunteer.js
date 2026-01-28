import axios from "axios";
import { data } from "react-router-dom";
import { useNavigate } from 'react-router-dom';

/* 
POST /api/auth/register/volunteer/
Content-Type: application/json

{
  "email": "benoit@example.com",
  "password": "motdepasse123",
  "password_confirm": "motdepasse123",
  "first_name": "Benoît",
  "last_name": "Dupont",
  "phone": "0555123456"
} */
const API_BASE = import.meta.env.VITE_API_BASE || "http://127.0.0.1:8000";
const api = axios.create({ baseURL: API_BASE + "/api" });
export async function volunteerRegister(dataSignup) {  

    const array = Object.entries(dataSignup);
    const formattedArray = array.map(element => {
        const key = element[0].replaceAll(" ", "_");
        return [key, element[1]];
    });
    dataSignup= Object.fromEntries(formattedArray);
    console.log("API Call - volunteerRegister with data:", dataSignup);
    const formData = new FormData();
    formData.append("email", dataSignup.Email);
    formData.append("password", dataSignup.Password);
    formData.append("password_confirm", dataSignup.Password);
    formData.append("first_name", dataSignup.Full_Name);
    formData.append("last_name", dataSignup.Last_Name);
    formData.append("phone", "0555123456");
    const response = await api.post("/auth/register/volunteer/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
    })
    .catch(function (error) {
        console.error("Error registering volunteer:", error);
    }); 
    return response.data;
}

export async function refreshAccessToken() {
    const refresh = JSON.parse(localStorage.getItem("tokens"))?.refresh;
    if (!refresh) {
        console.error("No refresh token available");
        return;
    }
    try {
        const res = await api.post("/token/refresh/", {
            refresh: refresh,
        });
        localStorage.setItem("tokens", JSON.stringify(res.data));
        console.log("New access token:", res.data.access);
    } catch (error) {
        console.error("Refresh failed:", error);
    }
}

export async function volunteerLogin(dataSignup, setError,org) {
    const array = Object.entries(dataSignup);
    const formattedArray = array.map(element => {
        const key = element[0].replaceAll(" ", "_");
        return [key, element[1]];
    });  
    dataSignup = Object.fromEntries(formattedArray);
    console.log("API Call - volunteerLogin with data:", dataSignup.Email);    
    const formData = new FormData();
    if(org){
  formData.append("email", dataSignup.Organisation_Email);
    }else{
          formData.append("email", dataSignup.Email);
    }
  
    formData.append("password", dataSignup.Password);
    
    try {console.log(dataSignup)
        const response = await api.post("/auth/login/", formData, {
            headers: { "Content-Type": "multipart/form-data" },
        });
        localStorage.setItem("tokens", JSON.stringify(response.data.tokens));
        return response.data;
    } catch (error) {
        console.log(formData)
        setError(error.message);
        throw error;
    }
}

export async function getVolunteerProfile(token) {
    const response = await api.get("/auth/profile/volunteer/", {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return response.data;
}

export async function updateVolunteerProfile(token, data) {
    const isFormData = data instanceof FormData;
    const response = await api.put("/auth/profile/volunteer/", data, {
        headers: {
            Authorization: `Bearer ${token}`,
            ...(isFormData ? { "Content-Type": "multipart/form-data" } : { "Content-Type": "application/json" }),
        },
    });
    return response.data;
}

export async function joinMission(token, mission_id) {
    const formData = new FormData();
    formData.append("message", "Bonjour, je suis très motivé pour cette mission...");
    const response = await api.post(`/missions/volunteer/apply/${mission_id}/`, formData, {
        headers: { 
            "Content-Type": "multipart/form-data",
            "Authorization": `Bearer ${token}`
        },
    })
    .then(function (response) {
        console.log("Mission joined successfully"); 
    })
    .catch(function (error) {
        console.error("Error joining mission:", error);
    });          
    return response;
}    

export async function myCondidates(token, status) {
    const response = await api.get(`/missions/volunteer/applications/?status=${status}`, {
        headers: {
            "Authorization": `Bearer ${token}`,
        },
    })
    .catch(function (error) {
        console.error("Error fetching candidates:", error);
    });          
    return response;
} 

export async function myMission(token, status) {
    const response = await api.get(`/missions/volunteer/dashboard/?status=${status}`, {
        headers: {
            "Authorization": `Bearer ${token}`,
        },
    });
    return response.data.upcoming_missions || [];
}

export async function mySkills(token) {
    const response = await api.get("/skills/my-skills/", {
        headers: {
            "Authorization": `Bearer ${token}`,
        },
    });
    return response.data;
}

export async function getAllSkills(token) {
    const response = await api.get("/skills/", {
        headers: {
            "Authorization": `Bearer ${token}`,
        },
    });
    return response.data;
}

export async function addSkill(token, skillId) {
    const formData = new FormData();
    formData.append("skill_id", skillId);
    const response = await api.post("/skills/my-skills/", formData, {
        headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
        },
    });
    return response.data;
}

export async function removeSkill(token, skillId) {
    const response = await api.delete(`/skills/my-skills/${skillId}/`, {
        headers: {
            "Authorization": `Bearer ${token}`,
        },
    });
    return response.data;
}
