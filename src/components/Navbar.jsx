import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function Navbar() {
    const navigate = useNavigate();

    const logout = async () => {
        try {
            await api.post("/logout");
        } catch (error) {
            console.error(error);
        }

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");
    };

    return (
        <nav
            style={{
                display: "flex",
                gap: "20px",
                marginBottom: "30px",
            }}
        >
            <Link to="/dashboard">
                Dashboard
            </Link>

            <Link to="/upload">
                Upload Image
            </Link>

            <button onClick={logout}>
                Logout
            </button>
        </nav>
    );
}