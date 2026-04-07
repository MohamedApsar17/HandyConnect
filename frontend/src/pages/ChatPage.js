import React, { useState, useEffect, useRef } from 'react';
import { chatAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Send, MessageCircle } from 'lucide-react';
import { format } from 'date-fns';

const ChatPage = () => {
  const { user } = useAuth();
  const location = useLocation();
  const [partners, setPartners] = useState([]);
  const [activePartner, setActivePartner] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMsg, setNewMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    chatAPI.getPartners().then(r => {
      setPartners(r.data);
      // If navigated with partnerId state
      if (location.state?.partnerId) {
        const partner = r.data.find(p => p.id === location.state.partnerId);
        if (partner) setActivePartner(partner);
        else {
          // Partner not in list yet, add placeholder
          setActivePartner({ id: location.state.partnerId, name: 'New Chat' });
        }
      }
    }).catch(() => {});
  }, []);

  useEffect(() => {
    if (activePartner) {
      chatAPI.getConversation(activePartner.id).then(r => {
        setMessages(r.data);
        scrollToBottom();
      }).catch(() => {});
    }
  }, [activePartner]);

  const scrollToBottom = () => {
    setTimeout(() => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!newMsg.trim() || !activePartner) return;
    try {
      const { data } = await chatAPI.send({ receiverId: activePartner.id, message: newMsg.trim() });
      setMessages(prev => [...prev, data]);
      setNewMsg('');
      scrollToBottom();
      // Refresh partners
      chatAPI.getPartners().then(r => setPartners(r.data));
    } catch { toast.error('Failed to send'); }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(e); }
  };

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '24px 20px', height: 'calc(100vh - 60px)' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', height: '100%', gap: 16 }}>
        {/* Sidebar */}
        <div className="card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '16px 18px', borderBottom: '1px solid var(--brand-border)' }}>
            <h3 style={{ fontSize: 16 }}>Messages</h3>
          </div>
          <div style={{ flex: 1, overflowY: 'auto' }}>
            {partners.length === 0 ? (
              <div className="text-center" style={{ padding: 30 }}>
                <MessageCircle size={32} style={{ color: 'var(--brand-border)', margin: '0 auto 8px' }} />
                <p className="text-sm text-muted">No conversations yet</p>
              </div>
            ) : (
              partners.map(p => (
                <div key={p.id} onClick={() => setActivePartner(p)} style={{
                  padding: '14px 18px', cursor: 'pointer', borderBottom: '1px solid var(--brand-border)',
                  background: activePartner?.id === p.id ? '#FFF8F2' : 'transparent',
                  borderLeft: activePartner?.id === p.id ? '3px solid var(--brand-orange)' : '3px solid transparent'
                }}>
                  <div className="flex-between">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--brand-orange)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14 }}>
                        {p.name?.[0]?.toUpperCase()}
                      </div>
                      <span style={{ fontSize: 14, fontWeight: 500 }}>{p.name}</span>
                    </div>
                    {p.unreadCount > 0 && (
                      <span style={{ background: 'var(--brand-orange)', color: 'white', borderRadius: '50%', width: 20, height: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11 }}>
                        {p.unreadCount}
                      </span>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Chat Area */}
        <div className="card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          {activePartner ? (
            <>
              {/* Header */}
              <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--brand-border)', display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'var(--brand-orange)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>
                  {activePartner.name?.[0]?.toUpperCase()}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 15 }}>{activePartner.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--brand-warm-gray)' }}>Chat</div>
                </div>
              </div>

              {/* Messages */}
              <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {messages.map(msg => {
                  const isMe = msg.sender?.id === user?.id;
                  return (
                    <div key={msg.id} style={{ display: 'flex', justifyContent: isMe ? 'flex-end' : 'flex-start' }}>
                      <div style={{
                        maxWidth: '70%', padding: '10px 14px', borderRadius: isMe ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                        background: isMe ? 'var(--brand-orange)' : '#F3F0EC',
                        color: isMe ? 'white' : 'var(--brand-charcoal)',
                      }}>
                        <p style={{ fontSize: 14, lineHeight: 1.5 }}>{msg.message}</p>
                        <p style={{ fontSize: 11, marginTop: 4, opacity: 0.7 }}>
                          {msg.createdAt ? format(new Date(msg.createdAt), 'h:mm a') : ''}
                        </p>
                      </div>
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <form onSubmit={handleSend} style={{ padding: '14px 20px', borderTop: '1px solid var(--brand-border)', display: 'flex', gap: 10 }}>
                <textarea className="input-field" rows={1} placeholder="Type a message..." value={newMsg}
                  onChange={e => setNewMsg(e.target.value)} onKeyDown={handleKeyDown}
                  style={{ resize: 'none', flex: 1 }} />
                <button type="submit" className="btn btn-primary" disabled={!newMsg.trim()}>
                  <Send size={16} />
                </button>
              </form>
            </>
          ) : (
            <div className="flex-center" style={{ flex: 1, flexDirection: 'column', color: 'var(--brand-warm-gray)' }}>
              <MessageCircle size={48} style={{ marginBottom: 12, opacity: 0.3 }} />
              <p style={{ fontSize: 16, fontWeight: 500 }}>Select a conversation</p>
              <p className="text-sm text-muted mt-2">Or start chatting from Services / Marketplace</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatPage;
