import axios, { AxiosRequestConfig } from "axios";
import { API_URL } from "../common/constant";

export const baseConfig: AxiosRequestConfig = {
  baseURL: API_URL,
};
