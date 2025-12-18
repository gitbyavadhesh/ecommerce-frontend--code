import {jwtDecode} from "jwt-decode";

export const decodeToken = (token) => {
  try {
    return jwtDecode(token); // { id, isAdmin, iat, exp }
  } catch {
    return null;
  }
};