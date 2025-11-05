import React from 'react'
import Varirnts from './components/Varirnts'
import BasicAnimation from './components/BasicAnimation'
import KeyFrames from './components/KeyFrames'
import DragAnimation from './components/DragAnimation'

function App() {
  
  return (
    <div className='w-full h-screen p-5 bg-black'>
      {/* <KeyFrames/>
       */}
       <DragAnimation/>
    </div>
  )
}

export default App
