import React, { useContext } from 'react';
import "./App.css";
import va from "./assets/AI.png";
import { CiMicrophoneOn } from "react-icons/ci";
import { DataContext } from './context/userContext';   // ✅ Correct import

function App() {
  let { speak } = useContext(DataContext);
  return (
    <div className='main'>
      <img src={va} alt="AI logo" id='shipra' />
      <span>I'am Shipra, your Advance Virtual Assistant </span>
      <button onClick={() => speak(" hello")}>
        Click here <CiMicrophoneOn />
      </button>
    </div>
  );
}

export default App;
