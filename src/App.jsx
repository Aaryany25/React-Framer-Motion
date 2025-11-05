import React from 'react'
import { motion } from "motion/react"

function App() {
  return (
    <div className='w-full h-screen p-5 bg-black'>
    <motion.div initial={{y:200,x:500,rotate:0}}
    animate={{y:0,x:0,rotate:180}}
     transition={{duration:3,delay:2}} 
     className="w-60 h-60 bg-amber-300 rounded-2xl p-2">
    
    </motion.div>
    </div>
  )
}

export default App
