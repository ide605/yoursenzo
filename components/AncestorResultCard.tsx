
import React from 'react';
import { Ancestor } from '../types';
import { SamuraiHelmetIcon, PawPrintIcon, ScrollIcon } from './icons';

interface AncestorResultCardProps {
  ancestor: Ancestor;
  userName: string;
}

const isAnimal = (name: string): boolean => {
  const animals = ['猫', '犬', '狸', '狐', '熊', '狼', '鷹', '龍', '兎', '亀'];
  return animals.some(animal => name.includes(animal));
};

const Section: React.FC<{ title: string; children: React.ReactNode; icon: React.ReactNode }> = ({ title, children, icon }) => (
  <div className="mt-6">
    <div className="flex items-center mb-2">
      {icon}
      <h3 className="font-bold text-lg text-yellow-300 ml-2">{title}</h3>
    </div>
    <p className="text-gray-300 leading-relaxed">{children}</p>
  </div>
);

export const AncestorResultCard: React.FC<AncestorResultCardProps> = ({ ancestor, userName }) => {
  const icon = isAnimal(ancestor.ancestorName) ? (
    <PawPrintIcon className="w-16 h-16 text-yellow-400" />
  ) : (
    <SamuraiHelmetIcon className="w-16 h-16 text-yellow-400" />
  );

  return (
    <div className="w-full max-w-md bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl shadow-2xl p-6 md:p-8 animate-fade-in-up">
      <div className="text-center">
        <p className="text-gray-400 text-sm">{userName}さんの先祖は...</p>
        <div className="my-4 flex justify-center">{icon}</div>
        <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-400">
          {ancestor.title}
        </h2>
        <p className="text-4xl font-extrabold text-white mt-1">{ancestor.ancestorName}</p>
      </div>

      <div className="mt-8 border-t border-gray-700 pt-6">
        <Section title="あなたとの繋がり" icon={<ScrollIcon className="w-6 h-6 text-yellow-400" />}>
          {ancestor.description}
        </Section>
        
        <Section title="受け継がれし魂" icon={isAnimal(ancestor.ancestorName) ? <PawPrintIcon className="w-6 h-6 text-yellow-400" /> : <SamuraiHelmetIcon className="w-6 h-6 text-yellow-400" />}>
          {ancestor.personality}
        </Section>
        
        <Section title="未来への道標" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}>
          {ancestor.fortune}
        </Section>
      </div>
    </div>
  );
};
