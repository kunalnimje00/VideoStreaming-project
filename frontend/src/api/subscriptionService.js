import api from "./axios";

const subscriptionService = {
    subscribeChannel: async(channelId) =>{
        try {
            const {data} = await api.post(`/subscription/subscribe/${channelId}`);
            return data;
        } catch (error) {
            console.log("Axios error: ",error);
            throw error;
        }
    },
    getSubscribers: async(channelId) =>{
        try {
            const {data} = await api.get(`/subscription/subscribers/${channelId}`);
            return data;
        } catch (error) {
            console.log("Axios error: ",error);
            throw error;
        }
    },
    getSubscribedChannels: async() =>{
        try {
            const {data} = await api.get(`/subscription/channels`);
            return data;
        } catch (error) {
            console.log("Axios error: ",error);
            throw error;
        }
    },
}
export default subscriptionService;