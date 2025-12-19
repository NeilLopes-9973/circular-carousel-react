import { getRiskColor } from '../data/diseases';

export default function DiseaseIcon({ disease, onClick, isVisible, style }) {
  return (
    <div
      className="disease-icon"
      style={style}
      onClick={onClick}
    >
      <button
        className="relative group cursor-pointer"
      >
        <div 
          className="w-16 h-16 rounded-full bg-gradient-to-br from-gray-800 to-gray-900 border-2 flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
          style={{ borderColor: getRiskColor(disease.riskLevel) }}
        >
          <span className="text-2xl">{disease.icon}</span>
        </div>
        
        {isVisible && (
          <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
            <div className="text-xs text-white font-medium">
              {disease.name}
            </div>
            <div 
              className="text-xs font-bold"
              style={{ color: getRiskColor(disease.riskLevel) }}
            >
              {disease.score}/100
            </div>
          </div>
        )}
      </button>
    </div>
  );
}
