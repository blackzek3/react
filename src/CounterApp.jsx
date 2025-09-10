  import { useState } from 'react';
  
  import PropTypes from 'prop-types';

  export const CounterApp = ({ value }) => {

    const [ counter, setCounter, addCounter ] = useState ( value );

    const handleSubstract = () => setCounter( counter - 1 );
    const handleReset = () => setCounter ( value );
    
    
    const headleAdd = () => {
      // console.log(event)
      setCounter( counter + 1 );
      // setCounter( (c)=> c + 1 );
      
    }


  return (
    <>
    <h1>CounterApp</h1>
    <h2> { counter } </h2>
    <button onClick={ headleAdd }> +1 </button>
    <button onClick={ handleSubstract }> -1 </button> 
    <button onClick={ handleReset }> Reset </button>
     
    </>
         )
};

CounterApp.propTypes = {
    value: PropTypes.number.isRequired
}