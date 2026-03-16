import React from 'react'
import { testimonialsData, assets } from '../assets/assets'
import { motion } from 'framer-motion'

const Testimonials = () => {
  return (
    <motion.div 
    initial={{ opacity:0.2, y: 100}}
    transition={{ duration:1 }}
    whileInView={{ opacity: 1, y:0 }}
    viewport={{ once: true}}
    className='flex flex-col items-center justify-center my-20 py-12'>
      <h1 className="text-3xl sm:text-4xl font-semibold mb-10">
        What our users say
      </h1>

      <div className="flex flex-wrap justify-center gap-8">
        {testimonialsData.map((item, index) => (
          <div
            key={index}
            className="max-w-sm bg-white shadow-lg rounded-xl p-6"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-14 h-14 rounded-full mx-auto mb-4"
            />

            <h3 className="font-semibold">{item.name}</h3>
            <p className="text-sm text-gray-500 mb-2">{item.role}</p>

            <div className="flex justify-center mb-3">
              {[...Array(item.stars)].map((_, i) => (
                <img
                  key={i}
                  src={assets.rating_star}
                  alt="star"
                  className="w-4"
                />
              ))}
            </div>

            <p className="text-gray-600 text-sm">{item.text}</p>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export default Testimonials
