"use client";
import React, { useEffect, useState } from 'react';

export default function ChatClient({ userName }: { userName: string }) {
  const [messages, setMessages] = useState<{ id: number; text: string; sender: string }[]>([]);
  const [text, setText] = useState('');

  useEffect(() => {
    try {
      const raw = localStorage.getItem('chatMessages');
      if (raw) setMessages(JSON.parse(raw));
    } catch (e) {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('chatMessages', JSON.stringify(messages));
    } catch (e) {}
  }, [messages]);

  const send = () => {
    if (!text.trim()) return;
    const m = { id: Date.now(), text: text.trim(), sender: userName };
    setMessages((s) => [...s, m]);
    setText('');
  };

  return (
    <div className="flex flex-col h-[70vh]">
      <div className="flex-1 overflow-auto p-4 space-y-3 bg-white rounded-2xl border border-slate-100">
        {messages.length === 0 ? (
          <p className="text-slate-500 text-center">Belum ada pesan. Mulai dengan mengirim pesan.</p>
        ) : (
          messages.map((m) => (
            <div key={m.id} className={`p-3 rounded-xl ${m.sender === userName ? 'bg-primary-50 self-end' : 'bg-slate-100 self-start'}`}>
              <p className="text-sm font-bold">{m.sender}</p>
              <p className="text-sm">{m.text}</p>
            </div>
          ))
        )}
      </div>

      <div className="mt-4 flex gap-2">
        <input value={text} onChange={(e) => setText(e.target.value)} className="flex-1 p-3 rounded-xl border border-slate-100" placeholder="Tulis pesan..." />
        <button onClick={send} className="px-4 py-3 bg-primary-600 text-white rounded-xl">Kirim</button>
      </div>
    </div>
  );
}
