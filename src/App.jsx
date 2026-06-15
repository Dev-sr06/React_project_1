import React, { useEffect, useState,useRef, useContext, Children } from 'react'
import './App.css'
import {BrowserRouter,Routes,Route, Link,useNavigate} from "react-router-dom";

const bulb_context=React.createContext();

function Bulb_provider({children}){
      
      const [bulbon,setbulbon]=useState(true);

      return <bulb_context.Provider value={{bulbon:bulbon,setbulbon:setbulbon}}>
            {children}
      </bulb_context.Provider>
}

function App() {
     

     return  <>

      <Bulb_provider>
         <Bulb_state/>
         <Toggle_bulb/>
      </Bulb_provider>
          
      
     </>
       
}

function Bulb_state(){
    const {bulbon}=useContext(bulb_context);

      return <div>
          {bulbon ? "bulbon":"bulboff"};
      </div>
     
}

function Toggle_bulb(){
     const {setbulbon}=useContext(bulb_context);

     function toggle(){
           setbulbon(bulbon=>!bulbon);
     }

     return <div>
          <button onClick={toggle}>TOggle</button>
     </div>
}


export default App;

