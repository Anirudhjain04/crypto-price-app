import React from 'react'
import "./App.css";
import { useEffect, useState } from 'react'

const App = () => {
  
  const [btc, setBtc] = useState(null);
    const [eth, setEth] = useState(null);

    const getCryptoPrice = async () => {
      try {
        const res = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=usd");
        const data = await res.json();

        setBtc(data.bitcoin.usd);
        setEth(data.ethereum.usd);
      }
      catch (error) {
        console.error("Error fetching crypto prices:", error);
      }
    }

    useEffect(() => {
        getCryptoPrice();
      }, []);
  
  return (
    <div className='container'>
      <h1>Crypto Prices</h1>
    <div className='card'>
      {btc ? (
        <p>Bitcoin: {btc}</p>
      ) : (
        <p>Loading Bitcoin...</p>
      )}

      {eth ? (
        <p>Ethereum: {eth}</p>
      ) : (
        <p>Loading Ethereum...</p>
      )}

      <button onClick={getCryptoPrice}>Refresh prices.</button>
    </div>
    </div>
  )
}

export default App;