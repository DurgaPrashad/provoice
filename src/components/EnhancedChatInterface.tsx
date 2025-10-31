import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Send, Volume2, Mic, VolumeX, MicOff, Lightbulb } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Message {
  role: "user" | "assistant";
  content: string;
}

// Conversation suggestions based on the document
const conversationSuggestions = [
  "How can you help me with accessibility?",
  "Tell me about your multilingual capabilities",
  "What languages do you support?",
  "How can I use you for learning?",
  "Explain a complex topic to me",
  "Help me practice pronunciation",
];

export const EnhancedChatInterface = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello! I'm VoiceFlow AI, your intelligent voice assistant. You can type or use the microphone to speak with me. I'll respond with both text and natural speech in your preferred language. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [selectedVoice, setSelectedVoice] = useState<SpeechSynthesisVoice | null>(null);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [speechRate, setSpeechRate] = useState("1");
  const [recognition, setRecognition] = useState<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  // Initialize speech recognition
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      const recognitionInstance = new SpeechRecognition();
      recognitionInstance.continuous = true;
      recognitionInstance.interimResults = true;
      recognitionInstance.lang = 'en-US';

      recognitionInstance.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0])
          .map((result: any) => result.transcript)
          .join('');

        setInput(transcript);

        // If final result, send message
        if (event.results[event.results.length - 1].isFinal) {
          setTimeout(() => {
            if (transcript.trim()) {
              handleSendMessage(transcript);
            }
          }, 500);
        }
      };

      recognitionInstance.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
        if (event.error === 'no-speech') {
          toast({
            title: "No speech detected",
            description: "Please try speaking again.",
          });
        } else {
          toast({
            title: "Voice input error",
            description: "Please check your microphone and try again.",
            variant: "destructive",
          });
        }
      };

      recognitionInstance.onend = () => {
        setIsListening(false);
      };

      setRecognition(recognitionInstance);
    }
  }, []);

  // Load available voices
  useEffect(() => {
    const loadVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices();
      setVoices(availableVoices);
      
      const englishVoice = availableVoices.find(v => v.lang.startsWith('en'));
      if (englishVoice) {
        setSelectedVoice(englishVoice);
      }
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      window.speechSynthesis.cancel();
      if (recognition) {
        recognition.stop();
      }
    };
  }, [recognition]);

  // Auto-scroll
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const speak = (text: string) => {
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }
    utterance.rate = parseFloat(speechRate);
    utterance.pitch = 1;
    utterance.volume = 1;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => {
      setIsSpeaking(false);
      toast({
        title: "Speech Error",
        description: "Failed to speak the text. Please try again.",
        variant: "destructive",
      });
    };

    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  const toggleVoiceInput = () => {
    if (!recognition) {
      toast({
        title: "Voice input not supported",
        description: "Your browser doesn't support voice input.",
        variant: "destructive",
      });
      return;
    }

    if (isListening) {
      recognition.stop();
      setIsListening(false);
    } else {
      try {
        recognition.start();
        setIsListening(true);
        toast({
          title: "Listening...",
          description: "Speak clearly into your microphone",
        });
      } catch (error) {
        console.error('Error starting recognition:', error);
        toast({
          title: "Could not start listening",
          description: "Please try again",
          variant: "destructive",
        });
      }
    }
  };

  const handleSendMessage = async (messageText?: string) => {
    const textToSend = messageText || input;
    if (!textToSend.trim() || isLoading) return;

    const userMessage: Message = { role: "user", content: textToSend };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    
    if (isListening) {
      recognition.stop();
      setIsListening(false);
    }

    setIsLoading(true);

    try {
      const history = messages.slice(-5);

      const { data, error } = await supabase.functions.invoke("gemini-chat", {
        body: { 
          message: textToSend,
          history: history.map(m => ({ role: m.role, content: m.content }))
        },
      });

      if (error) throw error;

      const aiMessage: Message = {
        role: "assistant",
        content: data.response,
      };

      setMessages((prev) => [...prev, aiMessage]);
      setTimeout(() => speak(data.response), 300);

    } catch (error) {
      console.error("Error:", error);
      toast({
        title: "Error",
        description: "Failed to get AI response. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInput(suggestion);
    handleSendMessage(suggestion);
  };

  const voicesByLanguage = voices.reduce((acc, voice) => {
    const lang = voice.lang.split('-')[0];
    if (!acc[lang]) acc[lang] = [];
    acc[lang].push(voice);
    return acc;
  }, {} as Record<string, SpeechSynthesisVoice[]>);

  return (
    <div className="flex flex-col h-full">
      {/* Header with Controls */}
      <div className="gradient-card border-b border-border p-4 rounded-t-2xl shadow-soft">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="flex items-center gap-3">
            {isListening && (
              <Badge className="bg-destructive animate-pulse">
                <Mic className="h-3 w-3 mr-1" />
                Listening...
              </Badge>
            )}
            {isSpeaking && (
              <Badge className="bg-secondary">
                <Volume2 className="h-3 w-3 mr-1" />
                Speaking...
              </Badge>
            )}
          </div>
          
          <div className="flex gap-2 w-full sm:w-auto">
            <Select
              value={selectedVoice?.name}
              onValueChange={(name) => {
                const voice = voices.find((v) => v.name === name);
                if (voice) setSelectedVoice(voice);
              }}
            >
              <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue placeholder="Select voice" />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(voicesByLanguage).map(([lang, langVoices]) => (
                  <div key={lang}>
                    <div className="px-2 py-1.5 text-sm font-semibold text-muted-foreground">
                      {lang.toUpperCase()}
                    </div>
                    {langVoices.map((voice) => (
                      <SelectItem key={voice.name} value={voice.name}>
                        {voice.name}
                      </SelectItem>
                    ))}
                  </div>
                ))}
              </SelectContent>
            </Select>

            <Select value={speechRate} onValueChange={setSpeechRate}>
              <SelectTrigger className="w-[100px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="0.5">0.5x</SelectItem>
                <SelectItem value="0.75">0.75x</SelectItem>
                <SelectItem value="1">1x</SelectItem>
                <SelectItem value="1.25">1.25x</SelectItem>
                <SelectItem value="1.5">1.5x</SelectItem>
                <SelectItem value="2">2x</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <ScrollArea className="flex-1 p-4 sm:p-6" ref={scrollRef}>
        <div className="space-y-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.role === "user" ? "justify-end" : "justify-start"} animate-fadeIn`}
            >
              <div
                className={
                  message.role === "user"
                    ? "chat-bubble-user"
                    : "chat-bubble-ai"
                }
              >
                <p className="text-sm sm:text-base leading-relaxed whitespace-pre-wrap">
                  {message.content}
                </p>
                {message.role === "assistant" && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="mt-2 h-8"
                    onClick={() => speak(message.content)}
                    disabled={isSpeaking}
                  >
                    <Volume2 className="h-4 w-4 mr-1" />
                    Speak
                  </Button>
                )}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start animate-fadeIn">
              <div className="chat-bubble-ai">
                <div className="flex gap-1.5">
                  <div className="voice-wave w-1 h-4 bg-primary rounded-full" />
                  <div className="voice-wave w-1 h-4 bg-primary rounded-full" style={{ animationDelay: '0.2s' }} />
                  <div className="voice-wave w-1 h-4 bg-primary rounded-full" style={{ animationDelay: '0.4s' }} />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Smart Suggestions */}
        {messages.length === 1 && (
          <div className="mt-8 space-y-3 animate-fade-in">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Lightbulb className="h-4 w-4" />
              <span className="font-medium">Try asking:</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {conversationSuggestions.map((suggestion, idx) => (
                <Button
                  key={idx}
                  variant="outline"
                  className="justify-start text-left h-auto py-3 px-4 hover:bg-primary/5 hover:border-primary transition-smooth"
                  onClick={() => handleSuggestionClick(suggestion)}
                >
                  {suggestion}
                </Button>
              ))}
            </div>
          </div>
        )}
      </ScrollArea>

      {/* Input Area */}
      <div className="gradient-card border-t border-border p-4 rounded-b-2xl shadow-soft">
        {isSpeaking && (
          <div className="mb-3 flex items-center justify-between bg-secondary/10 rounded-lg p-3">
            <div className="flex items-center gap-2">
              <div className="flex gap-1">
                <div className="voice-wave w-1 h-4 bg-secondary rounded-full" />
                <div className="voice-wave w-1 h-4 bg-secondary rounded-full" style={{ animationDelay: '0.15s' }} />
                <div className="voice-wave w-1 h-4 bg-secondary rounded-full" style={{ animationDelay: '0.3s' }} />
              </div>
              <span className="text-sm font-medium">Speaking...</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={stopSpeaking}
            >
              <VolumeX className="h-4 w-4 mr-1" />
              Stop
            </Button>
          </div>
        )}
        
        <div className="flex gap-2">
          <Button
            onClick={toggleVoiceInput}
            disabled={isLoading}
            variant={isListening ? "destructive" : "outline"}
            size="icon"
            className={isListening ? "animate-pulse" : ""}
            aria-label={isListening ? "Stop listening" : "Start voice input"}
          >
            {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
          </Button>
          
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={isListening ? "Listening..." : "Type your message or use the mic..."}
            disabled={isLoading || isListening}
            className="flex-1 text-base"
            aria-label="Chat message input"
          />
          
          <Button
            onClick={() => handleSendMessage()}
            disabled={isLoading || !input.trim() || isListening}
            className="gradient-primary"
            size="icon"
            aria-label="Send message"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
        
        <p className="text-xs text-muted-foreground mt-2 text-center">
          {isListening ? "Speak clearly into your microphone" : "Press Enter to send • Use mic for voice input"}
        </p>
      </div>
    </div>
  );
};
