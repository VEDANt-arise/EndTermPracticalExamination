
import { useState } from "react";

function SumCalculator() {
  const [n, setN] = useState("");
  const [sum, setSum] = useState(null);

  const calculateSum = () => {
    let total = 0;

    for (let i = 1; i <= Number(n); i++) {
      total += i;
    }

    setSum(total);
  };

  return (
    <div className="container">
      <h2>Sum Calculator</h2>

      <input
        type="number"
        placeholder="Enter value of n"
        value={n}
        onChange={(e) => setN(e.target.value)}
      />

      <button onClick={calculateSum}>
        Calculate Sum
      </button>

      {sum !== null && (
        <h3>
          Sum from 1 to {n} = {sum}
        </h3>
      )}
    </div>
  );
}

export default SumCalculator;