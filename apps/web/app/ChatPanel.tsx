'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import FeedIcon from './FeedIcon';
import PanelLayoutMenu from './PanelLayoutMenu';
import { useAIChat, type AIChatMessage, type AIRichResponse } from './useAIChat';

interface ChatPanelProps {
  readonly open: boolean;
  readonly onClose: () => void;
}

interface SpeechRecognitionEventLike {
  readonly results: { readonly [index: number]: { readonly [index: number]: { readonly transcript: string } } };
}

interface SpeechRecognitionErrorEventLike {
  readonly error?: string;
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

export default function ChatPanel({ open, onClose }: ChatPanelProps) {
  const [expanded, setExpanded] = useState(false);
  const [panelSide, setPanelSide] = useState<'left' | 'right'>('right');
  const [panelVertical, setPanelVertical] = useState<'top' | 'bottom'>('bottom');
  const [panelWidth, setPanelWidth] = useState(400);
  const [panelHeight, setPanelHeight] = useState(540);
  const [draft, setDraft] = useState('');
  const [attachments, setAttachments] = useState<readonly string[]>([]);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [validation, setValidation] = useState('');
  const [voiceListening, setVoiceListening] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const chat = useAIChat();
  const canSpeakLatest = Boolean(chat.streamText) || chat.messages.some((message) => message.role === 'assistant');

  const stepPanelDimension = (axis: 'width' | 'height', direction: -1 | 1) => {
    const limit = axis === 'width' ? window.innerWidth - 24 : window.innerHeight - 120;
    const minimum = axis === 'width' ? 300 : 300;
    const step = axis === 'width' ? 64 : 72;
    const setter = axis === 'width' ? setPanelWidth : setPanelHeight;
    setter((current) => Math.max(minimum, Math.min(limit, current + (step * direction))));
  };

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
    const sent = await chat.send(message, stagedAttachments);
    if (!sent) {
      setDraft(message);
      setAttachments(stagedAttachments);
      window.sessionStorage.setItem('bidhaalink-chat-draft', message);
    }
  };

  const runChatAction = async (action: () => Promise<unknown>) => {
    setValidation('');
    try {
      await action();
    } catch (cause) {
      setValidation(cause instanceof Error ? cause.message : 'Chat action failed. Please retry.');
    }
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
      try {
        recognitionRef.current?.stop();
      } catch {
        setValidation('Voice input could not be stopped. Please try again.');
      } finally {
        recognitionRef.current = null;
        setVoiceListening(false);
      }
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
    recognition.onerror = (event) => {
      setVoiceListening(false);
      setValidation(event.error === 'not-allowed' ? 'Allow microphone access to use voice input.' : 'Voice input stopped. Try again or type your message.');
    };
    recognition.onend = () => {
      recognitionRef.current = null;
      setVoiceListening(false);
    };
    recognitionRef.current = recognition;
    try {
      recognition.start();
      setVoiceListening(true);
      setValidation('');
    } catch {
      recognitionRef.current = null;
      setVoiceListening(false);
      setValidation('Voice input could not start. Try again or type your message.');
    }
  };

  const speakText = (text: string) => {
    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
      setValidation('Voice playback is unavailable in this browser.');
      return;
    }
    try {
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
      setValidation('');
    } catch {
      setValidation('Voice playback could not start. Please try again.');
    }
  };

  const speakMessage = (message: AIChatMessage) => {
    const metadata = message.metadata.richResponse as AIRichResponse | undefined;
    speakText(metadata?.kind === 'text' || metadata?.kind === 'rich' ? metadata.text : message.content);
  };

  const speakLatest = () => {
    if (chat.streamText) {
      speakText(chat.streamText);
      return;
    }
    const latest = [...chat.messages].reverse().find((message) => message.role === 'assistant');
    if (!latest) return;
    speakMessage(latest);
  };

  return (
    <>
      {open && (
        <section id="ai-chat-panel" className={expanded ? 'chat-panel chat-panel-expanded' : 'chat-panel'} role="dialog" aria-modal="false" aria-labelledby="chat-panel-title" data-window-side={panelSide} data-window-vertical={panelVertical} style={{ '--chat-panel-width': `${panelWidth}px`, '--chat-panel-height': `${panelHeight}px` } as CSSProperties}>
          <header>
            <h2 id="chat-panel-title">Ask BidhaaLink</h2>
            <div className="chat-header-actions">
              <button type="button" onClick={() => setHistoryOpen((value) => !value)} aria-expanded={historyOpen}>History</button>
              <button type="button" onClick={() => setExpanded((value) => !value)} aria-expanded={expanded}>{expanded ? 'Restore' : 'Expand'}</button>
              <PanelLayoutMenu side={panelSide} vertical={panelVertical} onWidthStep={(direction) => stepPanelDimension('width', direction)} onHeightStep={(direction) => stepPanelDimension('height', direction)} onSideChange={setPanelSide} onVerticalChange={setPanelVertical}/>
              <button type="button" onClick={onClose} aria-label="Close AI chat">Close</button>
            </div>
          </header>
          {historyOpen && (
            <nav className="chat-history" aria-label="Chat history">
              <button type="button" onClick={chat.newChat}>New chat</button>
              {chat.threads.map((thread) => (
                <div className="chat-history-row" key={thread.threadId}>
                  <button type="button" onClick={() => void runChatAction(() => chat.openChat(thread.threadId))}>{thread.title}</button>
                  <button type="button" aria-label={`Rename ${thread.title}`} onClick={() => {
                    const title = window.prompt('Rename chat', thread.title);
                    if (title?.trim()) void runChatAction(() => chat.renameChat(thread.threadId, title.trim()));
                  }}>Rename</button>
                  <button type="button" aria-label={`Delete ${thread.title}`} onClick={() => void runChatAction(() => chat.deleteChat(thread.threadId))}>Delete</button>
                  <button type="button" aria-label={`Export ${thread.title}`} onClick={() => void runChatAction(() => chat.exportChat(thread.threadId))}>Export</button>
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
                  <button type="button" aria-label="Read this response aloud" onClick={() => speakMessage(message)}><FeedIcon name="volume"/><span>Read aloud</span></button>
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
          {chat.error && <p className="chat-status" role="alert">{chat.error}</p>}
          {validation && <p className="chat-status" role="status">{validation}</p>}
          {chat.loading && <p role="status">AI provider is being checked…</p>}
          {attachments.length > 0 && <p className="chat-attachments">Staged attachments: {attachments.join(', ')}</p>}
          <form onSubmit={(event) => { event.preventDefault(); void submit(); }}>
            <label className="chat-composer-label" htmlFor="chat-draft">Message</label>
            <textarea
              id="chat-draft"
              rows={2}
              placeholder="Ask BidhaaLink anything…"
              value={draft}
              onChange={(event) => {
                setDraft(event.target.value);
                window.sessionStorage.setItem('bidhaalink-chat-draft', event.target.value);
              }}
            />
            <div className="chat-composer-actions">
              <label className="chat-file">
                <FeedIcon name="paperclip"/>
                <span>Attach</span>
                <input
                  type="file"
                  multiple
                  aria-label="Attach files"
                  onChange={(event) => setAttachments(Array.from(event.target.files ?? []).map((file) => file.name))}
                />
              </label>
              <button className="chat-voice-input" type="button" onClick={toggleVoiceInput} aria-label={voiceListening ? 'Stop voice input' : 'Start voice input'} aria-pressed={voiceListening}><FeedIcon name="microphone"/><span>{voiceListening ? 'Stop' : 'Voice'}</span></button>
              <button className="chat-voice-output" type="button" onClick={speakLatest} aria-label="Read latest response aloud" disabled={!canSpeakLatest}><FeedIcon name="volume"/><span>Read</span></button>
              <button className="chat-send-button" type="submit" aria-label="Send message" disabled={chat.loading || !draft.trim()}><FeedIcon name="send"/><span className="sr-only">Send</span></button>
            </div>
          </form>
        </section>
      )}
    </>
  );
}
