import { useCallback, useEffect, useState,useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {

  const [length,setLength] = useState(8)
  const [numberAllowed,setnumberAllowed] = useState(false)
  const[charAllowed,setcharAllowed] = useState(false)
  const [password,setPassword] = useState('')
  const passwordRef = useRef(null)



  const passwordGenerator = useCallback( () => {

    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if(numberAllowed){
      str += "0123456789"
    }

    if(charAllowed){
      str += "!@#$%^&*()_+"
    }

    for(let i=1;i<=length;i++){
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)
    }
    setPassword(pass)

  } , [length,numberAllowed,charAllowed,setPassword])

  useEffect(()=>{
    passwordGenerator()
  },[length,numberAllowed,charAllowed,passwordGenerator])

  const copyToClipboard=useCallback(()=>{
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password)
  },[password])

  return (
    <>
    <div className='w-full max-w-lg mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-amber-50 text-2xl'>
        <h1 className=" text-amber-50 text-center font-bold text-3xl mb-2.5">Password Generator</h1>
        <div className="flex shadow rounded-lg overflow-hidden mb-4">
          <input
          type="text"
          value = {password}
          placeholder='password'
          className = "outline-none w-full px-3 py-1 bg-gray-700 text-amber-50 text-2xl"
          readOnly
          ref={passwordRef}
          />
          <button
          onClick={copyToClipboard}
          className = "outline-none bg-orange-500 text-white px-3 py-0.5 shrink-0 cursor-pointer hover:opacity-85"
          
          >Copy</button>
        </div>
        <div className='flex text-base gap-x-2 '>
          <div className="flex items-center gap-x-2">
          <input
            type="range"
            min={8}
            max={100}
            value = {length}
            onChange={(e)=>{setLength(e.target.value)}}
            />
            <label>Length : {length}</label>
        </div>
        
      <div className="felx items-center gap-x-1">
          <input
        type = "checkbox"
        defaultChecked={numberAllowed}
        id="numberInput"
        onChange={()=>{
          setnumberAllowed((prev)=>!prev);
        }}
        
        />
        <label>Numbers</label>
        </div>

<div className="felx items-center gap-x-1">
          <input
        type = "checkbox"
        defaultChecked={charAllowed}
        id="numberInput"
        onChange={()=>{
          setcharAllowed((prev)=>!prev);
        }}
        
        />
        <label>Characters</label>
        </div>
        
      </div>
     </div>
    </>
  )
}

export default App
