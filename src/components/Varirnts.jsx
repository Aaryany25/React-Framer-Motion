import React from 'react'
import { motion } from "motion/react"

function Varirnts() {
    // How to use Varients
  // creating a varients 
  const varient = {
    visible:{opacity:1,x:500},
    hidden:{opacity:0,x:0}
  }
  //Varients are used when we have to animation multiple things with same animation

  return (
    <div>
      <motion.div 
      variants={varient}
initial="hidden"
animate="visible"
     transition={{duration:3,delay:2}} 
     className="w-60 h-60 bg-amber-500 rounded-2xl p-2">
    
    </motion.div>
    <motion.div 
    variants={varient}
initial="hidden"
animate="visible"
     transition={{duration:3,delay:2}} 
     className="w-60 h-60 bg-red-500 rounded-2xl p-2 mt-2">
    
    </motion.div> 
    </div>
  )
}

export default Varirnts
