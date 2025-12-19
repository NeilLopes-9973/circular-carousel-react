import { useState, useEffect } from 'react'
import { motion, useAnimation } from 'framer-motion'
import { ArrowLeft, Info } from 'lucide-react'
import { getRiskColor, getRiskLabel } from '../data/diseases'

const DiseaseDetail = ({ disease, onBack }) => {
  const [animatedScore, setAnimatedScore] = useState(0)
  const [animatedLifestyle, setAnimatedLifestyle] = useState(0)
  const controls = useAnimation()

  useEffect(() => {
    const scoreTimer = setTimeout(() => {
      let currentScore = 0
      const scoreInterval = setInterval(() => {
        currentScore += 1
        setAnimatedScore(currentScore)
        if (currentScore >= disease.score) {
          clearInterval(scoreInterval)
        }
      }, 20)
    }, 300)

    const lifestyleTimer = setTimeout(() => {
      let currentLifestyle = 0
      const lifestyleInterval = setInterval(() => {
        currentLifestyle += 1
        setAnimatedLifestyle(currentLifestyle)
        if (currentLifestyle >= disease.lifestyleContribution) {
          clearInterval(lifestyleInterval)
        }
      }, 30)
    }, 800)

    return () => {
      clearTimeout(scoreTimer)
      clearTimeout(lifestyleTimer)
    }
  }, [disease])

  const getLifestyleLabel = (value) => {
    if (value <= 20) return 'LOW'
    if (value <= 40) return 'MODERATE'
    if (value <= 60) return 'INCREASED'
    if (value <= 80) return 'HIGH'
    return 'VERY HIGH'
  }

  const getLifestyleColor = (value) => {
    if (value <= 20) return '#4ade80'
    if (value <= 40) return '#fbbf24'
    if (value <= 60) return '#fb923c'
    return '#ef4444'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-green via-medium-green to-dark-green text-white p-6">
      <div className="max-w-md mx-auto">
        <div className="flex items-center mb-6">
          <button
            onClick={onBack}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-2xl font-semibold mb-2">{disease.name}</h1>
          <p className="text-sm text-gray-300 mb-6">{disease.description}</p>

          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="text-4xl">{disease.icon}</span>
                <div>
                  <div className="text-xs text-gray-400 mb-1">Risk Score</div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs px-2 py-1 rounded-full bg-white/10">
                      {getRiskLabel(disease.score)}
                    </span>
                  </div>
                </div>
              </div>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="text-center"
              >
                <motion.div
                  className="text-5xl font-bold"
                  style={{ color: getRiskColor(disease.riskLevel) }}
                >
                  {animatedScore}
                </motion.div>
                <div className="text-sm text-gray-400">/100</div>
              </motion.div>
            </div>

            <div className="h-2 bg-gray-700 rounded-full overflow-hidden mb-2">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: getRiskColor(disease.riskLevel) }}
                initial={{ width: 0 }}
                animate={{ width: `${disease.score}%` }}
                transition={{ duration: 1, delay: 0.3 }}
              />
            </div>

            <div className="flex justify-between text-xs text-gray-400">
              <span>0</span>
              <span>25</span>
              <span>50</span>
              <span>75</span>
              <span>100</span>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-semibold">Lifestyle Contribution</h3>
                <Info size={16} className="text-gray-400" />
              </div>
              <span
                className="text-sm font-semibold"
                style={{ color: getLifestyleColor(animatedLifestyle) }}
              >
                {getLifestyleLabel(animatedLifestyle)}
              </span>
            </div>

            <div className="relative h-3 bg-gradient-to-r from-green-500 via-yellow-500 via-orange-500 to-red-500 rounded-full mb-2">
              <motion.div
                className="absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-white rounded-full shadow-lg border-2 border-gray-800"
                initial={{ left: '0%' }}
                animate={{ left: `${animatedLifestyle}%` }}
                transition={{ duration: 1.5, delay: 0.5 }}
                style={{ marginLeft: '-10px' }}
              />
            </div>

            <div className="flex justify-between text-xs text-gray-400 mb-1">
              <span>LOW</span>
              <span>MODERATE</span>
              <span>INCREASED</span>
              <span>HIGH</span>
              <span>VERY HIGH</span>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Your Health Rank v/s Others</h3>
              <Info size={16} className="text-gray-400" />
            </div>
            <div className="flex items-baseline gap-2">
              <motion.span
                className="text-4xl font-bold"
                style={{ color: getRiskColor(disease.riskLevel) }}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6, type: "spring" }}
              >
                {disease.healthRank}
              </motion.span>
              <span className="text-gray-400">th</span>
            </div>
          </div>

          <motion.div
            className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <h3 className="text-lg font-semibold mb-4">Causes</h3>
            <div className="flex flex-wrap gap-2">
              {disease.causes.map((cause, index) => (
                <motion.span
                  key={index}
                  className="px-3 py-1.5 bg-white/10 rounded-full text-sm"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                >
                  {cause}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            <h3 className="text-lg font-semibold mb-4">Effects</h3>
            <div className="space-y-3">
              {disease.effects.map((effect, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1 + index * 0.1 }}
                >
                  <div className="w-2 h-2 rounded-full bg-red-500"></div>
                  <span className="text-sm">{effect}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
          >
            <h3 className="text-lg font-semibold mb-4">Actionable Insights</h3>
            <div className="flex flex-wrap gap-2">
              {disease.insights.map((insight, index) => (
                <motion.span
                  key={index}
                  className="px-3 py-1.5 bg-emerald-500/20 border border-emerald-500/30 rounded-full text-sm text-emerald-300"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.2 + index * 0.1 }}
                >
                  {insight}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="grid grid-cols-4 gap-4 bg-white/5 backdrop-blur-sm rounded-2xl p-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3 }}
          >
            <button className="flex flex-col items-center gap-2 p-3 hover:bg-white/10 rounded-xl transition-colors">
              <div className="w-10 h-10 bg-emerald-500/20 rounded-full flex items-center justify-center">
                <span className="text-xl">🏠</span>
              </div>
              <span className="text-xs">Home</span>
            </button>
            <button className="flex flex-col items-center gap-2 p-3 hover:bg-white/10 rounded-xl transition-colors">
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                <span className="text-xl">⚡</span>
              </div>
              <span className="text-xs">Super Sync</span>
            </button>
            <button className="flex flex-col items-center gap-2 p-3 hover:bg-white/10 rounded-xl transition-colors">
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                <span className="text-xl">🎁</span>
              </div>
              <span className="text-xs">Super Club</span>
            </button>
            <button className="flex flex-col items-center gap-2 p-3 hover:bg-white/10 rounded-xl transition-colors">
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                <span className="text-xl">📦</span>
              </div>
              <span className="text-xs">Packages</span>
            </button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default DiseaseDetail
