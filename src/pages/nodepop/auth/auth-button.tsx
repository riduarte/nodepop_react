import { Link } from "react-router";
import { useAuth } from "./context";
import { logout } from "./service";
import { Button } from "../../../components/button";

export function AuthButton() {
  const { isLogged, onLogout } = useAuth();

  const handleLogoutClick = async () => {
    await logout();
    onLogout();
  };

  return isLogged ? (
    <Button
      onClick={handleLogoutClick}
      $variant="danger"
    >
      Logout
    </Button>
  ) : (
    <Button as={Link} to="/login" $variant="primary">
      Login
    </Button>
  );;
}