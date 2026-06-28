import { useLogin } from "./LoginContext";

function LoginButton() {
  const { isLoggedIn, login, logout } = useLogin();
  const label = isLoggedIn ? "ログアウト" : "ログイン";
  const handleClick = isLoggedIn ? logout : login;
  return <button onClick={handleClick}>{label}</button>;
}

export default LoginButton;
