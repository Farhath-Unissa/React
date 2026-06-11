import React from 'react';

const App = () => {
  const yourName = "Farhath Unissa";
  const yourAim = "To become a successful Software Developer";
  const funFact = "I am learning React and enjoy creating creative designs.";

  return (
    <div>
      <h1>{yourName}</h1>
      <h2>{yourAim}</h2>
      <p>Welcome to my profile card.</p>
      <p>Fun Fact: {funFact}</p>
    </div>
  );
};

export default App;