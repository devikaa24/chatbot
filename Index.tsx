import { useState } from "react";
import { Header } from "@/components/Header";
import { NoticePopup } from "@/components/NoticePopup";
import { FeatureCards } from "@/components/FeatureCards";
import { PlanComparison } from "@/components/PlanComparison";
import { EnhancedChat } from "@/components/EnhancedChat";
import { ClaimsPredictor } from "@/components/ClaimsPredictor";
import { Footer } from "@/components/Footer";

const Index = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isClaimsPredictorOpen, setIsClaimsPredictorOpen] = useState(false);

  const scrollToComparison = () => {
    document.getElementById('comparison')?.scrollIntoView({
      behavior: 'smooth'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-light px-5 py-6 relative">
      {/* Subtle pattern background */}
      <div className="absolute inset-0 opacity-30 z-0">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: 'radial-gradient(rgba(220, 38, 38, 0.1) 1px, transparent 1px)',
            backgroundSize: '30px 30px'
          }}
        />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto">
        <Header />
        
        <NoticePopup />
        
        <main>
          <FeatureCards
            onPlanComparison={scrollToComparison}
            onPersonalAssistant={() => setIsChatOpen(true)}
            onClaimsPredictor={() => setIsClaimsPredictorOpen(true)}
          />
          
          <PlanComparison />
        </main>
        
        <Footer />
        
        <EnhancedChat
          isOpen={isChatOpen}
          onToggle={() => setIsChatOpen(!isChatOpen)}
        />
        
        <ClaimsPredictor
          isOpen={isClaimsPredictorOpen}
          onClose={() => setIsClaimsPredictorOpen(false)}
        />
      </div>
    </div>
  );
};

export default Index;
