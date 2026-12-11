import api from "./axios";

const channelService = {
    getChannelVideos: async() =>{
        try {
            const {data} = await api.get(`/dashboard/channel-videos`);
            return data;
        } catch (error) {
            console.log("Axios error: ",error);
            throw error;
        }
    },
    getChannelStats: async() =>{
        try {
            const {data} = await api.get(`/dashboard/channel-stats`);
            return data;
        } catch (error) {
            console.log("Axios error: ",error);
            throw error;
        }
    },
}
export default channelService;