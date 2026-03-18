'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { SendIcon, DatabaseIcon, RefreshIcon, CodeIcon } from '@/components/icons';
import { chatHistory, ChatMessage } from '@/data/mockData';

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>(chatHistory);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const suggestedQueries = [
    '¿Cuántas operaciones hay en estado A CERRAR?',
    '¿Cuál es la tasa promedio de las operaciones concretadas?',
    'Mostrar clientes inactivos hace más de 60 días',
    '¿Cuál es el monto total de operaciones este mes?',
  ];

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: ChatMessage = {
      id: `CH-${Date.now()}`,
      role: 'user',
      content: input,
      timestamp: new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages([...messages, userMessage]);
    setInput('');
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: ChatMessage = {
        id: `CH-${Date.now() + 1}`,
        role: 'assistant',
        content: `Según la consulta "${input}", he analizado la base de datos y encontrado los siguientes resultados...`,
        timestamp: new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' }),
        sqlQuery: `SELECT * FROM operaciones WHERE ... -- Query generada automáticamente`,
        resultPreview: 'Resultados: 5 registros encontrados',
      };
      setMessages((prev) => [...prev, aiResponse]);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <AdminLayout>
      <div className="h-[calc(100vh-10rem)] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Chat AI - Text to SQL</h1>
            <p className="text-slate-500">Consulta la base de datos en lenguaje natural</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Conectado a MySQL
            </div>
            <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-500">
              <RefreshIcon className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 flex gap-6 min-h-0">
          {/* Chat Area */}
          <div className="flex-1 flex flex-col card p-0 overflow-hidden">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`chat-bubble ${
                      message.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'
                    }`}
                  >
                    <p>{message.content}</p>
                    {message.sqlQuery && (
                      <div className="mt-3 p-3 bg-slate-800 rounded-lg">
                        <div className="flex items-center gap-2 text-slate-400 text-xs mb-2">
                          <CodeIcon className="w-4 h-4" />
                          SQL Generado
                        </div>
                        <code className="text-green-400 text-sm font-mono">{message.sqlQuery}</code>
                      </div>
                    )}
                    {message.resultPreview && (
                      <p className="mt-2 text-xs text-slate-500 italic">{message.resultPreview}</p>
                    )}
                    <p className="text-xs opacity-60 mt-2">{message.timestamp}</p>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="chat-bubble chat-bubble-ai">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce" />
                      <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                      <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                      <span className="text-sm text-slate-500 ml-2">Analizando consulta...</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="border-t border-slate-100 p-4">
              <div className="flex items-center gap-3">
                <div className="flex-1 relative">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Escribe tu consulta en lenguaje natural..."
                    className="input-field pr-12"
                  />
                  <DatabaseIcon className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                </div>
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  className="btn-gradient p-3 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <SendIcon className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="w-80 hidden lg:block space-y-4">
            {/* Suggested Queries */}
            <div className="card">
              <h3 className="font-semibold text-slate-800 mb-4">Consultas Sugeridas</h3>
              <div className="space-y-2">
                {suggestedQueries.map((query, index) => (
                  <button
                    key={index}
                    onClick={() => setInput(query)}
                    className="w-full text-left p-3 text-sm text-slate-600 hover:bg-primary-50 hover:text-primary-700 rounded-lg transition-colors"
                  >
                    {query}
                  </button>
                ))}
              </div>
            </div>

            {/* Session Info */}
            <div className="card">
              <h3 className="font-semibold text-slate-800 mb-4">Información de Sesión</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">Consultas realizadas</span>
                  <span className="font-medium">{messages.filter(m => m.role === 'user').length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Base de datos</span>
                  <span className="font-medium font-mono">argolar_argol</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Modelo IA</span>
                  <span className="font-medium">GPT-4 / Claude</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Memoria buffer</span>
                  <span className="text-green-600 font-medium">Activa</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
