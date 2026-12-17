
import React, { useEffect, useState } from "react";
import VideoGrid from "../componets/Video/VideoGrid"
import videoService from "../api/videoService";
import Loader from '../componets/common/Loader'

function Home() {
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchVideos = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await videoService.getAllVideos();

                // console.log("Videos response:", response);
                setVideos(response.data || []);
            } catch (error) {
                console.error("Failed to fetch videos:", error);
                setError("Failed to load videos. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        fetchVideos();
    }, []);

    if (loading) {
        return <Loader />;
    }

    if (error) {
        return (
            <div className="py-16 text-center text-red-500">
                {error}
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 p-6">
            <VideoGrid videos={videos} />
        </div>
    );
}

export default Home;
