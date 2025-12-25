import axios from "axios";
import Cookies from "js-cookie";

const API_BASE_URL = "http://127.0.0.1:8000/auth";

export const registerUser = async (
  fullName: string,
  email: string,
  password: string
) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/register`, {
      full_name: fullName,
      email,
      password,
    });

    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error) && error.response) {
      throw error.response.data?.detail || "Registration failed";
    }
    throw "An unexpected error occurred";
  }
};

export const loginUser = async (email: string, password: string) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/login`, {
      email,
      password,
    });

    const { access_token } = response.data;
    Cookies.set("token", access_token, { expires: 7 }); // Store token securely

    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error) && error.response) {
      throw error.response.data?.detail || "Login failed";
    }
    throw "An unexpected error occurred";
  }
};

export const logoutUser = () => {
  Cookies.remove("token"); // Remove token on logout
};
