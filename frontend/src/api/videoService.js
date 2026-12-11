import axios from "axios";
import api from "./axios";

const videoService = {
    getAllVideos: async () => {
        try {
            const {data} =await api.get(`/video`);
            return data;
        } catch (error) {
            console.log("axios error: ", error);
            throw error;
        }
    },
    getVideoById: async (videoId) => {
        try {
            const {data} =await api.get(`/video/getById/${videoId}`);
            return data;
        } catch (error) {
            console.log("axios error: ", error);
            throw error;
        }
    },
    publishVideo: async (formData) => {
        try {
            const {data} =await api.post(`video/publish`, formData);
            return data;
        } catch (error) {
            console.log("axios error: ", error);
            throw error;
        }
    },
    updateVideo: async (formData,videoId) => {
        try {
            const {data} =await api.patch(`video/update/${videoId}`, formData);
            return data;
        } catch (error) {
            console.log("axios error: ", error);
            throw error;
        }
    },
    deleteVideo: async (videoId) => {
        try {
            const {data} =await api.delete(`video/delete/${videoId}`);
            return data;
        } catch (error) {
            console.log("axios error: ", error);
            throw error;
        }
    },
    togglePublish: async (videoId) => {
        try {
            const {data} =await api.patch(`video/togglePublish/${videoId}`);
            return data;
        } catch (error) {
            console.log("axios error: ", error);
            throw error;
        }
    },


}
export default videoService;