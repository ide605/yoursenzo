
import React, { useState, useCallback, FormEvent } from 'react';
import { Ancestor } from './types';
import { findMyAncestor } from './services/geminiService';
import { AncestorResultCard } from './components/AncestorResultCard';
import { SamuraiHelmetIcon } from './components/icons';

const LoadingSpinner: React.FC = () => (
  <div className="flex flex-col items-center justify-center space-y-4">
    <div className="w-16 h-16 border-4 border-yellow-400 border-t-transparent border-solid rounded-full animate-spin"></div>
    <p className="text-yellow-200">あなたの魂を解析中...</p>
  </div>
);

const ErrorAlert: React.FC<{ message: string }> = ({ message }) => (
  <div className="bg-red-900/50 border border-red-700 text-red-200 px-4 py-3 rounded-lg relative" role="alert">
    <strong className="font-bold">エラー発生: </strong>
    <span className="block sm:inline">{message}</span>
  </div>
);

const App: React.FC = () => {
  const [name, setName] = useState<string>('');
  const [ancestor, setAncestor] = useState<Ancestor | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedName, setSubmittedName] = useState<string>('');

  const handleSubmit = useCallback(async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);
    setAncestor(null);
    setSubmittedName(name);

    try {
      const result = await findMyAncestor(name);
      setAncestor(result);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('予期せぬエラーが発生しました。');
      }
    } finally {
      setIsLoading(false);
    }
  }, [name, isLoading]);

  const handleReset = () => {
    setName('');
    setAncestor(null);
    setError(null);
    setSubmittedName('');
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4 selection:bg-yellow-400/30">
      <div className="w-full max-w-md mx-auto">
        {!ancestor && !isLoading && (
            <div className="text-center mb-8 animate-fade-in-down">
                <SamuraiHelmetIcon className="w-20 h-20 mx-auto text-yellow-300 mb-4"/>
                <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-500">
                    あなたの先祖は？
                </h1>
                <p className="text-gray-400 mt-2">AIがあなたのルーツを解き明かす</p>
            </div>
        )}

        <div className="mt-4">
          {isLoading ? (
            <LoadingSpinner />
          ) : error ? (
            <div className="space-y-4 animate-fade-in">
              <ErrorAlert message={error} />
              <button
                onClick={handleReset}
                className="w-full bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-4 rounded-md transition"
              >
                もう一度占う
              </button>
            </div>
          ) : ancestor ? (
            <div className="space-y-6">
              <AncestorResultCard ancestor={ancestor} userName={submittedName} />
              <button
                onClick={handleReset}
                className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-gray-900 font-bold py-3 px-4 rounded-md shadow-lg transition-transform transform hover:scale-105"
              >
                別の人で占う
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in-up">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                  あなたの名前を入力してください
                </label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="例：山田 太郎"
                  className="w-full bg-gray-800 border border-gray-600 rounded-md px-4 py-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-yellow-400 focus:outline-none transition"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={!name.trim()}
                className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-gray-900 font-bold py-3 px-4 rounded-md shadow-lg transition-transform transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
              >
                先祖を占う
              </button>
            </form>
          )}
        </div>
      </div>
       <footer className="text-center text-gray-600 text-xs mt-10 pb-4">
        <p>&copy; 2024 AI Ancestor divination. All rights reserved.</p>
        <p>この占いはエンターテインメントであり、結果はAIによって生成されたフィクションです。</p>
      </footer>
    </div>
  );
};

export default App;
