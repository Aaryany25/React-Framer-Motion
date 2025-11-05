import React from 'react'
import { motion } from "motion/react"
function DragAnimation() {
    return (
        <div>
            <motion.div
                drag
                //DragConstraints are used for Giving Constraints
                dragConstraints={{top:0,left:0,bottom:300,right:500}} 
                //It Will Move only in One Direction
                dragDirectionLock="true"
                className="w-60 h-60 bg-purple-500 rounded-2xl p-2">

            </motion.div>
        </div>
    )
}

export default DragAnimation
