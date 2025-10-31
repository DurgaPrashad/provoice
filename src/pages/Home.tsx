import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { MessageSquare, Mic, Languages, Sparkles, ArrowRight, CheckCircle } from "lucide-react";
import heroImage from "@/assets/hero-voice-ai.jpg";
import accessibilityIcon from "@/assets/accessibility-icon.jpg";
import productivityIcon from "@/assets/productivity-icon.jpg";
import educationIcon from "@/assets/education-icon.jpg";

const Home = () => {
  return (
    <div className="min-h-screen gradient-hero">
      {/* Hero Section */}
      <section className="container mx-auto px-4 pt-20 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">Powered by Google Gemini AI</span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
                VoiceFlow AI
              </span>
              <br />
              <span className="text-foreground">Your Intelligent Voice Assistant</span>
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed max-w-xl">
              Experience natural conversations with AI-powered responses and crystal-clear text-to-speech synthesis. 
              Speak naturally, get instant answers, and hear them in over 40 languages.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <Link to="/chat">
                <Button size="lg" className="gradient-primary text-lg px-8 py-6 shadow-glow hover:shadow-glow hover-scale">
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 hover-scale">
                Learn More
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="flex flex-wrap gap-8 pt-8 text-sm">
              <div>
                <div className="text-3xl font-bold text-primary">40+</div>
                <div className="text-muted-foreground">Languages</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-secondary">220+</div>
                <div className="text-muted-foreground">Voice Variants</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent">95%</div>
                <div className="text-muted-foreground">Accuracy</div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative animate-scale-in">
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-20 blur-3xl rounded-full"></div>
            <img 
              src={heroImage} 
              alt="AI Voice Assistant Technology"
              className="relative rounded-2xl shadow-soft w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Why Choose <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">VoiceFlow AI</span>?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Advanced AI technology meets intuitive design for seamless voice interactions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Feature 1 */}
          <Card className="p-6 gradient-card border shadow-soft hover:shadow-glow transition-smooth hover-scale">
            <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4">
              <MessageSquare className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">AI Conversations</h3>
            <p className="text-muted-foreground">
              Context-aware responses powered by Google Gemini for natural, intelligent interactions
            </p>
          </Card>

          {/* Feature 2 */}
          <Card className="p-6 gradient-card border shadow-soft hover:shadow-glow transition-smooth hover-scale">
            <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-4">
              <Mic className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Voice Input</h3>
            <p className="text-muted-foreground">
              Speak naturally with real-time speech recognition for hands-free interaction
            </p>
          </Card>

          {/* Feature 3 */}
          <Card className="p-6 gradient-card border shadow-soft hover:shadow-glow transition-smooth hover-scale">
            <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center mb-4">
              <Languages className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Multilingual</h3>
            <p className="text-muted-foreground">
              Support for 40+ languages with natural pronunciation and cultural accuracy
            </p>
          </Card>

          {/* Feature 4 */}
          <Card className="p-6 gradient-card border shadow-soft hover:shadow-glow transition-smooth hover-scale">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Smart Suggestions</h3>
            <p className="text-muted-foreground">
              AI-powered conversation prompts to help you get the most out of every interaction
            </p>
          </Card>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Transforming How You <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Communicate</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From education to business, VoiceFlow AI empowers everyone
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Use Case 1: Accessibility */}
          <Card className="overflow-hidden gradient-card border shadow-soft hover:shadow-glow transition-smooth hover-scale">
            <img 
              src={accessibilityIcon} 
              alt="Digital Accessibility Features"
              className="w-full h-48 object-cover"
            />
            <div className="p-6 space-y-4">
              <h3 className="text-2xl font-bold">Digital Accessibility</h3>
              <p className="text-muted-foreground">
                Empowering users with visual impairments, dyslexia, and motor disabilities through natural voice interactions
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">WCAG 2.2 AA compliant interface</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Screen reader compatibility</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Keyboard navigation support</span>
                </li>
              </ul>
            </div>
          </Card>

          {/* Use Case 2: Productivity */}
          <Card className="overflow-hidden gradient-card border shadow-soft hover:shadow-glow transition-smooth hover-scale">
            <img 
              src={productivityIcon} 
              alt="Business Productivity with AI"
              className="w-full h-48 object-cover"
            />
            <div className="p-6 space-y-4">
              <h3 className="text-2xl font-bold">Business Productivity</h3>
              <p className="text-muted-foreground">
                Streamline workflows with voice-powered assistance for meetings, documentation, and customer support
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Meeting transcription & summaries</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Automated customer service</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Hands-free documentation</span>
                </li>
              </ul>
            </div>
          </Card>

          {/* Use Case 3: Education */}
          <Card className="overflow-hidden gradient-card border shadow-soft hover:shadow-glow transition-smooth hover-scale">
            <img 
              src={educationIcon} 
              alt="Education and Learning with AI"
              className="w-full h-48 object-cover"
            />
            <div className="p-6 space-y-4">
              <h3 className="text-2xl font-bold">Education & Learning</h3>
              <p className="text-muted-foreground">
                Enhance learning experiences with interactive AI tutoring and multilingual language practice
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Interactive AI tutoring</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Language pronunciation practice</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Audio textbook narration</span>
                </li>
              </ul>
            </div>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <Card className="gradient-primary p-12 text-center shadow-glow">
          <div className="max-w-3xl mx-auto space-y-6 text-white">
            <h2 className="text-4xl sm:text-5xl font-bold">
              Ready to Experience Natural Voice AI?
            </h2>
            <p className="text-xl opacity-90">
              Join thousands of users transforming how they interact with technology
            </p>
            <Link to="/chat">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-6 mt-4 hover-scale">
                Start Your Conversation Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>© 2025 VoiceFlow AI. Powered by Google Gemini AI Technology.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
