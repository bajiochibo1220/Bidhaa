'use client';

import { useEffect, useRef, useState } from 'react';
import FeedIcon from './FeedIcon';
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
  const [draft, setDraft] = useState('');
  const [attachments, setAttachments] = useState<readonly string[]>([]);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [validation, setValidation] = useState('');
  const [voiceListening, setVoiceListening] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const chat = useAIChat(open);
  const canSpeakLatest = Boolean(chat.streamText) || chat.messages.some((message) => message.role === 'assistant');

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
        <section id="ai-chat-panel" className="chat-panel" role="dialog" aria-modal="false" aria-labelledby="chat-panel-title">
          <header>
            <button className="chat-history-toggle" type="button" onClick={() => setHistoryOpen((value) => !value)} aria-label={historyOpen ? 'Close chat history' : 'Open chat history'} aria-expanded={historyOpen}><FeedIcon name="more"/></button>
            <h2 id="chat-panel-title" className="chat-title-mark"><FeedIcon name="sparkle"/><span className="sr-only">Ask BidhaaLink</span></h2>
            <div className="chat-header-actions">
              <button type="button" onClick={onClose} aria-label="Close AI chat"><FeedIcon name="close"/></button>
            </div>
          </header>
          <div className={historyOpen ? 'chat-panel-content is-history-open' : 'chat-panel-content'}>
            {historyOpen && (
              <aside className="chat-history" aria-label="Chat history">
                <header>
                  <strong>Chats</strong>
                  <button type="button" aria-label="Close chat history" onClick={() => setHistoryOpen(false)}><FeedIcon name="close"/></button>
                </header>
                <button className="chat-new-button" type="button" onClick={chat.newChat}>New chat</button>
                {chat.threads.map((thread) => (
                  <div className="chat-history-row" key={thread.threadId}>
                    <button className="chat-history-title" type="button" onClick={() => void runChatAction(async () => { await chat.openChat(thread.threadId); setHistoryOpen(false); })}>{thread.title}</button>
                    <button className="chat-history-action" type="button" aria-label={`Rename ${thread.title}`} onClick={() => {
                      const title = window.prompt('Rename chat', thread.title);
                      if (title?.trim()) void runChatAction(() => chat.renameChat(thread.threadId, title.trim()));
                    }}>Rename</button>
                    <button className="chat-history-action" type="button" aria-label={`Delete ${thread.title}`} onClick={() => void runChatAction(() => chat.deleteChat(thread.threadId))}>Delete</button>
                    <button className="chat-history-action" type="button" aria-label={`Export ${thread.title}`} onClick={() => void runChatAction(() => chat.exportChat(thread.threadId))}>Export</button>
                  </div>
                ))}
                {chat.threads.length === 0 && <p>No saved chats yet.</p>}
              </aside>
            )}
            <div className="chat-conversation">
              <div className="chat-messages" role="log" aria-live="polite">
                {chat.messages.length === 0 && !chat.loading && !chat.error ? <p>Ask BidhaaLink a question to get started.</p> : null}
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
                        <strong className="chat-assistant-name" aria-label="BidhaaLink AI"><FeedIcon name="sparkle"/><span className="sr-only">BidhaaLink AI</span></strong>
                        <p>{richResponse.text}</p>
                        <div className="chat-cards">{richResponse.cards.map((card) => <a key={card.title} href={card.href ?? '/search'}>{card.title}</a>)}</div>
                        <div className="chat-follow-ups">{richResponse.suggestedFollowUps.map((followUp) => <button type="button" key={followUp} onClick={() => setDraft(followUp)}>{followUp}</button>)}</div>
                      </article>
                    );
                  }
                  return (
                    <article className="chat-message chat-message-assistant" key={message.messageId}>
                      <strong className="chat-assistant-name" aria-label="BidhaaLink AI"><FeedIcon name="sparkle"/><span className="sr-only">BidhaaLink AI</span></strong>
                      <p>{richResponse?.kind === 'text' ? richResponse.text : message.content}</p>
                      <button type="button" aria-label="Read this response aloud" onClick={() => speakMessage(message)}><FeedIcon name="volume"/><span>Read aloud</span></button>
                    </article>
                  );
                })}
                {chat.loading && chat.streamText && (
                  <article className="chat-message chat-message-assistant">
                    <strong className="chat-assistant-name" aria-label="BidhaaLink AI"><FeedIcon name="sparkle"/><span className="sr-only">BidhaaLink AI</span></strong>
                    <p>{chat.streamText}</p>
                  </article>
                )}
              </div>
              {chat.error && <p className="chat-status" role="alert">{chat.error}</p>}
              {validation && <p className="chat-status" role="status">{validation}</p>}
              {chat.initializing && <p className="chat-loading-status" role="status">Loading your chat…</p>}
              {!chat.initializing && chat.loading && <p className="chat-loading-status" role="status">AI provider is being checked…</p>}
              {attachments.length > 0 && <p className="chat-attachments">Staged attachments: {attachments.join(', ')}</p>}
              <form onSubmit={(event) => { event.preventDefault(); void submit(); }}>
                <label className="chat-composer-label" htmlFor="chat-draft">Message</label>
                <div className="chat-composer-field">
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
                  <div className="chat-composer-actions" role="group" aria-label="Message actions">
                    <label className="chat-file">
                      <FeedIcon name="paperclip"/>
                        <span className="sr-only">Attach</span>
                      <input
                        type="file"
                        multiple
                        aria-label="Attach files"
                        onChange={(event) => setAttachments(Array.from(event.target.files ?? []).map((file) => file.name))}
                      />
                    </label>
                    <button className="chat-voice-input" type="button" onClick={toggleVoiceInput} aria-label={voiceListening ? 'Stop voice input' : 'Start voice input'} aria-pressed={voiceListening}><FeedIcon name="microphone"/><span className="sr-only">{voiceListening ? 'Stop' : 'Voice'}</span></button>
                    <button className="chat-voice-output" type="button" onClick={speakLatest} aria-label="Read latest response aloud" disabled={!canSpeakLatest}><FeedIcon name="volume"/><span className="sr-only">Read</span></button>
                    <button className="chat-send-button" type="submit" aria-label="Send message" disabled={chat.loading || !draft.trim()}><FeedIcon name="send"/><span className="sr-only">Send</span></button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
