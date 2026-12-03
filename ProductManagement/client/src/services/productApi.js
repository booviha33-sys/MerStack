
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5001/api/products",
});

export const getProducts = () => API.get("/");
export const getProductById = (id) => API.get(`/${id}`);

export const createProduct = (data) => API.post("/", data);
export const updateProduct = (id, data) => API.put(`/${id}`, data);
export const removeProduct = (id) => API.delete(`/${id}`);

// Upload product image to Cloudinary through backend
export const uploadProductImage = (id, imageFile) => {
  const formData = new FormData();
  formData.append("image", imageFile);

  return API.post(`/${id}/upload`, formData);
};
