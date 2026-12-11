import axios from "axios";
import api from "./axios";

const playlistService={
    createPlaylist: async(formData) => {
        try {
            const {data} = await api.post(`/playlist/create`,formData);
            return data
        } catch (error) {
            console.log("axios error: ", error);
            throw error;
        }
    },
    getUserPlaylists: async(userId) => {
        try {
            const {data} = await api.get(`/playlist/user/${userId}`);
            return data
        } catch (error) {
            console.log("axios error: ", error);
            throw error;
        }
    },
    getPlaylistById: async(playlistId) => {
        try {
            const {data} = await api.get(`/playlist/getById/${playlistId}`);
            return data
        } catch (error) {
            console.log("axios error: ", error);
            throw error;
        }
    },
    addVideoInPlaylist: async(playlistId,videoId) => {
        try {
            const {data} = await api.patch(`/playlist/add/${playlistId}/${videoId}`);
            return data
        } catch (error) {
            console.log("axios error: ", error);
            throw error;
        }
    },
    deleteVideoFromPlaylist: async(playlistId,videoId) => {
        try {
            const {data} = await api.patch(`/playlist/deletevideo/${playlistId}/${videoId}`);
            return data
        } catch (error) {
            console.log("axios error: ", error);
            throw error;
        }
    },
    updatePlaylist: async(playlistId,formData) => {
        try {
            const {data} = await api.patch(`/playlist/update/${playlistId}`,formData);
            return data
        } catch (error) {
            console.log("axios error: ", error);
            throw error;
        }
    },
    deletePlaylist: async(playlistId) => {
        try {
            const {data} = await api.delete(`/playlist/delete/${playlistId}`);
            return data
        } catch (error) {
            console.log("axios error: ", error);
            throw error;
        }
    },
}
export default playlistService;