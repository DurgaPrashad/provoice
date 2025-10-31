import { EnhancedChatInterface } from "@/components/EnhancedChatInterface";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowLeft, MessageSquare } from "lucide-react";

const Chat = () => {
  return (
    <div className="min-h-screen gradient-hero">
      <div className="container mx-auto px-4 py-4 sm:py-8">
        {/* Header */}
        <div className="mb-6">
          <Link to="/">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>
          
          <div className="text-center">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="p-3 rounded-2xl gradient-primary shadow-glow">
                <MessageSquare className="h-8 w-8 text-white" />
              </div>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold mb-2 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
              VoiceFlow AI Assistant
            </h1>
            <p className="text-muted-foreground">
              Speak or type to start your conversation
            </p>
          </div>
        </div>

        {/* Main Chat Interface */}
        <div className="max-w-6xl mx-auto">
          <div className="bg-card rounded-2xl shadow-soft overflow-hidden h-[calc(100vh-240px)] min-h-[500px]">
            <EnhancedChatInterface />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
