import "./Header.css";
import ShoppingBasketIcon from '@mui/icons-material/ShoppingBasket';
import StorefrontIcon from '@mui/icons-material/Storefront';
import SearchIcon from '@mui/icons-material/Search';
import { Link } from "react-router-dom";
import { useStateValue } from "./StateProvider";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./Firebase";
import { useEffect, useState } from "react";

function Header() {
  const [{ basket }] = useStateValue();
  const [user, setUser] = useState(null);

  useEffect(() => {
    onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
  }, []);

  return (
    <div className="header">
      <Link to="/" style={{ textDecoration: "none" }}>
        <div className="header__logo">
          <StorefrontIcon className="header__logoImage" fontSize="large" />
          <h2 className="header__logoTitle">Amazon Clone</h2>
        </div>
      </Link>

      <div className="header__search">
        <input type="text" className="header__searchInput" />
        <SearchIcon className="header__searchIcon" />
      </div>

      <div className="header__nav">

        {/* 🔹 Show Login + Signup -> when no user */}
        {!user && (
          <>
            {/* Login */}
            <Link to="/login" style={{ textDecoration: "none" }}>
              <div className="nav__item">
                <span className="nav__itemLineOne">Hello Guest</span>
                <span className="nav__itemLineTwo">Log In</span>
              </div>
            </Link>

            {/* Signup */}
            <Link to="/signup" style={{ textDecoration: "none" }}>
              <div className="nav__item">
                <span className="nav__itemLineOne">New Here?</span>
                <span className="nav__itemLineTwo">Sign Up</span>
              </div>
            </Link>
          </>
        )}

        {/* 🔹 When user is LOGGED IN */}
        {user && (
          <div
            className="nav__item"
            onClick={() => auth.signOut()}
            style={{ cursor: "pointer" }}
          >
            <span className="nav__itemLineOne">
              Hello {user.email.split("@")[0]}
            </span>
            <span className="nav__itemLineTwo">Logout</span>
          </div>
        )}

        <Link to="/checkout" style={{ textDecoration: "none" }}>
          <div className="nav__itemBasket">
            <ShoppingBasketIcon />
            <span className="nav__itemLineTwo nav__basketCount">
              {basket.length}
            </span>
          </div>
        </Link>

      </div>
    </div>
  );
}

export default Header;
