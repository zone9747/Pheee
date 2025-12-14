import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

const FloatingCat = ({ delay = 0, x = 0, y = 0, size = 'medium', catType = 'cat-icon' }) => {
  const sizeClasses = {
    small: 'w-8 h-8',
    medium: 'w-12 h-12', 
    large: 'w-16 h-16'
  }

  const catImages = {
    'cat-icon': '/cat-icon.svg',
    'neko': '/neko-svgrepo-com.svg'
  }

  return (
    <motion.div
      className="absolute pointer-events-none opacity-30"
      style={{ left: `${x}%`, top: `${y}%` }}
      animate={{
        y: [-10, 10, -10],
        x: [-5, 5, -5],
        rotate: [-5, 5, -5],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        delay,
        ease: "easeInOut"
      }}
    >
      <motion.img 
        src={catImages[catType]} 
        alt="floating cat" 
        className={`${sizeClasses[size]} drop-shadow-lg`}
        animate={{
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          delay: delay + 1,
          ease: "easeInOut"
        }}
      />
    </motion.div>
  )
}

const FloatingCats = () => {
  const [cats, setCats] = useState([])

  useEffect(() => {
    const catTypes = ['cat-icon', 'neko']
    const catPositions = [
      { x: 10, y: 20, delay: 0, size: 'small', catType: catTypes[Math.floor(Math.random() * catTypes.length)] },
      { x: 85, y: 15, delay: 1, size: 'medium', catType: catTypes[Math.floor(Math.random() * catTypes.length)] },
      { x: 15, y: 70, delay: 2, size: 'large', catType: catTypes[Math.floor(Math.random() * catTypes.length)] },
      { x: 80, y: 75, delay: 1.5, size: 'small', catType: catTypes[Math.floor(Math.random() * catTypes.length)] },
      { x: 50, y: 10, delay: 0.5, size: 'medium', catType: catTypes[Math.floor(Math.random() * catTypes.length)] },
      { x: 5, y: 50, delay: 2.5, size: 'small', catType: catTypes[Math.floor(Math.random() * catTypes.length)] },
      { x: 90, y: 45, delay: 3, size: 'large', catType: catTypes[Math.floor(Math.random() * catTypes.length)] },
      { x: 25, y: 85, delay: 4, size: 'medium', catType: catTypes[Math.floor(Math.random() * catTypes.length)] },
      { x: 70, y: 5, delay: 2.2, size: 'small', catType: catTypes[Math.floor(Math.random() * catTypes.length)] },
      { x: 95, y: 80, delay: 1.8, size: 'medium', catType: catTypes[Math.floor(Math.random() * catTypes.length)] },
    ]
    setCats(catPositions)
  }, [])

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {cats.map((cat, index) => (
        <FloatingCat
          key={index}
          x={cat.x}
          y={cat.y}
          delay={cat.delay}
          size={cat.size}
          catType={cat.catType}
        />
      ))}
    </div>
  )
}

export default FloatingCats