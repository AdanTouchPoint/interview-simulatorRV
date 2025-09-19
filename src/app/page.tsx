
'use client';

import { useState } from 'react';
import ContactForm from '@/components/ContactForm';
import TopicSelection from '@/components/TopicSelection';
import InterviewScreen from '@/components/InterviewScreen';
import ResultsScreen from '@/components/ResultsScreen';
import Loader from '@/components/Loader';

// Tipos de datos
interface UserInfo {
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  website: string;
  businessDescription: string;
  responsibilityLevel: string;
}

interface InterviewData {
  answers: string[];
  questionTimes: number[];
  totalTime: number;
}

const initialState = {
  screen: 'contact',
  userInfo: null,
  selectedTopic: '',
  interviewData: null,
  loading: false,
  loadingMessage: 'Cargando...',
};

export default function Home() {
  const [screen, setScreen] = useState(initialState.screen);
  const [userInfo, setUserInfo] = useState<UserInfo | null>(initialState.userInfo);
  const [selectedTopic, setSelectedTopic] = useState(initialState.selectedTopic);
  const [interviewData, setInterviewData] = useState<InterviewData | null>(initialState.interviewData);
  const [loading, setLoading] = useState(initialState.loading);
  const [loadingMessage, setLoadingMessage] = useState(initialState.loadingMessage);

  const handleContactFormSubmit = async (info: UserInfo) => {
    setUserInfo(info);
    setLoadingMessage('Guardando tu registro…');
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simula API call
    setLoading(false);
    setScreen('topic');
  };

  const handleTopicSelect = async (topic: string) => {
    setSelectedTopic(topic);
    setLoadingMessage('Generando preguntas personalizadas…');
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500)); // Simula API call
    setLoading(false);
    setScreen('interview');
  };

  const handleInterviewFinish = (answers: string[], questionTimes: number[], totalTime: number) => {
    setInterviewData({ answers, questionTimes, totalTime });
    setScreen('results');
  };

  const handleRestart = () => {
    setScreen(initialState.screen);
    setUserInfo(initialState.userInfo);
    setSelectedTopic(initialState.selectedTopic);
    setInterviewData(initialState.interviewData);
  };

  return (
    <>
      {loading && <Loader message={loadingMessage} />}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-100 min-h-screen">
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-gray-800 mb-2">🎯 Simulador de Entrevistas</h1>
              <p className="text-gray-600">Practica y mejora tus habilidades de entrevista</p>
          </div>

          {screen === 'contact' && <ContactForm onFormSubmit={handleContactFormSubmit} />}
          {screen === 'topic' && <TopicSelection onTopicSelect={handleTopicSelect} />}
          {screen === 'interview' && <InterviewScreen topic={selectedTopic} onFinish={handleInterviewFinish} />}
          {screen === 'results' && interviewData && <ResultsScreen interviewData={interviewData} onRestart={handleRestart} />}

        </div>
      </div>
    </>
  );
}
