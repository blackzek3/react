import PropTypes from "prop-types";

export const FirstApp = ({ title, subtitle, name }) => {
  
  return (
    <>
    <h1>{ title }</h1>
    <p>{ subtitle }</p>
    <p>{ name }</p>
    </>
  )

}

FirstApp.propTypes = {
  title: PropTypes.string,
  subtitle: PropTypes.number,

}
 
// FirstApp.defaultProps = {

// name: 'Neomar Campos',
// subtitle : 123,
// title : 'No hay titulo',

// }
















 {/* <code>{ JSON.stringify (getMessage) }</code> */}



 // const getSaludo = () => {
//   return 4 + 4;

// };

// const newMessage = {
//   message: 'Hola Mundo',
//   title: 'Neomar' 

// };