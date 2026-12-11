import api from './axios'

const tweetService ={
    getTweets: async() => {
        try {
            const {data} = await api.get(`/tweets/`);
            return data;
        } catch (error) {
            console.log("Axios error: ",error);
            throw error;
        }
    },
    createTweets: async(formData) => {
        try {
            const {data} = await api.post(`/tweets/createTweet`,formData);
            return data;
        } catch (error) {
            console.log("Axios error: ",error);
            throw error;
        }
    },
    getTweetsByUserId: async(userId) => {
        try {
            const {data} = await api.get(`/tweets/user/${userId}`);
            return data;
        } catch (error) {
            console.log("Axios error: ",error);
            throw error;
        }
    },
    getTweetsById: async(tweetId) => {
        try {
            const {data} = await api.patch(`/tweets/${tweetId}`);
            return data;
        } catch (error) {
            console.log("Axios error: ",error);
            throw error;
        }
    },
    deleteTweet: async(tweetId) => {
        try {
            const {data} = await api.delete(`/tweets/${tweetId}`);
            return data;
        } catch (error) {
            console.log("Axios error: ",error);
            throw error;
        }
    },
}
export default tweetService;