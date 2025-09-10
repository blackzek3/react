import { render } from "@testing-library/react";
import { FirstApp } from "../src/FirstApp";

describe('Pruebas FirstApp', () => {  

    test('debe hacer match con el snapshot', () => {  
        const title = 'Hola, soy Neomar';
        render ( <FirstApp title={ title }/> )



    });



});