import {
  Navbar as NavbarHeroUi,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  Button,
} from "@heroui/react";
import { useContext } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../../Context/AuthContext";

export default function Navbar() {
  const { token , saveToken} = useContext(AuthContext);
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("token");
    saveToken(null);
    navigate("/login");
  }

  return (
    <NavbarHeroUi
      position="static"
      className="fixed w-full bg-linear-to-b from-[#071021] to-[#081428] border-b border-white/5 backdrop-blur-md"
    >
      <NavbarBrand>
        <p className="font-bold text-white text-lg">Notes</p>
      </NavbarBrand>
      {token && (
        <NavbarContent className="hidden sm:flex gap-6" justify="center">
        <NavbarItem isActive>
          <Link
            aria-current="page"
            to="/"
            className="text-white hover:text-purple-300 transition"
          >
            Home
          </Link>
        </NavbarItem>
      </NavbarContent>
      )}
      <NavbarContent justify="end">
        {token ? (
          <NavbarItem>
            <Button
              color="danger"
              variant="flat"
              onClick={handleLogout}
              className="px-4 py-2 rounded-md text-sm font-medium"
            >
              Logout
            </Button>
          </NavbarItem>
        ) : (
          <>
            <NavbarItem>
              <Link
                to="/login"
                className="text-white hover:text-purple-300 transition"
              >
                Login
              </Link>
            </NavbarItem>
            <NavbarItem>
              <Button
                as={Link}
                color="primary"
                to="/register"
                variant="flat"
                className="px-4 py-2 rounded-md text-sm font-medium"
              >
                Sign Up
              </Button>
            </NavbarItem>
          </>
        )}
      </NavbarContent>
    </NavbarHeroUi>
  );
}
