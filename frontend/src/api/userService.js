import api from "./axios";

const userService = {
    registerUser: async(formData) =>{
        try {
            const {data} = await api.post(`users/register`,formData);
            return data;
        } catch (error) {
            console.log("Axios error: ",error);
            throw error;
        }
    },
    loginUser: async(formData) =>{
        try {
            const {data} = await api.post(`/users/login`,formData);
            // console.log(data);
            return data;
        } catch (error) {
            console.log("Axios error: ",error);
            throw error;
        }
    },
    logoutUser: async() =>{
        try {
            const {data} = await api.post(`/users/logout`);
            return data;
        } catch (error) {
            console.log("Axios error: ",error);
            throw error;
        }
    },
    refreshToken: async() =>{
        try {
            const {data} = await api.post(`/users/refresh-token`);
            return data;
        } catch (error) {
            console.log("Axios error: ",error);
            throw error;
        }
    },
    changePassword: async(formData) =>{
        try {
            const {data} = await api.post(`users/change-password`,formData);
            return data;
        } catch (error) {
            console.log("Axios error: ",error);
            throw error;
        }
    },
    getCurrentUser: async() =>{
        try {
            const {data} = await api.get(`/users/current-user`);
            return data;
        } catch (error) {
            console.log("Axios error: ",error);
            throw error;
        }
    },
    updateAccount: async(formData) =>{
        try {
            const {data} = await api.patch(`/users/update-account`,formData);
            return data;
        } catch (error) {
            console.log("Axios error: ",error);
            throw error;
        }
    },
    updateAvatar: async(formData) =>{
        try {
            const {data} = await api.patch(`/users/avatar`,formData);
            return data;
        } catch (error) {
            console.log("Axios error: ",error);
            throw error;
        }
    },
    getUserChannelProfile: async(username) =>{
        try {
            const {data} = await api.get(`/users/c/${username}`);
            return data;
        } catch (error) {
            console.log("Axios error: ",error);
            throw error;
        }
    },
    getUserHistory: async() =>{
        try {
            const {data} = await api.get(`/users/history`);
            return data;
        } catch (error) {
            console.log("Axios error: ",error);
            throw error;
        }
    },
}

export default userService;