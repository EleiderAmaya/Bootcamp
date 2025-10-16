import './App.css';
import Mensaje from './Mensaje';

const Description = () => {
  return <p> Esta es la app del curso fullstack bootcamp</p>
}



const App = () => {
  return (
    <div className="App">
      <Mensaje color='blue' message='Estamos trabajando'/>
      <Mensaje color='grey' message='En un curso'/>
      <Mensaje color='green ' message='De react'/>
      <Description /> 
    </div>
  )
}

export default App;
