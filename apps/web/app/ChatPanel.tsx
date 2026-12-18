'use client';

import { useEffect, useRef, useState } from 'react';
import { useAIChat, type AIRichResponse } from './useAIChat';

interface SpeechRecognitionEventLike {
  readonly results: { readonly [index: number]: { readonly [index: number]: { readonly transcript: string } } };
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

export default function ChatPanel() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [draft, setDraft] = useState('');
  const [attachments, setAttachments] = useState<readonly string[]>([]);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [validation, setValidation] = useState('');
  const [voiceListening, setVoiceListening] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const chat = useAIChat();

  useEffect(() => {
    const saved = window.sessionStorage.getItem('bidhaalink-chat-draft');
    if (saved) setDraft(saved);
  }, []);

  const submit = async () => {
    const message = draft.trim();
    if (!message) {
      setValidation('Enter a message before sending.');
      return;
    }
    setValidation('');
    const stagedAttachments = [...attachments];
    setDraft('');
    setAttachments([]);
    window.sessionStorage.removeItem('bidhaalink-chat-draft');
    await chat.send(message, stagedAttachments);
  };

  const toggleVoiceInput = () => {
    const speechWindow = window as typeof window & {
      SpeechRecognition?: SpeechRecognitionConstructor;
      webkitSpeechRecognition?: SpeechRecognitionConstructor;
    };
    const Recognition = speechWindow.SpeechRecognition ?? speechWindow.webkitSpeechRecognition;
    if (!Recognition) {
      setValidation('Voice input is unavailable in this browser.');
      return;
    }
    if (voiceListening) {
      recognitionRef.current?.stop();
      setVoiceListening(false);
      return;
    }
    const recognition = new Recognition();
    recognition.lang = 'en-US';
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript;
      if (transcript) setDraft((previous) => `${previous}${previous ? ' ' : ''}${transcript}`);
    };
    recognition.onend = () => setVoiceListening(false);
    recognitionRef.current = recognition;
    recognition.start();
    setVoiceListening(true);
  };

  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
  };

  const speakLatest = () => {
    const latest = [...chat.messages].reverse().find((message) => message.role === 'assistant');
    if (!latest) return;
    const metadata = latest.metadata.richResponse as AIRichResponse | undefined;
    speakText(metadata?.kind === 'text' ? metadata.text : latest.content);
  };

  return (
    <>
      <button className="chat-launcher" type="button" onClick={() => setOpen((value) => !value)} aria-label={open ? 'Close BidhaaLink AI assistant' : 'Open BidhaaLink AI assistant'} title="Ask BidhaaLink AI" aria-expanded={open} aria-controls="ai-chat-panel">
        <span aria-hidden="true">✦</span><span className="chat-launcher-label">AI</span>
      </button>
      {open && (
        <section id="ai-chat-panel" className={expanded ? 'chat-panel chat-panel-expanded' : 'chat-panel'} aria-label="BidhaaLink AI chat">
          <header>
            <h2>BidhaaLink AI</h2>
            <div className="chat-header-actions">
              <button type="button" onClick={() => setHistoryOpen((value) => !value)} aria-expanded={historyOpen}>History</button>
              <button type="button" onClick={() => setExpanded((value) => !value)} aria-expanded={expanded}>{expanded ? 'Restore' : 'Expand'}</button>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close AI chat">Close</button>
            </div>
          </header>
          {historyOpen && (
            <nav className="chat-history" aria-label="Chat history">
              <button type="button" onClick={chat.newChat}>New chat</button>
              {chat.threads.map((thread) => (
                <div className="chat-history-row" key={thread.threadId}>
                  <button type="button" onClick={() => void chat.openChat(thread.threadId)}>{thread.title}</button>
                  <button type="button" aria-label={`Rename ${thread.title}`} onClick={() => {
                    const title = window.prompt('Rename chat', thread.title);
                    if (title) void chat.renameChat(thread.threadId, title);
                  }}>Rename</button>
                  <button type="button" aria-label={`Delete ${thread.title}`} onClick={() => void chat.deleteChat(thread.threadId)}>Delete</button>
                  <button type="button" aria-label={`Export ${thread.title}`} onClick={() => void chat.exportChat(thread.threadId)}>Export</button>
                </div>
              ))}
              {chat.threads.length === 0 && <p>No previous chats.</p>}
            </nav>
          )}
          <div className="chat-messages" role="log" aria-live="polite">
            {chat.messages.length === 0 && !chat.loading ? <p>No chat yet. Ask for navigation, information, or help.</p> : null}
            {chat.messages.map((message) => {
              const richResponse = message.metadata.richResponse as AIRichResponse | undefined;
              if (message.role === 'user') {
                return (
                  <article className="chat-message chat-message-user" key={message.messageId}>
                    <strong>You</strong>
                    <p>{message.content}</p>
                    {message.attachments.map((file) => <small key={file}>Attachment: {file}</small>)}
                  </article>
                );
              }
              if (richResponse?.kind === 'emergency') {
                return (
                  <article className="chat-message chat-message-assistant chat-emergency" key={message.messageId}>
                    <strong>Safety routing</strong>
                    <p>Show SOS and nearest emergency services. Call local emergency services if immediate danger.</p>
                    <button type="button" onClick={() => { window.location.href = '/emergency'; }}>Open SOS</button>
                  </article>
                );
              }
              if (richResponse?.kind === 'rich') {
                return (
                  <article className="chat-message chat-message-assistant" key={message.messageId}>
                    <strong>BidhaaLink AI</strong>
                    <p>{richResponse.text}</p>
                    <div className="chat-cards">{richResponse.cards.map((card) => <a key={card.title} href={card.href ?? '/search'}>{card.title}</a>)}</div>
                    <div className="chat-follow-ups">{richResponse.suggestedFollowUps.map((followUp) => <button type="button" key={followUp} onClick={() => setDraft(followUp)}>{followUp}</button>)}</div>
                  </article>
                );
              }
              return (
                <article className="chat-message chat-message-assistant" key={message.messageId}>
                  <strong>BidhaaLink AI</strong>
                  <p>{richResponse?.kind === 'text' ? richResponse.text : message.content}</p>
                  <button type="button" onClick={() => speakLatest()}>Speak</button>
                </article>
              );
            })}
            {chat.loading && chat.streamText && (
              <article className="chat-message chat-message-assistant">
                <strong>BidhaaLink AI</strong>
                <p>{chat.streamText}</p>
              </article>
            )}
          </div>
          {(validation || chat.error) && <p role={chat.error ? 'alert' : 'status'}>{chat.error ?? validation}</p>}
          {chat.loading && <p role="status">AI provider is being checked…</p>}
          {attachments.length > 0 && <p className="chat-attachments">Staged attachments: {attachments.join(', ')}</p>}
          <form onSubmit={(event) => { event.preventDefault(); void submit(); }}>
            <label htmlFor="chat-draft">Message</label>
            <textarea
              id="chat-draft"
              value={draft}
              onChange={(event) => {
                setDraft(event.target.value);
                window.sessionStorage.setItem('bidhaalink-chat-draft', event.target.value);
              }}
            />
            <div className="chat-composer-actions">
              <label className="chat-file">
                <span>File</span>
                <input
                  type="file"
                  multiple
                  onChange={(event) => setAttachments(Array.from(event.target.files ?? []).map((file) => file.name))}
                />
              </label>
              <button type="button" onClick={toggleVoiceInput} aria-pressed={voiceListening}>{voiceListening ? 'Stop voice' : 'Voice input'}</button>
              <button type="button" onClick={speakLatest}>Voice output</button>
              <button type="submit" disabled={chat.loading}>Send</button>
            </div>
          </form>
        </section>
      )}
    </>
  );
}
