import axios from "axios";

export const api_instance = axios.create({
    baseURL: "http://localhost:3000", //json-server
    timeout: 1000, 
    headers: { "Content-Type": "application/json" },
});
