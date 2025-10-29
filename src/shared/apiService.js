import { axiosInstance } from "./axiosInstance";

export const IMG_BASE_URL = import.meta.env.VITE_BASE_URL;

export const apiGet = async (endpoint, params={})=>{
    const response = await axiosInstance.get(endpoint, { params });
    return response.data
}
export const apiPost = async (endpoint, payload={})=>{
    const response = await axiosInstance.post(endpoint, payload);
    return response.data
}
export const apiPut = async (endpoint, payload={})=>{
    const response = await axiosInstance.put(endpoint, payload);
    return response.data
}
export const apiDelete = async (endpoint)=>{
    const response = await axiosInstance.delete(endpoint);
    return response.data
}

export function getNestedValue(obj, path) {
  return path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj);
}