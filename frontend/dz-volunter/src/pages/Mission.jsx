import Navbar from "../componments/Navbar";
import MissionSection from "../componments/MissionSection";
import Cards from "../componments/Cards";
import Footer from "../componments/Footer";
import { useEffect, useState, useCallback } from "react";
import { getMissions } from "../api/mission";

function Mission() {
    const [missions, setMissions] = useState([]);
    const [search, setSearch] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");

    // Debounce search input: update debouncedSearch after 500ms delay
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search);
        }, 500);
        return () => clearTimeout(timer);
    }, [search]);

    useEffect(() => {
        async function fetchMissions() {
            try {
                const params = debouncedSearch ? { search: debouncedSearch } : {};
                const data = await getMissions(params);
                setMissions(data);
            } catch (error) {
                console.error("Error fetching missions:", error);
            }
        }
        fetchMissions();
    }, [debouncedSearch]);

    const handleSearchChange = useCallback((newSearch) => {
        setSearch(newSearch);
    }, []);

    return (
        <>
            <Navbar navtrue={true} />
            <MissionSection missiondetail={false} onSearchChange={handleSearchChange} />
            <div className="container mx-auto grid grid-cols-3 gap-10 p-12">
                {missions.map((item, index) => (
                    <Cards key={index} id={item.id} title={item.title} dataM={item} text={item.short_description} />
                ))}
            </div>
            <Footer />
        </>
    );
}

export default Mission;
