import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Send, Cat } from 'lucide-react'
import { supabase } from '../config/supabase'
import toast from 'react-hot-toast'
import CatLoader from './CatLoader'

const GriefanceForm = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    severity: 'mild'
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const severityOptions = [
    { value: 'mild', label: '😿 Mild Annoyance', color: 'bg-pink-200', emoji: '😿' },
    { value: 'moderate', label: '😾 Moderate Frustration', color: 'bg-pink-300', emoji: '😾' },
    { value: 'severe', label: '🙀 Major Issue', color: 'bg-pink-400', emoji: '🙀' }
  ]

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Insert into Supabase
      const { data, error } = await supabase
        .from('grievances')
        .insert([
          {
            title: formData.title,
            description: formData.description,
            severity: formData.severity,
            created_at: new Date().toISOString()
          }
        ])

      if (error) throw error

      // Trigger Twilio notification via Edge Function
      const { error: notificationError } = await supabase.functions.invoke('send-whatsapp', {
        body: {
          title: formData.title,
          description: formData.description,
          severity: formData.severity
        }
      })

      if (notificationError) {
        console.warn('Notification failed:', notificationError)
        toast.error('Message saved but notification failed 📱')
      } else {
        toast.success('Message sent successfully! 💕')
      }

      setShowSuccess(true)
      setFormData({ title: '', description: '', severity: 'mild' })
      
      setTimeout(() => {
        setShowSuccess(false)
      }, 3000)

    } catch (error) {
      console.error('Error:', error)
      toast.error('Something went wrong 😿')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (showSuccess) {
    return (
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-3xl p-8 cat-shadow max-w-md mx-auto text-center"
      >
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 0.5, repeat: 3 }}
          className="text-6xl mb-4"
        >
          😻
        </motion.div>
        <h2 className="text-2xl font-bold text-pink-600 mb-2">Message Sent!</h2>
        <p className="text-pink-500">Your grievance has been delivered with love 💕</p>
        <motion.div
          className="mt-4"
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 1, repeat: Infinity }}
        >
          <Heart className="w-8 h-8 text-pink-400 mx-auto" />
        </motion.div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-3xl p-4 sm:p-6 md:p-8 cat-shadow max-w-md mx-auto relative overflow-hidden w-full"
    >
      {/* Decorative elements */}
      <div className="absolute top-4 right-4 text-2xl animate-bounce-slow">🐾</div>
      <div className="absolute bottom-4 left-4 text-xl animate-float">💕</div>

      <div className="text-center mb-6">
        <motion.div
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="inline-block text-4xl mb-2"
        >
          😸
        </motion.div>
        <h1 className="text-xl sm:text-2xl font-bold text-pink-600 font-cute">
          Boloo Madam Jiiiiii...............
        </h1>
        <p className="text-pink-400 text-xs sm:text-sm mt-1">I'm here to listen ehehehe</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
        <div>
          <label className="block text-pink-600 font-semibold mb-2">
            What's the issue? 🤔
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full p-2 sm:p-3 border-2 border-pink-200 rounded-2xl focus:border-pink-400 focus:outline-none transition-colors text-sm sm:text-base"
            placeholder="e.g., Chumma Bore adikunu...(tirich adikk)"
            required
          />
        </div>

        <div>
          <label className="block text-pink-600 font-semibold mb-2">
            Tell me more about it 📝
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full p-2 sm:p-3 border-2 border-pink-200 rounded-2xl focus:border-pink-400 focus:outline-none transition-colors resize-none h-20 sm:h-24 text-sm sm:text-base"
            placeholder="Describe what happened and how it made phee feel..."
            required
          />
        </div>

        <div>
          <label className="block text-pink-600 font-semibold mb-3">
            How upset are you? 😿
          </label>
          <div className="space-y-2">
            {severityOptions.map((option) => (
              <motion.label
                key={option.value}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`flex items-center p-2 sm:p-3 rounded-2xl cursor-pointer transition-all ${
                  formData.severity === option.value
                    ? `${option.color} border-2 border-pink-400`
                    : 'bg-pink-50 border-2 border-transparent hover:bg-pink-100'
                }`}
              >
                <input
                  type="radio"
                  name="severity"
                  value={option.value}
                  checked={formData.severity === option.value}
                  onChange={(e) => setFormData({ ...formData, severity: e.target.value })}
                  className="sr-only"
                />
                <span className="text-xl sm:text-2xl mr-2 sm:mr-3">{option.emoji}</span>
                <span className="text-pink-700 font-medium text-sm sm:text-base">{option.label}</span>
              </motion.label>
            ))}
          </div>
        </div>

        <AnimatePresence>
          {isSubmitting ? (
            <CatLoader />
          ) : (
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-gradient-to-r from-pink-400 to-pink-500 text-white font-bold py-3 sm:py-4 px-4 sm:px-6 rounded-2xl cat-shadow hover:from-pink-500 hover:to-pink-600 transition-all duration-300 flex items-center justify-center space-x-2 text-sm sm:text-base"
            >
              <Send className="w-5 h-5" />
              <span>Send My Grievance 💕</span>
            </motion.button>
          )}
        </AnimatePresence>
      </form>
    </motion.div>
  )
}

export default GriefanceForm