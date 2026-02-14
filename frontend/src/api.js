import axios from "axios";

// Create axios instance
const api = axios.create({
  baseURL: "https://ai-research-portal.onrender.com/api",
});

// Function to call analyze endpoint
export const analyzeDocument = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

  const response = await api.post("/analyze", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

