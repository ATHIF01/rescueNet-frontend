import { base_url } from "./base_url";
import { commonApi } from "./commonApi";

// User APIs
export const registerApi = async (userData) => {
  return await commonApi("POST", `${base_url}/user/register`, userData, "");
};

export const loginApi = async (data) => {
  return await commonApi("POST", `${base_url}/user/login`, data, "");
};

// Disaster Report API (multipart/form-data)
export const reportDisasterApi = async (data) => {
  return await commonApi("POST", `${base_url}/user/report`, data, "multipart/form-data");
};

// blood donation api
export const bloodDonateApi = async (data) => {
  return await commonApi("POST", `${base_url}/user/donation-blood_donation`, data, "multipart/form-data");
};

// supply donation api
export const supplyDonateApi = async (data) => {
  return await commonApi("POST", `${base_url}/user/donation-supply_donation`, data, "multipart/form-data");
};
