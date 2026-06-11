import { useAuth } from "../context/AuthContext";
import { useLocation } from "react-router-dom";

const Dashboard = () => {
    console.log("Dashboard Loaded");
  const auth = useAuth();

  const location = useLocation();

  console.log(location);

  const handleLogout = () => {
    auth.logout();
  };

  return (
    <div>
      <h1>Dashboard</h1>

      <span>
        Welcome {auth.user}
      </span>

      <br />
      <br />

      <button onClick={handleLogout}>
        Sign Out
      </button>
    </div>
  );
};

export default Dashboard;