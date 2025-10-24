import { useState } from 'react'
import './App.css'
import {Starter} from '../components/starter.jsx'
import { CoreConcepts } from '../components/coreConcepts.jsx' 
import { Installation } from '../components/installation.jsx'
function App() {
  const [active, setActive] = useState(null);
 
  const buttonNames = ["Starter", "Core Concepts", "Installation"];

  const view={
    "Starter": <Starter />,
    "Core Concepts": <CoreConcepts />,
    "Installation": <Installation />
  };

  return (
    <div className="min-h-screen w-full bg-red-500" >

      <h1 className='text-[clamp(2rem,3vw,2.5rem)] flex justify-center'>Welcome to Tailwind CSS </h1>
      <div className='flex justify-center gap-4 mt-4'>
            {buttonNames.map((name) => (
            <div key={name}>
            <button onClick={() => setActive(name)}
            aria-pressed={active === name}
            className={`bg-blue-500 text-white font-bold py-2 px-4 rounded hover:bg-green-500 hover:cursor-pointer 
              ${name === "Starter" ? 'bg-green-500' : name === "Core Concepts" ? 'bg-orange-500' : 'bg-pink-500' }`}
            >{name}
            </button>
        </div>
      
      ))}
      </div>
      <div className='mt-4'>
        {active && view[active]}
      </div>

  </div>
  )
}

export default App
