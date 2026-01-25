import { GrLocation } from "react-icons/gr";
import { BsCalendar2Date } from "react-icons/bs";
import { GoPeople } from "react-icons/go";
import Button from "./Button";
import { useEffect, useState } from "react";
import { joinMission } from "../api/volunteer";
import { useParams } from "react-router-dom";

function Card({date, location}) {
    const token = JSON.parse(localStorage.getItem("tokens"))?.access;
    const { id } = useParams();
    const [isJoined, setIsJoined] = useState(false);
    const [buttonText, setButtonText] = useState("Join Mission");
    const [isDisabled, setIsDisabled] = useState(false);
    const [toastMessage, setToastMessage] = useState("");
    const [showToast, setShowToast] = useState(false);

    const handleJoinMission = async () => {
        if (isDisabled) return; // Prevent multiple clicks

        setIsDisabled(true);
        setButtonText("Waiting for Response...");
        setToastMessage("Join request sent successfully!");
        setShowToast(true);

        try {
            await joinMission(token, id);
            setIsJoined(true);
            setButtonText("Pending");
        } catch (error) {
            console.error("Error joining mission:", error);
            setToastMessage("Failed to join mission. Please try again.");
            setButtonText("Join Mission");
            setIsDisabled(false);
        }

        // Hide toast after 3 seconds
        setTimeout(() => {
            setShowToast(false);
        }, 3000);
    };

    return (
        <div className="bg-white shadow-md rounded-lg w-[360px] h-[306px] border-2 content-center text-center border-gray-200 relative">
            {showToast && (
                <div className="absolute top-0 left-0 right-0 bg-green-500 text-white text-center py-2 rounded-t-lg">
                    {toastMessage}
                </div>
            )}
            <h1 className="text-3xl">Details</h1>
            <hr />
            <div className="flex text-center gap-2 mt-4">
                <GrLocation />
                <p className="text-gray-600">Location: {location}</p>
            </div>
            <div className="flex">
                <BsCalendar2Date />
                <p className="text-gray-600">Date: {date}</p>
            </div>
            <div className="flex">
                <GoPeople />
                <p className="text-gray-600">Location: {location}</p>
            </div>
            <Button
                text={buttonText}
                onClick={handleJoinMission}
                bgcolor={isDisabled ? "bg-gray-400" : "bg-primary"}
                width={"w-full"}
                height={"h-[36px] mt-4"}
                disabled={isDisabled}
            />
        </div>
    );
}

export default Card;