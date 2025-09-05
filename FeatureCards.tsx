import { Calculator, Bot, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FeatureCardsProps {
  onPlanComparison: () => void;
  onPersonalAssistant: () => void;
  onClaimsPredictor: () => void;
}

export const FeatureCards = ({ onPlanComparison, onPersonalAssistant, onClaimsPredictor }: FeatureCardsProps) => {
  return (
    <section className="my-10 max-w-6xl mx-auto">
      <h2 className="text-3xl text-primary mb-8 text-center font-bold relative after:content-[''] after:absolute after:bottom-[-10px] after:left-1/2 after:transform after:-translate-x-1/2 after:w-20 after:h-1 after:bg-accent after:rounded-full">
        Find Your Perfect Health Coverage
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card rounded-2xl p-8 text-center shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-3 cursor-pointer relative overflow-hidden group border-t-4 border-primary">
          <div className="absolute inset-0 bg-gradient-light opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="relative z-10">
            <Calculator className="w-12 h-12 text-primary mx-auto mb-5 group-hover:scale-110 transition-transform duration-300" />
            <h3 className="text-xl font-semibold text-foreground mb-3">Plan Comparison</h3>
            <p className="text-muted-foreground mb-4">Compare multiple plans side-by-side</p>
            <Button variant="feature" onClick={onPlanComparison}>
              Compare Plans
            </Button>
          </div>
        </div>

        <div className="bg-card rounded-2xl p-8 text-center shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-3 cursor-pointer relative overflow-hidden group border-t-4 border-primary">
          <div className="absolute inset-0 bg-gradient-light opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="relative z-10">
            <Bot className="w-12 h-12 text-primary mx-auto mb-5 group-hover:scale-110 transition-transform duration-300" />
            <h3 className="text-xl font-semibold text-foreground mb-3">Your AI Assistant</h3>
            <p className="text-muted-foreground mb-4">24/7 personalized guidance</p>
            <Button variant="feature" onClick={onPersonalAssistant}>
              Start Chat
            </Button>
          </div>
        </div>

        <div className="bg-card rounded-2xl p-8 text-center shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-3 cursor-pointer relative overflow-hidden group border-t-4 border-primary">
          <div className="absolute inset-0 bg-gradient-light opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="relative z-10">
            <TrendingUp className="w-12 h-12 text-primary mx-auto mb-5 group-hover:scale-110 transition-transform duration-300" />
            <h3 className="text-xl font-semibold text-foreground mb-3">Claims Predictor</h3>
            <p className="text-muted-foreground mb-4">Estimate your potential claims</p>
            <Button variant="feature" onClick={onClaimsPredictor}>
              Predict Claims
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};