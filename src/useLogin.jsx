import { useContext } from "react";
import { LoginContext } from "./LoginContextValue";

export function useLogin() {
  return useContext(LoginContext);
}
