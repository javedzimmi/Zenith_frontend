import axios from "axios"
const api = axios.create({
    baseURL: "http://127.0.0.1:8000",
});

api.interceptors.request.use(
    (config)=>{
        const token=localStorage.getItem("token")
        if(token){
            config.headers.Authorization=`Bearer ${token}`;
        }

        const lang = localStorage.getItem("lang") || "en";
        config.headers["Accept-Language"] = lang;
        
        return config
    },
    (error)=>Promise.reject(error)
)


api.interceptors.response.use((response) => response,
    (error) => {
        if (error.response?.status === 401){
            // localStorage.removeItem("token");
            localStorage.removeItem("token");
            
            localStorage.removeItem("roles");
            localStorage.removeItem("permissions");
            localStorage.removeItem("expires_at");
            // window.location.href = "/account"
        }
        return Promise.reject(error);

    }

)
export default api