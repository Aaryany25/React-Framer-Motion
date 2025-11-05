import React from 'react'
import { motion } from "motion/react"
function SequencingandStagger() {
 const parentVariant = {
    start: { opacity: 0, y: 100 },
    end: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delayChildren: 2, // delay before child animations start
        staggerChildren: 0.2, // controls child delay
      },
    },
  };

  const childVariant = {
    start: { opacity: 0, y: 20 },
    end: { opacity: 1, y: 0 },
  };


  const arr = [10,20,30,40,50,60]
  return (
    <div className='p-10 h-full bg-blue-600 '>
       <motion.div 
            variants={parentVariant}
        initial="start"
        animate="end"
        transition={{ duration: 3 }}

       >
  {arr.map((elem,idx)=>{
                return  <motion.div 
                key={idx}
       variants={childVariant}
             className="w-40 h-40 bg-amber-500 rounded-2xl p-2 m-3 inline-block text-center">
            <h2>Child{idx+1}</h2>
            </motion.div>
            })}
       </motion.div>
          
    </div>
  )
}

export default SequencingandStagger
