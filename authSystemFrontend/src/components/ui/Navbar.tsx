import { NavLink, useNavigate } from "react-router"
import { Button } from "./button"
import { LogOut } from "lucide-react"
import useAuth from "@/auth/store";

function Navbar() {
  const checkLogin = useAuth((state) => state.checkLogin);
  const user= useAuth((state) => state.user);
  const logout = useAuth((state) => state.logout);
  const isLoggedIn = checkLogin();
  const navigate= useNavigate();
  // const handleLogout = () => {
  //   logout(false);
  //   window.location.href = "/login";
  // };
  return (
    <nav className="h-11 border-b border-border bg-background text-foreground">
      <div className="mx-auto flex h-full max-w-full items-center justify-between px-3">
        <div className="flex items-center gap-2">
          <span className="h-4 w-4 rounded-full bg-gradient-to-br from-foreground to-muted-foreground opacity-80" />
          <NavLink to={isLoggedIn ? "/dashboard" : "/"} className="text-sm font-medium">
              <span className="text-sm font-medium">Auth App</span>
          </NavLink>
        </div>

        <Button
          type="button"
          aria-label="Settings"
          variant="ghost"
          size="icon-xs"
          className="text-muted-foreground hover:bg-transparent hover:text-foreground"
        >
          ⚙
        </Button>

        <div className="flex items-center gap-2">
          {isLoggedIn ? (
            <>
              <NavLink to="/dashboard/profile" className="text-sm font-medium">
                {user?.name || 'User'}
              </NavLink>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-7 px-3 text-xs"
                onClick={()=>{
                  logout(false);
                  navigate("/");
                }}
              >
                <LogOut className="size-3 mr-1" />
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button
                asChild
                variant="outline"
                size="sm"
                className="h-7 px-3 text-xs"
              >
                <NavLink to="/">Home</NavLink>
              </Button>

              <Button
                asChild
                variant="outline"
                size="sm"
                className="h-7 px-3 text-xs"
              >
                <NavLink to="/login">Login</NavLink>
              </Button>

              <Button
                asChild
                variant="outline"
                size="sm"
                className="h-7 px-3 text-xs"
              >
                <NavLink to="/signup">Register</NavLink>
              </Button>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
