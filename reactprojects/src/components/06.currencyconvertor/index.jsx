import { useEffect, useState } from "react";
import './currency.css';

function CurrencyConvertor() {
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");
  const [exchangeRate, setExchangeRate] = useState(null);
  const [convertedAmount, setConvertedAmount] = useState("");

  async function fetchExcangeRate() {
    const apiResponse = await fetch(
      `https://open.er-api.com/v6/latest/${fromCurrency}`,
      {
        method: "GET",
      },
    );

    const result = await apiResponse.json();
    const calculateRate = result?.rates[toCurrency];
    setExchangeRate(calculateRate);

    setConvertedAmount((amount * calculateRate).toFixed(2));

    console.log(result);
  }

  useEffect(() => {
    fetchExcangeRate();
  }, [fromCurrency, toCurrency, amount]);

  function handleAmountChange(event) {
    setAmount(Number(event.target.value));
  }

  function handleFromCurrecnyChange(event) {
    setFromCurrency(event.target.value);
  }

  function handleToCurrencyChange(event) {
    setToCurrency(event.target.value);
  }

  return (
    <div className="currency-convertor">
      <h1>Currency Convertor</h1>
      <div className="input-container">
        <input
          value={amount}
          onChange={handleAmountChange}
          type="number"
          name="amount"
          placeholder="Enter Amount"
        />
        <select value={fromCurrency} onChange={handleFromCurrecnyChange}>
          <option value="USD">USD</option>
          <option value="NPR">NPR</option>
          <option value="EUR">EUR</option>
        </select>
      </div>
      <p>To</p>
      <div className="input-container">
        <input type="text" value={convertedAmount} readOnly />
        <select value={toCurrency} onChange={handleToCurrencyChange}>
          <option value="EUR">EUR</option>
          <option value="USD">USD</option>
          <option value="NPR">NPR</option>
        </select>
      </div>
      <p className="exchange-rate">
        Exchange Rate: 1 {fromCurrency} = {exchangeRate} {toCurrency}
      </p>
    </div>
  );
}

export default CurrencyConvertor;
