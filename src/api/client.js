import axios from "axios"
import { API_PATH } from "../constants"

export const axiosBasedAPI = axios.create({
    baseURL: API_PATH,
    timeout:10000,
})


