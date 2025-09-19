'use client';

import React, { useEffect, useMemo } from 'react';

// --- Lógica de Evaluación (movida desde main.js) ---
function evaluateAnswer(answer: string): number {
  if (!answer || answer.trim().length === 0) return 0;
  let score = 2;
  if (answer.length > 100) score += 2;
  if (answer.length > 200) score += 1;
  const goodKeywords = ['ejemplo', 'situación', 'resultado', 'aprendí', 'logré', 'implementé', 'mejoré'];
  const keywordCount = goodKeywords.filter(keyword => answer.toLowerCase().includes(keyword)).length;
  score += Math.min(keywordCount * 1, 3);
  if (/\d+/.test(answer)) score += 1;
  if (answer.includes('%') || answer.includes('$')) score += 1;
  return Math.min(score, 10);
}

function getScoreCategory(total: number): string {
  if (total >= 25) return 'Excelente - Candidato muy fuerte';
  if (total >= 20) return 'Bueno - Candidato sólido';
  if (total >= 15) return 'Regular - Necesita mejorar';
  return 'Deficiente - Requiere mucha práctica';
}

function generateRecommendations(totalScore: number, answers: string[]): string[] {
  const recs: string[] = [];
  if (totalScore < 15) {
    recs.push('Practica estructurar tus respuestas usando el método STAR (Situación, Tarea, Acción, Resultado)');
    recs.push('Prepara ejemplos específicos de tu experiencia laboral antes de la entrevista');
  }
  if (answers.some(answer => answer.length < 100)) {
    recs.push('Desarrolla más tus respuestas con detalles específicos y ejemplos concretos');
  }
  if (!answers.some(answer => /\d+/.test(answer))) {
    recs.push('Incluye métricas y números cuando sea posible para cuantificar tus logros');
  }
  recs.push('Practica en voz alta para mejorar tu fluidez y confianza');
  recs.push('Investiga sobre la empresa y el puesto antes de la entrevista real');
  return recs;
}

// --- Componente ---
interface ResultsScreenProps {
  interviewData: {
    answers: string[];
    questionTimes: number[];
    totalTime: number;
  };
  onRestart: () => void;
}

const ResultsScreen: React.FC<ResultsScreenProps> = ({ interviewData, onRestart }) => {
  const { answers, totalTime } = interviewData;

  const totalScore = useMemo(() => answers.reduce((acc, answer) => acc + evaluateAnswer(answer), 0), [answers]);
  const scoreCategory = useMemo(() => getScoreCategory(totalScore), [totalScore]);
  const recommendations = useMemo(() => generateRecommendations(totalScore, answers), [totalScore, answers]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">¡Entrevista Completada! 🎉</h2>
        <p className="text-gray-600 mb-4">Aquí está tu evaluación preliminar</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6">
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">{totalScore}/30</div>
            <div className="text-lg text-gray-700">Puntuación Total</div>
            <div className="text-sm text-gray-500 mt-1">{scoreCategory}</div>
          </div>
        </div>
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6">
          <div className="text-center">
            <div className="text-4xl font-bold text-green-600 mb-2">{formatTime(totalTime)}</div>
            <div className="text-lg text-gray-700">Tiempo Total</div>
            <div className="text-sm text-gray-500 mt-1">Duración de la entrevista</div>
          </div>
        </div>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-6">
        <h3 className="font-semibold text-yellow-800 mb-2">💡 Recomendaciones para Mejorar:</h3>
        <ul className="text-yellow-700 space-y-1 list-disc list-inside">
          {recommendations.map((rec, i) => <li key={i}>{rec}</li>)}
        </ul>
      </div>

      <div className="text-center">
        <button onClick={onRestart} className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-green-700 hover:to-emerald-700 transition-all transform hover:scale-105">
          Nueva Entrevista
        </button>
      </div>
    </div>
  );
};

export default ResultsScreen;