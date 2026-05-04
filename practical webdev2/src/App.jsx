import React, { useState, useEffect } from "react";
import MovieProvider from "./components/MovieContext";
import MovieComponent from "./components/MovieComponent";

function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Component Mounted");
  }, []);

  return (
    <MovieProvider>
      <div>
        {/* Counter UI */}
        <h2>Count: {count}</h2>
        <button onClick={() => setCount(count + 1)}>Increase</button>

        {/* Movie Component */}
        <MovieComponent />
      </div>
    </MovieProvider>
  );
}

export default App;