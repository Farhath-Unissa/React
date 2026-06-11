import { useState, useEffect } from "react";

function CharacterStats({ text }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(text.length);
  }, [text]);

  return (
    <div>
      <h3>Characters: {count}</h3>

      {count > 100 && (
        <p className="warning">
          Warning: Character limit exceeded!
        </p>
      )}
    </div>
  );
}

export default CharacterStats;