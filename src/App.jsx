import React, { useState, useEffect, useRef } from "react";
import Nav from './Nav'
import Formnew from './Formnew';
import Graph from './Graph';
import Slider from './slider';
import Bluemenu from "./Bluemenu";
import 'bootstrap/dist/css/bootstrap.min.css';



function App() {

  const [userName, setUserName] = useState("");
  const [isFormnewVisible, setIsFormnewVisible] = useState(false);
  
  
    const toggleFormnew = () => {
      setIsFormnewVisible((prev) => !prev); 
    };

     
  
  return (
    <>
        <Nav  userName={userName}  toggleFormnew={toggleFormnew} />
        {isFormnewVisible && <Formnew setUserName={setUserName}/>}
        <Slider />
      
      
      
    </>
  )
}

export default App;
