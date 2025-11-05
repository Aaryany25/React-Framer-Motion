import React from 'react'
import { motion } from "motion/react"
function KeyFrames() {
  return (
    <div>
      <motion.div 
            animate={{x:[0,500,500,0,0],y:[0,0,300,300,0]}} // For adding KeyFrames in the Animation we put values in aarys[]
                 transition={{duration:3,delay:2}} 
                 className="w-60 h-60 bg-emerald-500 rounded-2xl p-2">
                
                </motion.div>
    </div>
  )
}

export default KeyFrames
