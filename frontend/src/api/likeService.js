import api from "./axios";

const likeService = {
    likeVideo: async(videoId) =>{
        try {
            const {data} = await api.post(`/like/video/${videoId}`);
            return data;
        } catch (error) {
            console.log("Axios error: ",error);
            throw error;
        }
    },
    likeComment: async(commentId) =>{
        try {
            const {data} = await api.post(`/like/comment/${commentId}`);
            return data;
        } catch (error) {
            console.log("Axios error: ",error);
            throw error;
        }
    },
    likeTweet: async(tweetId) =>{
        try {
            const {data} = await api.post(`/like/tweet/${tweetId}`);
            return data;
        } catch (error) {
            console.log("Axios error: ",error);
            throw error;
        }
    },
    getLikedVideos: async() =>{
        try {
            const {data} = await api.post(`/like/liked-videos`);
            return data;
        } catch (error) {
            console.log("Axios error: ",error);
            throw error;
        }
    },
}
export default likeService;