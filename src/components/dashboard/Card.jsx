import React from 'react';
import { motion } from "framer-motion";

const Card = ({title,icon: Icon,number,footerNum,color}) => {
  return (
    <motion.div
			className='overflow-hidden shadow-lg rounded-xl border border-gray-700'
			whileHover={{ y: -5, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)" }}
		>
      <div className="bg-white py-5 px-5 rounded-lg w-full">

        <div className="flex items-start justify-between">
          <h1 className="text-lg font-semibold tracking-wide">{title}</h1>
          <button className="p-3 rounded-lg text-[#f5f5f5] text-2xl" style={{ backgroundColor: color }}>{Icon && <Icon />}</button>
        </div>

        <div>
          <h1 className="text-gray-800 text-4xl font-bold mt-5">{number}</h1>
          <h1 className="text-lg mt-5"><span className="text-violet-400">{footerNum}%</span> than yesterday</h1>
        </div>

      </div>

    </motion.div>

    
  )
}

export default Card