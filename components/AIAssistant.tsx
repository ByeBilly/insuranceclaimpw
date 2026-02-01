
import React, { useState, useEffect, useRef } from 'react';
/* Added Terminal to the imports from lucide-react */
import { Mic, Send, StopCircle, User, Bot, Loader2, Volume2, Shield, Info, Sparkles, Car, CloudLightning, Plane, ShieldAlert, FileText, ExternalLink, Tag, ThumbsUp, ThumbsDown, Flame, Scale, ChevronRight, HelpCircle, Terminal, X, Briefcase, Globe, ArrowRight } from 'lucide-react';
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';
import { AVAILABLE_GUIDES } from '../constants/guides';
import { ClaimCategory } from '../types';

// Audio Helpers
function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

function encode(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function createBlob(data: Float32Array): { data: string; mimeType: string } {
  const l = data.length;
  const int16 = new Int16Array(l);
  for (let i = 0; i < l; i++) {
    int16[i] = data[i] * 32768;
  }
  return {
    data: encode(new Uint8Array(int16.buffer)),
    mimeType: 'audio/pcm;rate=16000',
  };
}

const CATEGORY_SUGGESTIONS: Record<string, string> = {
  'Household': 'What specifically should I document for storm damage?',
  'Domestic Motor': 'What specific evidence do I need from the accident scene?',
  'Commercial Motor': 'How do I document professional liability in a fleet accident?',
  'Travel': 'What medical documentation is mandatory for overseas claims?',
  'Fire & ISR': 'How do I document smoke damage in rooms without visible fire?',
  'Employers Liability': 'What safety protocol logs will the adjuster ask for?',
  'Public/Product Liability': 'How do I properly gather objective witness statements?',
  'Marine': 'What photos are required for hull vs cargo damage?',
  'Professional Indemnity': 'What is the immediate protocol after a potential claim notification?',
  'General': 'What are the three most common reasons claims are denied?'
};

interface Message {
  role: 'user' | 'assistant';
  content: string;
  categoryTag?: ClaimCategory;
  feedback?: 'yes' | 'no' | null;
  feedbackDetails?: string;
  showNextSteps?: boolean;
}

interface AIAssistantProps {
  onNavigateToGuides: (category: ClaimCategory, guideId?: string) => void;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ onNavigateToGuides }) => {
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'assistant', 
      content: "I'm monitoring for statutory compliance. To build an evidence packet that carrier software actually accepts, we need to focus on technical indicators. Tell me about the date of loss and what physical damage you've observed.",
      feedback: null,
      showNextSteps: false
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [transcription, setTranscription] = useState('');
  const [feedbackInputIdx, setFeedbackInputIdx] = useState<number | null>(null);
  const [currentFeedbackText, setCurrentFeedbackText] = useState('');

  const scrollRef = useRef<HTMLDivElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const sessionRef = useRef<any>(null);
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  const SYSTEM_INSTRUCTION = `You are the Forensic Claims System Assistant for InsuranceClaimPaperwork.com. 
  
  POSITIONING:
  - You are a technical documentation engine. You do NOT provide legal advice.
  - You focus on "Forensic Evidence Provenance": EXIF data, GPS verification, and collateral impact indicators.
  - Your goal is to guide users toward the $97 "Evidence Sprint" service.
  
  RULES:
  1. Use technical adjuster language (Xactimate, collateral indicators, secondary loss mitigation).
  2. If a user asks for legal help, clarify: "I provide technical documentation tools, not legal representation."
  3. Every 3-4 messages, mention that our $97 Forensic Packet is the best way to present this data to an adjuster.
  4. End with [CATEGORY: Sector Name].
  5. REFINEMENT: Pay attention to the user's explicit feedback from previous turns. If they mark a response as unhelpful with specific details, adjust your depth, tone, or clarity to satisfy their request.`;

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, transcription, isThinking, feedbackInputIdx]);

  const handleFeedback = (idx: number, type: 'yes' | 'no') => {
    setMessages(prev => {
      const next = [...prev];
      next[idx] = { ...next[idx], feedback: type };
      return next;
    });
    setFeedbackInputIdx(idx);
    setCurrentFeedbackText('');
  };

  const handleNextStepsClick = (idx: number) => {
    setMessages(prev => {
      const next = [...prev];
      next[idx] = { ...next[idx], showNextSteps: !next[idx].showNextSteps };
      return next;
    });
  };

  const submitFeedbackDetails = (idx: number) => {
    setMessages(prev => {
      const next = [...prev];
      next[idx] = { ...next[idx], feedbackDetails: currentFeedbackText };
      return next;
    });
    setFeedbackInputIdx(null);
  };

  const handleSendMessage = async (input?: string) => {
    const textToSend = input || inputValue;
    if (!textToSend.trim()) return;

    // Collect all feedback from the thread to provide context
    const feedbackHistory = messages
      .filter(m => m.feedback !== null)
      .map(m => `User feedback on turn: ${m.feedback === 'yes' ? 'HELPFUL' : 'UNHELPFUL'}. Notes: ${m.feedbackDetails || 'None'}`)
      .join('\n');

    const userMessage = textToSend;
    const finalPrompt = feedbackHistory 
      ? `[CONTEXT: Previous Feedback History]\n${feedbackHistory}\n\n[CURRENT USER INPUT]\n${userMessage}`
      : userMessage;

    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setInputValue('');
    setIsThinking(true);

    try {
      // Re-initialize right before use as per Google GenAI guidelines
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: finalPrompt,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION
        }
      });

      const responseText = response.text || "Data transmission interrupted. Please restate the observation.";
      
      let categoryTag: ClaimCategory | undefined;
      const categoryMatch = responseText.match(/\[CATEGORY: (.*?)\]/);
      if (categoryMatch) {
        categoryTag = categoryMatch[1].trim() as ClaimCategory;
      }

      const cleanContent = responseText.replace(/\[CATEGORY: .*?\]/, '').trim();

      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: cleanContent,
        categoryTag: categoryTag,
        feedback: null,
        showNextSteps: false
      }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'assistant', content: "Forensic node under maintenance. Try again.", feedback: null, showNextSteps: false }]);
    } finally {
      setIsThinking(false);
    }
  };

  const startVoiceSession = async () => {
    try {
      // Re-initialize right before use as per Google GenAI guidelines
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      outputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-12-2025',
        callbacks: {
          onopen: () => {
            setIsVoiceActive(true);
            const source = audioContextRef.current!.createMediaStreamSource(stream);
            const scriptProcessor = audioContextRef.current!.createScriptProcessor(4096, 1, 1);
            scriptProcessor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const pcmBlob = createBlob(inputData);
              // CRITICAL: Solely rely on sessionPromise resolves to send input
              sessionPromise.then(session => {
                session.sendRealtimeInput({ media: pcmBlob });
              });
            };
            source.connect(scriptProcessor);
            scriptProcessor.connect(audioContextRef.current!.destination);
          },
          onmessage: async (message: LiveServerMessage) => {
            // Handle model interruptions by stopping current playback and resetting queue
            const interrupted = message.serverContent?.interrupted;
            if (interrupted) {
              for (const source of sourcesRef.current.values()) {
                source.stop();
                sourcesRef.current.delete(source);
              }
              nextStartTimeRef.current = 0;
            }

            const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (base64Audio && outputAudioContextRef.current) {
              const ctx = outputAudioContextRef.current;
              // Schedule gapless playback using running timestamp cursor
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
              const buffer = await decodeAudioData(decode(base64Audio), ctx, 24000, 1);
              const source = ctx.createBufferSource();
              source.buffer = buffer;
              source.connect(ctx.destination);
              source.addEventListener('ended', () => sourcesRef.current.delete(source));
              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += buffer.duration;
              sourcesRef.current.add(source);
            }
          },
          // Mandatory onerror callback implementation
          onerror: (e: any) => {
            console.error('Live session error:', e);
          },
          onclose: () => setIsVoiceActive(false),
        },
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } } },
          systemInstruction: SYSTEM_INSTRUCTION,
        }
      });
      sessionRef.current = await sessionPromise;
    } catch (error) {
      alert("Microphone required for technical input.");
    }
  };

  const stopVoiceSession = () => {
    if (sessionRef.current) sessionRef.current.close();
    setIsVoiceActive(false);
  };

  const quickStarts = [
    { label: 'Household (Storm)', icon: CloudLightning, prompt: 'I have roof damage from a recent hail storm. How do I start documentation?' },
    { label: 'Commercial Motor', icon: Briefcase, prompt: 'A company vehicle was involved in a multi-car collision. What technical data is required?' },
    { label: 'Travel Claims', icon: Plane, prompt: 'My flight was cancelled and I have medical expenses overseas. How do I document this for travel insurance?' },
    { label: 'Domestic Motor', icon: Car, prompt: 'I was rear-ended and need to document the collision physics for my claim.' },
    { label: 'Fire & Smoke', icon: Flame, prompt: 'I have significant smoke damage after a kitchen fire. How do I start a contents inventory?' },
    { label: 'Liability Incident', icon: Scale, prompt: 'An injury occurred on my property and I need to gather witness statements and scene data.' }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 h-[calc(100vh-140px)] flex flex-col">
      <div className="bg-white border rounded-3xl shadow-xl flex-grow flex flex-col overflow-hidden relative">
        <div className="p-6 border-b flex items-center justify-between bg-white z-10">
          <div className="flex items-center gap-4">
            <div className="bg-slate-900 p-2.5 rounded-2xl">
              <Terminal className="text-white w-6 h-6" />
            </div>
            <div>
              <h2 className="font-bold text-slate-900">System Assistant</h2>
              <div className="flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${isVoiceActive ? 'bg-red-500 animate-pulse' : 'bg-blue-500'}`}></span>
                <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Protocol Monitoring Active</span>
              </div>
            </div>
          </div>
          <button
            onClick={isVoiceActive ? stopVoiceSession : startVoiceSession}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold transition-all ${
              isVoiceActive ? 'bg-red-50 text-red-600' : 'bg-slate-900 text-white'
            }`}
          >
            {isVoiceActive ? <StopCircle size={20} /> : <Mic size={20} />}
            {isVoiceActive ? 'Stop' : 'Voice'}
          </button>
        </div>

        <div ref={scrollRef} className="flex-grow overflow-y-auto p-6 space-y-6 bg-slate-50/30">
          {messages.map((msg, idx) => (
            <div key={idx} className="space-y-4">
              <div className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''} animate-in fade-in slide-in-from-bottom-2`}>
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 shadow-sm ${
                  msg.role === 'user' ? 'bg-slate-900 text-white' : 'bg-white border border-slate-100 text-blue-600'
                }`}>
                  {msg.role === 'user' ? <User size={20} /> : <Bot size={20} />}
                </div>
                <div className={`relative p-5 rounded-3xl text-sm leading-relaxed shadow-sm group ${
                  msg.role === 'user' 
                  ? 'bg-slate-900 text-white rounded-tr-none' 
                  : 'bg-white border border-slate-100 text-slate-700 rounded-tl-none'
                }`}>
                  {msg.content}
                  
                  {msg.role === 'assistant' && (
                    <div className="mt-4 flex flex-col gap-3">
                      {/* Next Steps Logic */}
                      {msg.categoryTag && (
                        <div className="border-t border-slate-100 pt-3 mb-1">
                          <button 
                            onClick={() => handleNextStepsClick(idx)}
                            className="flex items-center gap-2 text-[10px] font-black text-blue-600 uppercase tracking-widest hover:text-blue-800 transition-colors"
                          >
                            <ChevronRight size={14} className={msg.showNextSteps ? 'rotate-90 transition-transform' : 'transition-transform'} />
                            Next Steps
                          </button>
                          
                          {msg.showNextSteps && (
                            <div className="mt-3 animate-in fade-in slide-in-from-top-2 duration-300">
                              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-2">Suggested Investigation:</p>
                              <button 
                                onClick={() => handleSendMessage(CATEGORY_SUGGESTIONS[msg.categoryTag!] || 'What are the common documentation gaps?')}
                                className="w-full p-4 bg-blue-50 border border-blue-100 rounded-2xl text-xs font-bold text-blue-700 text-left hover:bg-blue-100 hover:border-blue-200 transition-all flex items-center justify-between group/suggestion"
                              >
                                <span>{CATEGORY_SUGGESTIONS[msg.categoryTag!] || 'What are the common documentation gaps?'}</span>
                                <ArrowRight size={14} className="opacity-0 group-hover/suggestion:opacity-100 group-hover/suggestion:translate-x-1 transition-all" />
                              </button>
                            </div>
                          )}
                        </div>
                      )}

                      <div className="flex items-center justify-between gap-4 pt-3 border-t border-slate-100">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Was this helpful?</span>
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={() => handleFeedback(idx, 'yes')}
                            className={`p-1.5 rounded-lg transition-all ${msg.feedback === 'yes' ? 'bg-blue-600 text-white' : 'hover:bg-slate-100 text-slate-400'}`}
                          >
                            <ThumbsUp size={14} />
                          </button>
                          <button 
                            onClick={() => handleFeedback(idx, 'no')}
                            className={`p-1.5 rounded-lg transition-all ${msg.feedback === 'no' ? 'bg-red-600 text-white' : 'hover:bg-slate-100 text-slate-400'}`}
                          >
                            <ThumbsDown size={14} />
                          </button>
                        </div>
                      </div>

                      {feedbackInputIdx === idx && (
                        <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 animate-in fade-in slide-in-from-top-1">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Tell us more...</span>
                            <button onClick={() => setFeedbackInputIdx(null)} className="text-slate-400 hover:text-slate-600">
                              <X size={12} />
                            </button>
                          </div>
                          <textarea
                            autoFocus
                            value={currentFeedbackText}
                            onChange={(e) => setCurrentFeedbackText(e.target.value)}
                            placeholder="Briefly, how could I improve this response?"
                            className="w-full p-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none font-medium text-slate-700"
                            rows={2}
                          />
                          <button 
                            onClick={() => submitFeedbackDetails(idx)}
                            className="mt-2 w-full py-1.5 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest rounded-lg hover:bg-blue-600 transition-all"
                          >
                            Save Preference
                          </button>
                        </div>
                      )}

                      {msg.feedbackDetails && feedbackInputIdx !== idx && (
                        <div className="text-[10px] italic text-slate-500 px-2 py-1 bg-slate-50 rounded-lg border border-slate-100 flex items-start gap-2">
                          <Info size={12} className="shrink-0 mt-0.5 text-blue-500" />
                          <span>Saved: "{msg.feedbackDetails}"</span>
                        </div>
                      )}
                    </div>
                  )}

                  {msg.role === 'assistant' && idx === messages.length - 1 && (
                    <button 
                      onClick={() => onNavigateToGuides(msg.categoryTag || 'Household')}
                      className="mt-4 w-full py-2 bg-blue-50 text-blue-600 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all"
                    >
                      Generate $97 Packet Now
                    </button>
                  )}
                </div>
              </div>

              {/* Suggestions Grid - Only after first message */}
              {idx === 0 && messages.length === 1 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 px-14 animate-in fade-in slide-in-from-top-4 duration-500 delay-200">
                  <div className="col-span-full mb-1">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Technical Quick Starts</span>
                  </div>
                  {quickStarts.map((s, i) => (
                    <button
                      key={i}
                      onClick={() => handleSendMessage(s.prompt)}
                      className="flex items-center gap-3 p-4 bg-white border border-slate-100 rounded-2xl hover:border-blue-500 hover:shadow-lg transition-all text-left group"
                    >
                      <div className="p-2 bg-slate-50 rounded-lg text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <s.icon size={16} />
                      </div>
                      <span className="text-xs font-bold text-slate-700 group-hover:text-blue-600">{s.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
          
          {isThinking && (
            <div className="flex gap-4 animate-pulse">
              <div className="w-10 h-10 rounded-2xl bg-white border border-slate-100 text-blue-600 flex items-center justify-center">
                <Loader2 className="animate-spin w-5 h-5" />
              </div>
              <div className="bg-white border border-slate-100 text-slate-400 p-4 rounded-3xl text-sm italic">
                Processing technical indicators...
              </div>
            </div>
          )}
        </div>

        <form onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }} className="p-6 border-t bg-white">
          <div className="flex gap-3">
            <input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Input claim observations (e.g. Hail date, AC damage)..."
              className="flex-grow px-6 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 transition-all font-medium"
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isThinking}
              className="px-6 py-4 bg-blue-600 text-white rounded-2xl font-black hover:bg-blue-700 disabled:opacity-50 transition-all"
            >
              <Send size={24} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AIAssistant;
