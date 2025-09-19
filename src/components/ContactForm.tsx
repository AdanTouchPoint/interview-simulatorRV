'use client';

import React, { useState } from 'react';

interface UserInfo {
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  website: string;
  businessDescription: string;
  responsibilityLevel: string;
}

interface ContactFormProps {
  onFormSubmit: (userInfo: UserInfo) => void;
}

const ContactForm: React.FC<ContactFormProps> = ({ onFormSubmit }) => {
  const [userInfo, setUserInfo] = useState<UserInfo>({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    website: '',
    businessDescription: '',
    responsibilityLevel: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setUserInfo(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onFormSubmit(userInfo);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">Información de Contacto</h2>
      <p className="text-gray-600 mb-8 text-center">Por favor, completa tus datos para comenzar la entrevista</p>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Nombre *</label>
            <input type="text" id="firstName" required value={userInfo.firstName} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="Tu nombre" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Apellidos *</label>
            <input type="text" id="lastName" required value={userInfo.lastName} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="Tus apellidos" />
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Correo Electrónico *</label>
          <input type="email" id="email" required value={userInfo.email} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="tu@email.com" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Empresa *</label>
            <input type="text" id="company" required value={userInfo.company} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="Nombre de tu empresa" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Website</label>
            <input type="url" id="website" value={userInfo.website} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="https://www.tuempresa.com" />
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Describe el giro de tu empresa *</label>
          <textarea id="businessDescription" required value={userInfo.businessDescription} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none" rows={3} placeholder="Describe brevemente a qué se dedica tu empresa..."></textarea>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Nivel de Responsabilidad *</label>
          <select id="responsibilityLevel" required value={userInfo.responsibilityLevel} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
            <option value="">Selecciona tu nivel</option>
            <option value="ejecutivo">Ejecutivo</option>
            <option value="coordinador">Coordinador</option>
            <option value="supervisor">Supervisor</option>
            <option value="jefe">Jefe</option>
            <option value="gerente">Gerente</option>
            <option value="director">Director</option>
            <option value="directivo">Directivo</option>
          </select>
        </div>
        
        <div className="text-center">
          <button type="submit" className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all transform hover:scale-105">
            Continuar
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;