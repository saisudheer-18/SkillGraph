import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export const getAllDevelopers = async () => {
  const response = await API.get("/developers");
  return response.data;
};

export const getDeveloperById = async (developerId) => {
  const response = await API.get(`/developers/${developerId}`);
  return response.data;
};

export const getDeveloperSkills = async (developerId) => {
  const response = await API.get(
    `/developers/${developerId}/skills`
  );
  return response.data;
};

export const getDeveloperProjects = async (developerId) => {
  const response = await API.get(
    `/developers/${developerId}/projects`
  );
  return response.data;
};

export const getDeveloperTechnologies = async (developerId) => {
  const response = await API.get(
    `/developers/${developerId}/technologies`
  );
  return response.data;
};

export const getDeveloperRecommendations = async (developerId) => {
  const response = await API.get(
    `/developers/${developerId}/recommendations`
  );
  return response.data;
};

export default API;