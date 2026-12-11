import api from "./axios";

const commentService = {
    getVideoComments: async(videoId) =>{
        try {
            const {data} = await api.get(`comment/${videoId}`);
            return data;
        } catch (error) {
            console.log("Axios error: ",error);
            throw error;
        }
    },
    postVideoComment: async(videoId, formData) =>{
        try {
            const {data} = await api.post(`comment/add/${videoId}`,formData);
            return data;
        } catch (error) {
            console.log("Axios error: ",error);
            throw error;
        }
    },
    editVideoComment: async(commentId, formData) =>{
        try {
            const {data} = await api.patch(`comment/edit/${commentId}`,formData);
            return data;
        } catch (error) {
            console.log("Axios error: ",error);
            throw error;
        }
    },
    deleteVideoComment: async(commentId) =>{
        try {
            const {data} = await api.delete(`comment/delete/${commentId}`);
            return data;
        } catch (error) {
            console.log("Axios error: ",error);
            throw error;
        }
    },
}
export default commentService;