import React from 'react'
import { motion } from "motion/react"
function App() {
  return (
    <motion.div animate={{y:500,x:500}} transition={{duration:5}} className="w-[50px] h-[50px] bg-amber-300 m-[2vw]">
    
    </motion.div>
  )
}

export default App
