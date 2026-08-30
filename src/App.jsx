import React, { useState } from 'react';
import "./App.css";
function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Counter App</h2>
      <h3>{count}</h3>
      <button onClick={() => setCount(count - 1)}>_</button>
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  );
}

export default App;
