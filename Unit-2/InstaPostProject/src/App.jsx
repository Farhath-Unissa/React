import Post from "./components/Post";
import image1 from "./images/board1.png";
import image2 from "./images/image2.jpg";
import image3 from "./images/image3.jfif";
import "./App.css";

function App() {
  return (
    <div className="posts">
      <h1>Mini Image Feed</h1>

      <Post image={image1} name="md.arhan" />
      <Post image={image2} name="rohan" />
      <Post image={image3} name="itz_omais" />
    </div>
  );
}

export default App;