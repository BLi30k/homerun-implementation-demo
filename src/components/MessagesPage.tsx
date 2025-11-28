import React, { useState, useEffect } from 'react';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface Message {
  id: string;
  sender: string;
  content: string;
  timestamp: string;
}

export function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [sender, setSender] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadMessages();
  }, []);

  const loadMessages = async () => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-05a8fd00/messages`,
        {
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error('Failed to load messages');
      }

      const data = await response.json();
      setMessages(data.messages || []);
    } catch (err) {
      console.error('Error loading messages:', err);
      setError('Failed to load messages');
    }
  };

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!sender.trim() || !content.trim()) {
      setError('Please fill in both fields');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-05a8fd00/messages`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ sender, content }),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Send message error:', errorText);
        throw new Error('Failed to send message');
      }

      setSender('');
      setContent('');
      await loadMessages();
    } catch (err) {
      console.error('Error sending message:', err);
      setError('Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="mb-8">Messages</h1>

      {error && (
        <div className="bg-penn-red text-white px-4 py-3 rounded-lg mb-6 flex items-center gap-2">
          <span className="material-symbols-rounded">error</span>
          <span>{error}</span>
        </div>
      )}

      {/* Message Form */}
      <form onSubmit={sendMessage} className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="mb-4">
          <label htmlFor="sender" className="block mb-2">Your Name</label>
          <input
            id="sender"
            type="text"
            value={sender}
            onChange={(e) => setSender(e.target.value)}
            className="w-full px-4 py-2 border border-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-mint"
            placeholder="Enter your name"
          />
        </div>
        <div className="mb-4">
          <label htmlFor="content" className="block mb-2">Message</label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={4}
            className="w-full px-4 py-2 border border-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-mint resize-none"
            placeholder="Type your message..."
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="bg-electric-mint text-slate px-6 py-3 rounded-lg uppercase hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Sending...' : 'Send Message'}
        </button>
      </form>

      {/* Messages List */}
      <div className="space-y-4">
        <h2 className="mb-4">Recent Messages</h2>
        {messages.length === 0 ? (
          <p className="text-zinc">No messages yet. Be the first to send one!</p>
        ) : (
          messages.map((message) => (
            <div key={message.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-start gap-3">
                <span className="material-symbols-rounded text-penn-blue">person</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-penn-blue">{message.sender}</span>
                    <span className="text-xs text-zinc">
                      {new Date(message.timestamp).toLocaleString()}
                    </span>
                  </div>
                  <p>{message.content}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
