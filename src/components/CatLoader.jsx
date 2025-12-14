import { motion } from 'framer-motion'

const CatLoader = () => {
  return (
    <div className="flex flex-col items-center justify-center p-8">
      <motion.div
        className="relative"
        animate={{
          rotate: [0, 10, -10, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        {/* Cat face */}
        <div className="w-20 h-20 bg-gradient-to-br from-pink-200 to-pink-300 rounded-full relative cat-shadow">
          {/* Ears */}
          <div className="absolute -top-3 left-3 w-6 h-6 bg-pink-300 rounded-full transform rotate-45"></div>
          <div className="absolute -top-3 right-3 w-6 h-6 bg-pink-300 rounded-full transform rotate-45"></div>
          <div className="absolute -top-2 left-4 w-3 h-3 bg-pink-400 rounded-full transform rotate-45"></div>
          <div className="absolute -top-2 right-4 w-3 h-3 bg-pink-400 rounded-full transform rotate-45"></div>
          
          {/* Eyes */}
          <motion.div 
            className="absolute top-6 left-4 w-2 h-2 bg-cat-brown rounded-full"
            animate={{ scaleY: [1, 0.1, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          <motion.div 
            className="absolute top-6 right-4 w-2 h-2 bg-cat-brown rounded-full"
            animate={{ scaleY: [1, 0.1, 1] }}
            transition={{ duration: 3, repeat: Infinity, delay: 0.1 }}
          />
          
          {/* Nose */}
          <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-1.5 h-1 bg-pink-500 rounded-full"></div>
          
          {/* Mouth */}
          <div className="absolute top-9 left-1/2 transform -translate-x-1/2">
            <div className="w-3 h-1 border-b-2 border-cat-brown rounded-full"></div>
          </div>
          
          {/* Whiskers */}
          <div className="absolute top-7 left-1 w-4 h-0.5 bg-cat-brown rounded-full transform -rotate-12"></div>
          <div className="absolute top-8 left-0 w-4 h-0.5 bg-cat-brown rounded-full"></div>
          <div className="absolute top-7 right-1 w-4 h-0.5 bg-cat-brown rounded-full transform rotate-12"></div>
          <div className="absolute top-8 right-0 w-4 h-0.5 bg-cat-brown rounded-full"></div>
        </div>
      </motion.div>
      
      <motion.p 
        className="mt-4 text-pink-600 font-cute text-lg"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        Sending your message... 🐾
      </motion.p>
    </div>
  )
}

export default CatLoader