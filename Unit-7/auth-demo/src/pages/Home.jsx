import { Navigate } from "react-router-dom";

const Home = () => {
  return <Navigate to="/login" />;
};

export default Home;

/*const Home = () => {
  return (
    <div>
      <h1>Home Page</h1>
      <p>Welcome to Auth Demo Application</p>
    </div>
  );
};

export default Home;*/