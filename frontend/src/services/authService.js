import { axiosInstance } from "../lib/axiosAPI";

export async function checkSession(signal) {
  const { data } = await axiosInstance.get("/auth/check", { signal });
  return data.user ?? null;
}

export async function logIn(credentials) {
  const { data } = await axiosInstance.post("/auth/login", credentials);
  return data;
}

export async function signUp(accountDetails) {
  const { data } = await axiosInstance.post("/auth/signup", accountDetails);
  return data;
}

export async function logOut() {
  await axiosInstance.post("/auth/logout");
}
