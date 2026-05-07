import { extractAxiosErrorMessage } from '../pages/utils/error';
import axios from './axiosInstance';

export interface UserInfo {
  name: string;
  email: string;
  is_verified: boolean;
  is_admin: boolean;
  is_guest: boolean;
}

interface AuthMessageResponse {
  message?: string;
}

const verifyEmailRequests = new Map<string, Promise<AuthMessageResponse>>();

export async function loginUser(email: string, password: string) {
  try {
    const response = await axios.post('/user/login', { email, password });
    return response.data;
  } catch (err) {
    throw new Error(extractAxiosErrorMessage(err));
  }
}

export async function registerUser(name: string, email: string, password: string) {
  try {
    const response = await axios.post('/user/register', { name, email, password });
    return response.data;
  } catch (err) {
    throw new Error(extractAxiosErrorMessage(err));
  }
}

export async function logoutUser() {
  try {
    const response = await axios.post('/user/logout');
    return response.data;
  } catch (err) {
    throw new Error(extractAxiosErrorMessage(err));
  }
}

export async function getUserInfo(): Promise<UserInfo> {
  try {
    const response = await axios.get<UserInfo>('/user/info');
    return response.data;
  } catch (err) {
    throw new Error(extractAxiosErrorMessage(err));
  }
}

export async function refreshSession() {
  try {
    const response = await axios.post('/user/refresh');
    return response.data;
  } catch (err) {
    throw new Error(extractAxiosErrorMessage(err));
  }
}

export async function requestPasswordReset(email: string) {
  try {
    const response = await axios.post('/user/request-password-reset', { email });
    return response.data;
  } catch (err) {
    throw new Error(extractAxiosErrorMessage(err));
  }
}

export async function resendVerification(email: string) {
  try {
    const response = await axios.post('/user/resend-verification', { email });
    return response.data;
  } catch (err) {
    throw new Error(extractAxiosErrorMessage(err));
  }
}

export async function resetPassword(token: string, newPassword: string) {
  try {
    const response = await axios.post('/user/reset-password', { token, newPassword });
    return response.data;
  } catch (err) {
    throw new Error(extractAxiosErrorMessage(err));
  }
}

export async function verifyEmail(token: string): Promise<AuthMessageResponse> {
  const existingRequest = verifyEmailRequests.get(token);
  if (existingRequest) return existingRequest;

  const request = (async () => {
  try {
    const response = await axios.get(`/user/verify-email?token=${encodeURIComponent(token)}`);
    return response.data;
  } catch (err) {
    throw new Error(extractAxiosErrorMessage(err));
  } finally {
    verifyEmailRequests.delete(token);
  }
  })();

  verifyEmailRequests.set(token, request);
  return request;
}

export async function loginGuest(name: string, groupCode: string) {
  try {
    const response = await axios.post('/user/guest-login', { name, groupCode });
    return response.data;
  } catch (err) {
    throw new Error(extractAxiosErrorMessage(err));
  }
}

export async function checkGuestRestore(): Promise<{ valid: boolean; name?: string }> {
  try {
    const response = await axios.post('/user/guest-restore-check');
    return response.data;
  } catch (err) {
    throw new Error(extractAxiosErrorMessage(err));
  }
}

export async function restoreGuestSession(): Promise<void> {
  try {
    const response = await axios.post('/user/guest-restore');
    return response.data;
  } catch (err) {
    throw new Error(extractAxiosErrorMessage(err));
  }
}


