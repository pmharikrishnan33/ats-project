import axios from "axios";

export const analyzeATS = async (jobDescription, resumeFiles) => {
  const formData = new FormData();

  formData.append("jobDescription", jobDescription);

  resumeFiles.forEach(file => {
    formData.append("resumes", file);
  });

  return axios.post(
    "http://localhost:5000/api/ats/analyze",
    formData,
    { headers: { "Content-Type": "multipart/form-data" } }
  );
};
