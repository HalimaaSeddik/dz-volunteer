import axios from "axios";

/*
API BASE
- Local: http://127.0.0.1:8000
- Production (Netlify env var): https://dz-volunteer-1.onrender.com
*/
const API_BASE = import.meta.env.VITE_API_BASE || "http://127.0.0.1:8000";

const api = axios.create({
    baseURL: `${API_BASE}/api`,
    headers: {
        "Content-Type": "application/json",
    },
});

/* =========================
   AUTH
========================= */

export async function volunteerRegister(dataSignup) {
    const payload = {
        email: dataSignup.Email,
        password: dataSignup.Password,
        password_confirm: dataSignup.Password,
        first_name: dataSignup.Full_Name,
        last_name: dataSignup.Last_Name,
        phone: "0555123456",
    };

    try {
        const response = await api.post("/auth/register/volunteer/", payload);
        return response.data;
    } catch (error) {
        console.error(
            "Register error:",
            error.response?.data || error.message
        );
        throw error;
    }
}

export async function volunteerLogin(dataSignup) {
    const payload = {
        email: dataSignup.Email,
        password: dataSignup.Password,
    };

    try {
        const response = await api.post("/auth/login/", payload);
        localStorage.setItem("tokens", JSON.stringify(response.data.tokens));
        return response.data;
    } catch (error) {
        console.error(
            "Login error:",
            error.response?.data || error.message
        );
        throw error;
    }
}

export async function refreshAccessToken() {
    const refresh = JSON.parse(localStorage.getItem("tokens"))?.refresh;
    if (!refresh) return null;

    try {
        const response = await api.post("/token/refresh/", { refresh });
        localStorage.setItem("tokens", JSON.stringify(response.data));
        return response.data.access;
    } catch (error) {
        console.error("Token refresh failed");
        return null;
    }
}

/* =========================
   PROFILE
========================= */

export async function getVolunteerProfile(token) {
    try {
        const response = await api.get("/auth/profile/volunteer/", {
            headers: { Authorization: `Bearer ${token}` },
        });
        return response.data;
    } catch (error) {
        console.error("Profile fetch error");
        throw error;
    }
}

export async function updateVolunteerProfile(token, data) {
    console.log(data);
    try {
        const response = await api.put(
            "/auth/profile/volunteer/",
            data,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );
        return response.data;
    } catch (error) {
        console.error("Profile update error");
        throw error;
    }
}

/* =========================
   MISSIONS
========================= */

export async function joinMission(token, missionId) {
    try {
        const response = await api.post(
            `/missions/volunteer/apply/${missionId}/`,
            {
                message: "Bonjour, je suis très motivé pour cette mission...",
            },
            {
                headers: { Authorization: `Bearer ${token}` },
            }
        );
        return response.data;
    } catch (error) {
        console.error(
            "Join mission error:",
            error.response?.data || error.message
        );
        throw error;
    }
}

export async function myCondidates(token, status) {
    try {
        const response = await api.get(
            `/missions/volunteer/applications/?status=${status}`,
            {
                headers: { Authorization: `Bearer ${token}` },
            }
        );
        return response.data;
    } catch (error) {
        console.error("Candidates fetch error");
        throw error;
    }
}

export async function myMission(token, status) {
    try {
        const response = await api.get(
            `/missions/volunteer/dashboard/?status=${status}`,
            {
                headers: { Authorization: `Bearer ${token}` },
            }
        );
        return response.data.upcoming_missions || [];
    } catch (error) {
        console.error("My missions fetch error");
        return [];
    }
}

/* =========================
   SKILLS
========================= */

export async function mySkills(token) {
    const response = await api.get("/skills/my-skills/", {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
}

export async function getAllSkills(token) {
    const response = await api.get("/skills/", {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
}

export async function addSkill(token, skillId) {
    const response = await api.post(
        "/skills/my-skills/",
        { skill_id: skillId },
        {
            headers: { Authorization: `Bearer ${token}` },
        }
    );
    return response.data;
}

export async function removeSkill(token, skillId) {
    const response = await api.delete(
        `/skills/my-skills/${skillId}/`,
        {
            headers: { Authorization: `Bearer ${token}` },
        }
    );
    return response.data;
}
