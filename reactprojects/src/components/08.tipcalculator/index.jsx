
import { useState } from "react";
import './tip.css'

function TipCalculator() {
  const [billAmount, setBillAmount] = useState("");
  const [tipPercentage, setTipPercentage] = useState(10);
  const [splitCount, setSplitCount] = useState(1);
  const [tipAmount, setTipAmount] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  function handleCalculateTip() {
    // Validate inputs
    if (
      billAmount === "" ||
      Number(billAmount) <= 0 ||
      Number(tipPercentage) <= 0 ||
      Number(splitCount) <= 0
    ) {
      setErrorMsg("Please enter valid values for all fields");
      setTipAmount(null);
      return;
    }

    setErrorMsg("");

    // Convert input values into numbers
    const bill = Number(billAmount);
    const tipPercent = Number(tipPercentage);
    const people = Number(splitCount);

    // Calculate tip and total
    const tip = (bill * tipPercent) / 100;
    const totalAmount = bill + tip;

    // Calculate per-person amounts
    const tipAmountPerPerson = tip / people;
    const totalAmountPerPerson = totalAmount / people;

    // Store results
    setTipAmount({
      totalAmount: totalAmount.toFixed(2),
      tipPerPerson: tipAmountPerPerson.toFixed(2),
      totalPerPerson: totalAmountPerPerson.toFixed(2),
    });
  }

  return (
    <div className="tip-calculator">
      <h1>Tip Calculator</h1>

      <div className="input-container">
        <label>Bill Amount:</label>
        <input
          type="number"
          value={billAmount}
          onChange={(event) => setBillAmount(event.target.value)}
          placeholder="Enter bill amount"
          min="0"
        />
      </div>

      <div className="input-container">
        <label>Tip Percentage:</label>
        <input
          type="number"
          value={tipPercentage}
          onChange={(event) => setTipPercentage(event.target.value)}
          min="0"
        />
      </div>

      <div className="input-container">
        <label>Number Of People:</label>
        <input
          type="number"
          value={splitCount}
          onChange={(event) => setSplitCount(event.target.value)}
          min="1"
        />
      </div>

      <button onClick={handleCalculateTip}>
        Calculate Tip
      </button>

      {errorMsg && <p className="error">{errorMsg}</p>}

      {tipAmount && (
        <div className="tip-result-container">
          <p>Total Amount: £{tipAmount.totalAmount}</p>
          <p>Tip Per Person: £{tipAmount.tipPerPerson}</p>
          <p>Total Amount Per Person: £{tipAmount.totalPerPerson}</p>
        </div>
      )}
    </div>
  );
}

export default TipCalculator;
