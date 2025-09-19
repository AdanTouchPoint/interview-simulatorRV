'use client';

import React, { useState, useEffect, useRef } from 'react';

// --- Fallback Question Bank ---
const questionBank = {
  liderazgo: [
    "Describe una situación en la que tuviste que liderar un equipo durante un proyecto desafiante. ¿Cómo motivaste a tu equipo?",
    "Cuéntame sobre una vez que tuviste que tomar una decisión difícil que afectó a tu equipo. ¿Cómo la manejaste?",
    "Describe un momento en el que tuviste que delegar responsabilidades importantes. ¿Cómo te aseguraste del éxito?",
  ],
  rse_sustentabilidad: [
    "Describe una iniciativa de responsabilidad social que hayas liderado o participado en tu empresa.",
    "¿Cómo has integrado prácticas sustentables en los procesos de tu área de trabajo?",
    "Cuéntame sobre un proyecto donde tuviste que balancear objetivos comerciales con responsabilidad ambiental.",
  ],
  innovacion: [
    "Describe una idea innovadora que implementaste en tu trabajo anterior. ¿Cuál fue el resultado?",
    "Cuéntame sobre una vez que identificaste una oportunidad de mejora y la pusiste en práctica.",
    "Describe un proceso que automatizaste o mejoraste significativamente en tu trabajo.",
  ],
  recursos_humanos: [
    "Describe una estrategia que implementaste para mejorar la retención de talento en tu organización.",
    "Cuéntame sobre un proceso de selección complejo que hayas liderado. ¿Cuáles fueron los desafíos?",
    "¿Cómo has manejado un conflicto laboral entre empleados de diferentes niveles jerárquicos?",
  ],
  asuntos_publicos: [
    "Describe una crisis de comunicación que hayas manejado y cómo protegiste la reputación de la empresa.",
    "Cuéntame sobre una estrategia de relaciones públicas que desarrollaste para un lanzamiento importante.",
    "¿Cómo has gestionado la relación con medios de comunicación durante una situación sensible?",
  ],
  mi_empresa: [
    "Describe los principales desafíos estratégicos que enfrenta tu empresa en el mercado actual.",
    "¿Cuáles son las ventajas competitivas más importantes de tu organización?",
    "Cuéntame sobre una decisión estratégica reciente de tu empresa y cómo impactó en tu área.",
  ]
};

interface InterviewScreenProps {
  topic: string;
  onFinish: (answers: string[], questionTimes: number[], totalTime: number) => void;
}

const InterviewScreen: React.FC<InterviewScreenProps> = ({ topic, onFinish }) => {
  const [questions, setQuestions] = useState<string[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [questionTimes, setQuestionTimes] = useState<number[]>([]);

  // Timers
  const [totalTime, setTotalTime] = useState(0);
  const [questionTime, setQuestionTime] = useState(0);
  const questionStartTime = useRef<Date | null>(null);

  useEffect(() => {
    // En un futuro, aquí se recibirían las preguntas de la API
    const topicQuestions = (questionBank[topic as keyof typeof questionBank] || []);
    const selectedQuestions = topicQuestions.sort(() => Math.random() - 0.5).slice(0, 3);
    setQuestions(selectedQuestions);
    setAnswers(new Array(3).fill(''));
    setQuestionTimes(new Array(3).fill(0));
    questionStartTime.current = new Date();
  }, [topic]);

  // Lógica de Timers
  useEffect(() => {
    const totalTimer = setInterval(() => setTotalTime(prev => prev + 1), 1000);
    const questionInterval = setInterval(() => setQuestionTime(prev => prev + 1), 1000);
    return () => {
      clearInterval(totalTimer);
      clearInterval(questionInterval);
    };
  }, []);

  const handleAnswerChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = e.target.value;
    setAnswers(newAnswers);
  };

  const goToQuestion = (index: number) => {
    // Guardar tiempo de la pregunta actual
    const newQuestionTimes = [...questionTimes];
    const elapsed = (new Date().getTime() - (questionStartTime.current?.getTime() || 0)) / 1000;
    newQuestionTimes[currentQuestion] += elapsed;
    setQuestionTimes(newQuestionTimes);

    setCurrentQuestion(index);
    setQuestionTime(0); // Reiniciar timer de pregunta
    questionStartTime.current = new Date();
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      goToQuestion(currentQuestion + 1);
    } else {
      // Finalizar
      const finalQuestionTimes = [...questionTimes];
      const elapsed = (new Date().getTime() - (questionStartTime.current?.getTime() || 0)) / 1000;
      finalQuestionTimes[currentQuestion] += elapsed;
      onFinish(answers, finalQuestionTimes, totalTime);
    }
  };

  if (questions.length === 0) {
    return <p>Cargando preguntas...</p>;
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div>
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="bg-gray-200 rounded-full h-3">
            <div className="progress-bar bg-gradient-to-r from-blue-500 to-indigo-600 h-3 rounded-full" style={{width: `${progress}%`}}></div>
        </div>
        <p className="text-sm text-gray-600 mt-2 text-center">Pregunta {currentQuestion + 1} de {questions.length}</p>
      </div>

      {/* Interview Card */}
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Pregunta {currentQuestion + 1}</h2>
          <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg">
            <p className="text-gray-800 text-lg leading-relaxed">{questions[currentQuestion]}</p>
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Tu respuesta:</label>
          <textarea 
            value={answers[currentQuestion]}
            onChange={handleAnswerChange}
            className="w-full h-32 p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none" 
            placeholder="Escribe tu respuesta aquí..."></textarea>
        </div>

        <div className="flex justify-between">
          <button 
            onClick={() => goToQuestion(currentQuestion - 1)}
            disabled={currentQuestion === 0}
            className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
            ← Anterior
          </button>
          <button 
            onClick={handleNext}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all">
            {currentQuestion === questions.length - 1 ? 'Finalizar Entrevista' : 'Siguiente →'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default InterviewScreen;