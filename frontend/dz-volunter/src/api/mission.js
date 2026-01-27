// //GET /api/missions/home-stats/

// Liste des Missions (avec filtres)

// ```http
// GET /api/missions/?wilaya=19&odd=1&has_places=true&search=distribution
// ```

// **Paramètres de filtre :**
// - `wilaya` : Code wilaya (01-58)
// - `odd` : ID de l'ODD
// - `mission_type` : ONE_TIME ou RECURRING
// - `has_places` : true (missions avec places disponibles)
// - `search` : Recherche textuelle
// - `ordering` : date, -date, created_at, -created_at

// ### Détail d'une Mission

// ```http
// GET /api/missions/1/
// ```

// **Réponse :**
// ```json
// {
//   "id": 1,
//   "title": "Distribution alimentaire - Ramadan 2025",
//   "short_description": "Distribution de colis alimentaires...",
//   "full_description": "Nous organisons une distribution...",
//   "date": "2025-03-15",
//   "start_time": "09:00:00",
//   "end_time": "13:00:00",
//   "duration_hours": "4.00",
//   "wilaya": "19",
//   "commune": "Sétif",
//   "full_address": "Place centrale, El Eulma",
//   "organization": {
//     "id": 1,
//     "name": "Croissant Rouge Algérien",
//     "is_verified": true
//   },
//   "odd": {
//     "number": 1,
//     "title_fr": "Pas de pauvreté",
//     "color": "#E5243B"
//   },
//   "required_volunteers": 10,
//   "accepted_volunteers": 7,
//   "remaining_places": 3,
//   "fill_percentage": 70,
//   "is_full": false,
//   "required_skills": [
//     {
//       "skill": {
//         "id": 1,
//         "name": "Animation",
//         "requires_verification": false
//       },
//       "verification_required": false
//     },
//     {
//       "skill": {
//         "id": 21,
//         "name": "Premiers Secours",
//         "requires_verification": true
//       },
//       "verification_required": true
//     }
//   ]
// }
// ```

import axios from "axios";

// Vite uses `import.meta.env` (prefix env vars with VITE_). Avoid `process` in browser.
const API_BASE = import.meta.env.VITE_API_BASE || "http://127.0.0.1:8000";
const api = axios.create({ baseURL: API_BASE + "/api" });

function extractResults(data) {
    // DRY: if the backend uses pagination (results key), return that, else return data
    if (!data) return [];
    if (Array.isArray(data)) return data;
    if (data.results && Array.isArray(data.results)) return data.results;
    return data;
}

// Returns recent missions (used by Home cards). Uses ordering so newest appear first.
export async function getCardsData() {
      console.log(API_BASE);
        console.log("test");
    try {
      
        const resp = await api.get(`/missions/?ordering=-created_at`);
        return extractResults(resp.data);
    } catch (err) {
        console.error("getCardsData error:", err);
        return [];
    }
}

export async function getmissiondetail(id) {
    try {
        const resp = await api.get(`/missions/${id}/`);
        return resp.data;
    } catch (err) {
        console.error("getmissiondetail error:", err);
        throw err;
    }
}

// Generic missions fetch with optional filters (params is an object {wilaya, odd, search, page, page_size, ordering, ...})
export async function getMissions(params = {}) {
    try {
        const resp = await api.get(`/missions/`, { params });
        return extractResults(resp.data);
    } catch (err) {
        console.error("getMissions error:", err);
        throw err;
    }
}

export async function joinMission(token, id) {

    try {
        const resp = await api.post(
            `/missions/volunteer/applications/`,
            { mission: id },
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );
        return resp.data;
    } catch (err) {
        console.error("joinMission error:", err);
        throw err;
    }
}
