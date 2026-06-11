import { useState } from "react";

function Post(props) {
  const [likes, setLikes] = useState(0);

  function handleLikes() {
    setLikes(likes + 1);
    console.log(likes + 1);
  }

  return (
    <div>
      <img
        src={props.image}
        alt={props.name}
        width="250"
      />

      <p>{props.name}</p>

      <button onClick={handleLikes}>
        Likes {likes}
      </button>
    </div>
  );
}

export default Post;