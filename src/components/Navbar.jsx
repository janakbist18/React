import React from "react";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { CounterContext } from "../context/CreateContext";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/authSlice";

const Navbar = () => {
  const { count } = useContext(CounterContext);
  const dispatch = useDispatch();

  const { user, isAuthenticated } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div className="border-b border-slate-500 p-4">
      <div className="flex justify-between items-center max-w-6xl mx-auto">
        <div className="text-2xl font-bold">
          <Link to="/">Logo</Link>
        </div>

        <nav>
          <ul className="flex gap-10 text-lg font-semibold items-center">
            <Link to="/">
              <li>Home</li>
            </Link>
            <Link to="/products">
              <li>products</li>
            </Link>
            <Link to="/cart">
              <li>Cart ({count})</li>
            </Link>

            <Link to="/login">
              <li>
                <button>login</button>
              </li>
            </Link>

            {isAuthenticated ? (
              <>
                <li>{user}</li>
                <li>
                  <button onClick={handleLogout}>Logout</button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <button>Login</button>
                </li>

                <li>
                  <button className="border border-slate-600 px-4 py-2 rounded-b-md">
                    Register
                  </button>
                </li>
              </>
            )}
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default Navbar;
