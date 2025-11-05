import React from 'react'
import { motion } from "motion/react"
function BasicAnimation() {
  return (
    <div>
           <motion.div 
      initial={{x:0,y:0}} //Starting Position
      animate={{x:500,y:200}} //End Position
           transition={{duration:3,delay:2}} //Duration and Delay
           className="w-60 h-60 bg-amber-500 rounded-2xl p-2">
          
          </motion.div>
    </div>
  )
}

export default BasicAnimation
