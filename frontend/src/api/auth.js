import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000/api";

export const loginUser = async (email, password) => {
  return await axios.post(`${BASE_URL}/login/`, {
    email,
    password,
  });
};

export const registerUser = async (email, password) => {
  return await axios.post(`${BASE_URL}/register/`, {
    email,
    password,
  });
};