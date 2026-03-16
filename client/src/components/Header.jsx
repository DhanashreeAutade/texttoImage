import React from 'react'
import { assets } from '../assets/assets'
import { motion } from "motion/react"
import { AppContext } from '../context/AppContext'
import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'

const Header = () => {

    const {user, setShowLogin} = useContext(AppContext)
    const navigate = useNavigate()

    const onClickHandler = () => {
      if(user){
        navigate('/result')
      }else{
        setShowLogin(true)
      }
    }

    return (
    <motion.div className='flex flex-col justify-center items-center my-20text-center'
    initial={{opacity:0.2, y:100}}
    transition={{duration:1}}
    whileInView={{ opacity:1, y:0}}
    viewport={{ once:true}}
    >

      <motion.div className="text-stone-500 inline-flex items-center gap-2 bg-white px-6 py-1 rounded-full border border-neutral-500"
        initial={{opacity:0, y:-20}}
        transition={{delay: 0.2,duration:0.8}}
        whileInView={{ opacity:1, y:0}}
        >
        <p>Best text to image generator</p>
        <img src={assets.star_icon} alt="star" />
      </motion.div>

      <motion.h1 className="text-4xl max-w-[300px] sm:max-w-[590px] mx-auto mt-10">
        Turn <span className="text-blue-600"
        initial={{ opacity:0 }}
        animate={{ opacity:1 }}
        transition={{ delay: 0.4, duration: 2 }}
        >Words</span>, Into Wonders
      </motion.h1>

      <motion.p className="text-center max-w-xl mx-auto mt-5"
       initial={{opacity:0, y:20}}
       transition={{duration:0.8, delay:0.6}}
       animate={{ opacity:1,y:0 }}
      >Type your ideas, watch them come to life in stunning images instantly.
      </motion.p>

      <motion.button  onClick={onClickHandler}
      className='sm:text-lg text-white bg-black w-auto mt-8 px-12 py-2.5 flex items-center gap-2 rounded-full'
        whileHover={{ scale: 1.05}}
        whileTap={{ scale: 0.95}}
        initial={{ opacity: 0}}
        animate={{ opacity:1}}
        transition={{ default: {duration: 0.5 }, opacity: {delay: 0.8, duration:1 } 
        }}
      >
        Generate Images
        <img className='h-6' src={assets.star_group} alt="" /></motion.button>
      
      <motion.div 
      initial={{ opacity: 1, duration: 1 }}
      animate={{ opacity: 1 }}
      transition={{ delay : 1, duration: 1 }}
      className="flex justify-center mt-16 gap-3 flex-wrap">
        {Array(6).fill('').map((item, index) => (
          <motion.img
            whileHover={{ scale: 1.05, duration:0.1}}
            key={index}
            src={index % 2==0? assets.sample_img_2 : assets.sample_img_1}
            alt="sample"
            width={70}
            className="rounded hover:scale-105 transition-all duration-300 cursor-pointer max-sm:w-10"
          />
        ))}
      </motion.div>
        <motion.p
        animate className='mt-2 text-neutral-600'>Generated images from ImageX</motion.p>
    </motion.div>
  )
}

export default Header
