import { useState, useRef, useEffect } from 'react'
import { motion, useAnimation, useMotionValue } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { getRiskColor } from '../data/diseases'

const CircularDiseaseWheel = ({ diseases, onDiseaseClick }) => {
  const [rotation, setRotation] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const controls = useAnimation()
  const constraintsRef = useRef(null)
  const lastAngle = useRef(0)
  const rotationValue = useMotionValue(0)

  const radius = 180
  const centerX = 0
  const centerY = 0
  const totalDiseases = diseases.length
  const angleStep = 360 / totalDiseases

  useEffect(() => {
    if (!isDragging) {
      controls.start({
        rotate: rotation + 360,
        transition: {
          duration: 20,
          ease: "linear",
          repeat: Infinity,
        }
      })
    }
  }, [rotation, isDragging, controls])

  const handleDragStart = () => {
    setIsDragging(true)
    controls.stop()
  }

  const handleDrag = (event, info) => {
    const centerXPos = window.innerWidth / 2
    const centerYPos = window.innerHeight / 2
    
    const x = info.point.x - centerXPos
    const y = info.point.y - centerYPos
    
    let angle = Math.atan2(y, x) * (180 / Math.PI)
    angle = (angle + 360) % 360
    
    const deltaAngle = angle - lastAngle.current
    let adjustedDelta = deltaAngle
    
    if (deltaAngle > 180) {
      adjustedDelta = deltaAngle - 360
    } else if (deltaAngle < -180) {
      adjustedDelta = deltaAngle + 360
    }
    
    setRotation(prev => prev + adjustedDelta)
    lastAngle.current = angle
  }

  const handleDragEnd = () => {
    setIsDragging(false)
    lastAngle.current = 0
  }

  const getDiseasePosition = (index) => {
    const angle = (index * angleStep - rotation) * (Math.PI / 180)
    const x = centerX + radius * Math.cos(angle)
    const y = centerY + radius * Math.sin(angle)
    
    const normalizedAngle = ((index * angleStep - rotation) % 360 + 360) % 360
    const isVisible = normalizedAngle >= 18 && normalizedAngle <= 162
    
    return { x, y, isVisible, angle: normalizedAngle }
  }

  const handleDiseaseClick = (disease) => {
    controls.stop()
    onDiseaseClick(disease)
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-6 left-6 text-white">
        <div className="text-sm opacity-70">7:34</div>
      </div>

      <div className="text-center mb-8 z-10">
        <h1 className="text-2xl font-semibold text-white mb-2">
          Lifestyle Disease Risk Analysis
        </h1>
        <p className="text-sm text-gray-300">Tap the disease to know more</p>
      </div>

      <div 
        ref={constraintsRef}
        className="relative w-full max-w-md aspect-square flex items-center justify-center"
      >
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-emerald-900/20 to-teal-900/20 blur-3xl" />
        
        <motion.div
          className="relative w-full h-full cursor-grab active:cursor-grabbing"
          drag
          dragConstraints={constraintsRef}
          dragElastic={0}
          dragMomentum={false}
          onDragStart={handleDragStart}
          onDrag={handleDrag}
          onDragEnd={handleDragEnd}
          animate={controls}
          style={{ rotate: rotationValue }}
        >
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="-250 -250 500 500"
            style={{ overflow: 'visible' }}
          >
            <defs>
              <path
                id="circlePath"
                d={`M ${radius},0 A ${radius},${radius} 0 1,1 ${-radius},0 A ${radius},${radius} 0 1,1 ${radius},0`}
                fill="none"
              />
            </defs>

            <circle
              cx={centerX}
              cy={centerY}
              r={radius}
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="2"
              strokeDasharray="5,5"
            />

            <text
              className="text-xs fill-white/50"
              textAnchor="middle"
              style={{ fontSize: '12px' }}
            >
              <textPath href="#circlePath" startOffset="25%">
                YOUR METABOLIC RISK SCORE
              </textPath>
            </text>
          </svg>

          {diseases.map((disease, index) => {
            const { x, y, isVisible } = getDiseasePosition(index)
            
            return (
              <motion.div
                key={disease.id}
                className="absolute"
                style={{
                  left: '50%',
                  top: '50%',
                  x: x - 30,
                  y: y - 30,
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: isVisible ? 1 : 0.3,
                  scale: isVisible ? 1 : 0.7,
                }}
                transition={{ duration: 0.3 }}
              >
                <motion.button
                  onClick={() => handleDiseaseClick(disease)}
                  className="relative group"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gray-800 to-gray-900 border-2 flex items-center justify-center shadow-lg"
                    style={{ borderColor: getRiskColor(disease.riskLevel) }}
                  >
                    <span className="text-2xl">{disease.icon}</span>
                  </div>
                  
                  {isVisible && (
                    <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                      <div className="text-xs text-white font-medium">
                        {disease.name}
                      </div>
                      <div className="text-xs font-bold"
                        style={{ color: getRiskColor(disease.riskLevel) }}
                      >
                        {disease.score}/100
                      </div>
                    </div>
                  )}
                </motion.button>
              </motion.div>
            )
          })}

          <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
            <div className="text-6xl font-bold text-white">14</div>
            <div className="text-sm text-gray-400">/100</div>
          </div>
        </motion.div>
      </div>

      <div className="mt-12 flex items-center gap-6 text-xs z-10">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-green-400"></div>
          <span className="text-gray-300">Healthy (0-25)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
          <span className="text-gray-300">Increased Risk (26-50)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-orange-400"></div>
          <span className="text-gray-300">High Risk (51-75)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <span className="text-gray-300">Very High Risk (76-100)</span>
        </div>
      </div>
    </div>
  )
}

export default CircularDiseaseWheel
