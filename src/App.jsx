import { useState } from 'react';
import Header from './components/Header/Header';
import Home from './components/Home/Home';
import Shipment from './components/Shipment/Shipment';
import './App.css';

function App() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>count value: {count}</p>
      <Header count={count} setCount={setCount}></Header>
      <Home count={count}></Home>
      <Shipment></Shipment>
    </div>
  )
}

export default App
