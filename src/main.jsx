import React from "react";
import ReactDOM from 'react-dom/client';
import { HelloWordApp } from "./HelloWordApp";
import { FirstApp } from "./FirstApp";
import { CounterApp } from "./CounterApp";
import './styles.css';



ReactDOM.createRoot( document.getElementById('root') ).render(
    <React.StrictMode>
        <FirstApp 
            
            title =  'Titulo'
            subtitle = 'No hay subtitulo'
            name = 'Nombre'
            
        
        
        
        
        
        />
    </React.StrictMode>
);

// import ReactDOM from 'react-dom/client';
// import { CounterApp } from './CounterApp';
// import { FirstApp } from './FirstApp';


// // import './styles.css'


// // ReactDOM.createRoot( document.getElementById('root') ).render(
// //     <React.StrictMode>
// //         {/* <CounterApp value={ 15 }/> */}
// //         <FirstApp />
// //     </React.StrictMode>
// // );

