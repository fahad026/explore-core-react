import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      
      <h1>Vite + React</h1>
      
      <Student></Student>
      <Student></Student>
      <Person></Person>
      <Developer name="mojumder" tech="JS"></Developer>

      <Developer name="saan" tech="Python"></Developer>
      <Developer name="sabana" tech="C++"></Developer>
      <Customer product="Laptop" prize="10k" name="Ryean Ahmed"></Customer>
      <Customer product="Mobile" prize="10k" name="SRk"></Customer>
      <Customer product="Fridge" prize="10k" name="JKR"></Customer>
      <Player name="tamim" runs="5000"></Player>
      <Player name="mushi" runs="5"></Player>
      <Salami event="Rojar EID" amount="400"></Salami>
      <Salami event="Qurbanir EID"></Salami>
      <Salami event="pass EID" amount="600"></Salami>
    </>
  )
}

function Developer(props){
  // console.log(props);
  return(
    <div style={{
      border:"2px solid green",
      borderRadius:"20px"
    }}>
      <h3>Developer: {props.name} </h3>
      <p>Technology: {props.tech} </p>

    </div>
  )
}

function Salami({event,amount="dey ni kisui, karon halay kipta"}){
  return(
    <div className='student'>
      <p>salami for: {event}</p>
      <p>Amount: {amount}</p>
    </div>
    
  )
}
// const {name,tech} = {name: 'tamim', runs: '5000'}

function Player({name,runs}){
  
  return(
    <div className='student'>
      <h3>Name: {name} </h3>
      <p>Runs: {runs} </p>
    </div>
  )
}

// const{name,tech} = {name: 'mojumder', tech: 'JS'} 


function Customer(props){
  return(
    <div style={{
      border:"2px solid salmon",
      borderRadius:"20px",
      margin:"10px",
      padding:"10px"
    }}>
      <h2>Customer Name: {props.name} </h2>
      <h2>buyer: {props.product}</h2>
      <h3>Prize: {props.prize}</h3>
    </div>
  )
}


function Person(){
  const age=26
  const name="fahad";

  const personStyle = {
    color:'red', 
    
    
  }

  return(
    <p id='' title='tooltip' style={personStyle}>I am a person.and my name is {name} and i am {age} </p>
  )
}

function Student(){
  return(
    <div className='student'>
      <p>Name: </p>
      <p>Dept: </p>
    </div>
  )
}

export default App
