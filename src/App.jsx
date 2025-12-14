import { Toaster } from 'react-hot-toast'
import { motion } from 'framer-motion'
import GriefanceForm from './components/GriefanceForm'
import FloatingCats from './components/FloatingCats'

function App() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <FloatingCats />

      <div className="relative z-10 container mx-auto px-4 py-4 sm:py-8">
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-6 sm:mb-8"
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 mb-2">
            <motion.h1
              className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold text-pink-600 font-cute leading-tight"
              animate={{
                textShadow: [
                  '0 0 10px rgba(236, 72, 153, 0.3)',
                  '0 0 20px rgba(236, 72, 153, 0.5)',
                  '0 0 10px rgba(236, 72, 153, 0.3)'
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Pheeee Grievances
            </motion.h1>
            <motion.img
              src="/pink-cat-cute-Graphics-5348934-1.png"
              alt="Cute pink cat"
              className="w-16 h-16 xs:w-20 xs:h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 object-contain"
              animate={{
                rotate: [0, 5, -5, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </div>
          <motion.p
            className="text-pink-400 text-base sm:text-lg px-4"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            abbb kyaaa huaaaa??
          </motion.p>
        </motion.div>

        <div className="flex justify-center">
          <GriefanceForm />
        </div>

        {/* Decorative paw prints */}
        <div className="fixed bottom-2 sm:bottom-4 left-2 sm:left-4 text-pink-300 opacity-50">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="text-xl sm:text-2xl"
          >
            🐾
          </motion.div>
        </div>
        <div className="fixed bottom-2 sm:bottom-4 right-2 sm:right-4 text-pink-300 opacity-50">
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="text-xl sm:text-2xl"
          >
            🐾
          </motion.div>
        </div>
      </div>

      <Toaster
        position="top-center"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#fce7f3',
            color: '#be185d',
            borderRadius: '20px',
            border: '2px solid #f9a8d4',
            fontSize: '16px',
            fontWeight: '600',
          },
        }}
      />
    </div>
  )
}

export default App