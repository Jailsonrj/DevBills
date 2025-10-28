import axios, { type AxiosInstance, type InternalAxiosRequestConfig } from "axios";
import { fireBaseAuth } from "../config/firebase";

export const api: AxiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    timeout: 10000
})

api.interceptors.request.use(
    async (config: InternalAxiosRequestConfig): Promise<InternalAxiosRequestConfig> => {
        const user = fireBaseAuth.currentUser

        if(user){
            try {
                const token = await user.getIdToken()
                config.headers.set("Authorization", `Bearer ${token}`)
            } catch (err) {
                console.error("Erro ao obter token do usuario", err)
            }
        }

        return config
    }
)