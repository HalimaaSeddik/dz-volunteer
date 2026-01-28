import axios from "axios";
import { data } from "react-router-dom";


/* 
POST /api/auth/register/volunteer/
Content-Type: application/json


{
  "email": "contact@organisation.dz",
  "password": "motdepasse123",
  "password_confirm": "motdepasse123",
  "name": "Croissant Rouge Algérien",
  "organization_type": "ASSOCIATION",
  "registration_number": "123456",
  "email_org": "info@cra.dz",
  "phone": "0555987654",
  "wilaya": "16",
  "address": "12 Rue Larbi Ben M'hidi, Alger",
  "representative_name": "Ahmed Benali",
  "representative_position": "Président",
  "representative_email": "ahmed@cra.dz",
  "description": "Le Croissant Rouge Algérien est une association humanitaire qui œuvre pour... (min 500 caractères)"
} */

const API_BASE = import.meta.env.VITE_API_BASE || "http://127.0.0.1:8000";
const api = axios.create({ baseURL: API_BASE + "/api" });
export async function orgRegister(dataSignup) {  
 console.log("API Call - orgRegister with data before formatting:",dataSignup);
    const array = Object.entries(dataSignup);
    const formattedArray = array.map(element => {
        const key = element[0].replaceAll(" ", "_");
        return [key, element[1]];
    });
    dataSignup= Object.fromEntries(formattedArray);
console.log("API Call - orgRegister with data:",dataSignup);

const formData = new FormData();
formData.append("email", dataSignup.Email);
formData.append("password", dataSignup.Password);
formData.append("password_confirm", dataSignup.Password);
formData.append("name", dataSignup.Organisation_Name);
formData.append("organization_type", dataSignup.Type);
formData.append("registration_number", dataSignup.Registration_Number);
formData.append("email_org", dataSignup.Email);
formData.append("phone", "0555987654");
formData.append("wilaya", dataSignup.Wilaya);
formData.append("address", "12 Rue Larbi Ben M'hidi, Alger");
formData.append("representative_name", dataSignup.Responsibal_Name);
formData.append("representative_position", "Président");
formData.append("representative_email", dataSignup.Email);
formData.append("logo", dataSignup.Logo);
formData.append("description", dataSignup.Description);
console.log(formData)
    const response = await api.post("/auth/register/organization/", formData, {
  headers: { "Content-Type": "multipart/form-data" },
})
    
         //localStorage.setItem("agencyprofiledata", JSON.stringify(response.data))
         //setData(response.data)
         //setData(response.data.AgencyProfile)
       

     return response.data ;

}


export async function orgLogin(dataSignup, setError) {
    const array = Object.entries(dataSignup);
    const formattedArray = array.map(element => {
        const key = element[0].replaceAll(" ", "_");
        return [key, element[1]];
    });  
    dataSignup = Object.fromEntries(formattedArray);
    console.log("API Call - volunteerLogin with data:", dataSignup.Organisation_Email);    
    const formData = new FormData();
    formData.append("email", dataSignup.Organisation_Email);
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






///GET /api/missions/organization/dashboard/     Authorization: Bearer {token}

export async function getOrganisationMissions(token){
    const response = await api.get('/missions/organization/missions/',
     {   headers: {
         "Authorization": `Bearer ${token}`
        }});
     return response.data ;
    }


    export async function getOrganisations(){
    const response = await api.get('/organization/dashboard/');
     return response.data ;
    }

export async function getOrgProfile(token) {
    const response = await api.get("/auth/profile/organization/", {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return response.data;
}

export async function createMission(token, missionData) {
    const response = await api.post("/missions/organization/missions/", missionData, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return response.data;
}

export async function getODDs(token) {
    const response = await api.get("/odd/", {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return response.data;
}

export async function getMissionApplications(token, missionId) {
    const response = await api.get(`/missions/organization/mission/${missionId}/applications/?status=ONGOING`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return response.data;
}

export async function validateHours(token, missionId, validations) {
    const response = await api.post(`/missions/organization/mission/${missionId}/validate-hours/`, { validations }, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return response.data;
}

export async function updateMission(token, missionId, missionData) {
    const response = await api.patch(`/missions/organization/missions/${missionId}/`, missionData, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return response.data;
}

export async function deleteMission(token, missionId) {
    const response = await api.delete(`/missions/organization/missions/${missionId}/`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return response.data;
}
