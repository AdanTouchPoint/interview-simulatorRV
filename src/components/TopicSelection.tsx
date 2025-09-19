'use client';

import React, { useState, useEffect } from 'react';

interface TopicSelectionProps {
  onTopicSelect: (topic: string) => void;
  // Agregaremos la lógica para el loader y la llamada a la API aquí
}

const topics = [
  { value: 'liderazgo', icon: '👑', title: 'Liderazgo', description: 'Gestión de equipos y toma de decisiones' },
  { value: 'rse_sustentabilidad', icon: '🌱', title: 'RSE y Sustentabilidad', description: 'Responsabilidad social y ambiental' },
  { value: 'innovacion', icon: '💡', title: 'Innovación', description: 'Creatividad y mejora continua' },
  { value: 'recursos_humanos', icon: '👥', title: 'Recursos Humanos', description: 'Gestión del talento y desarrollo' },
  { value: 'asuntos_publicos', icon: '🏛️', title: 'Asuntos Públicos y Corporativos', description: 'Relaciones institucionales y comunicación' },
  { value: 'mi_empresa', icon: '🏢', title: 'Mi Empresa', description: 'Conocimiento del negocio y estrategia' },
];

const TopicSelection: React.FC<TopicSelectionProps> = ({ onTopicSelect }) => {
  const [selectedTopic, setSelectedTopic] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState('Selecciona un área de enfoque');

  const handleTopicChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedTopic(e.target.value);
    // Aquí se haría la llamada a requestInterviewQuestions en el futuro
  };

  const handleSubmit = () => {
    if (selectedTopic) {
      onTopicSelect(selectedTopic);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">Selecciona 1 Área de Enfoque</h2>
      <p className="text-gray-600 mb-8 text-center">Elige el tema principal sobre el que te gustaría ser evaluado en tu entrevista</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {topics.map(topic => (
          <label key={topic.value} className="topic-option cursor-pointer">
            <input 
              type="radio" 
              name="topic" 
              className="hidden topic-radio" 
              value={topic.value} 
              checked={selectedTopic === topic.value}
              onChange={handleTopicChange}
            />
            <div className={`border-2 rounded-xl p-4 hover:border-blue-400 transition-colors ${
              selectedTopic === topic.value 
              ? 'border-blue-500 bg-blue-50' 
              : 'border-gray-200'
            }`}>
              <div className="flex items-center">
                <span className="text-2xl mr-3">{topic.icon}</span>
                <div>
                  <h3 className="font-semibold text-gray-800">{topic.title}</h3>
                  <p className="text-sm text-gray-600">{topic.description}</p>
                </div>
              </div>
            </div>
          </label>
        ))}
      </div>

      <div className="text-center">
        <p className="text-sm text-gray-500 mb-4">{statusMessage}</p>
        <button 
          id="startInterview" 
          onClick={handleSubmit}
          className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={!selectedTopic || isLoading}
        >
          {isLoading ? 'Cargando...' : 'Comenzar Entrevista'}
        </button>
      </div>
    </div>
  );
};

export default TopicSelection;