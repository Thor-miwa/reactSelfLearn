import { useState } from "react";

function Parent() {
  const [count, setCount] = useState(0);

  return (
    <>
      <CounterDisplay count={count} />
      <CounterControls count={count} setCount={setCount} />
    </>
  );
}

function CounterDisplay({ count }) {
  return <p>Count: {count}</p>;
}

function CounterControls({ count, setCount }) {
  return <button onClick={() => setCount(count + 1)}>Increase</button>;
}

export default Parent;