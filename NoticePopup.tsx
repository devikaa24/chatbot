import { useState } from "react";
import { Bell, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export const NoticePopup = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-gradient-to-r from-warning/10 to-warning/5 border border-warning/30 p-6 mx-auto my-5 w-full max-w-4xl rounded-xl relative shadow-card animate-slide-in">
      <Button
        variant="ghost"
        size="icon"
        className="absolute top-2 right-2 text-warning hover:bg-warning/10"
        onClick={() => setIsVisible(false)}
      >
        <X className="w-5 h-5" />
      </Button>
      
      <div className="flex items-start gap-5">
        <Bell className="w-8 h-8 text-warning mt-1 animate-pulse-glow" />
        <div>
          <h3 className="text-warning font-semibold text-lg mb-2">Your Plan Update</h3>
          <p className="text-foreground mb-1">
            Based on your recent activity, <strong>MediShield Life premiums</strong> have changed as of June 2025.
          </p>
          <p className="text-muted-foreground">
            Ask me: <em>"How does this affect my current plan?"</em>
          </p>
        </div>
      </div>
    </div>
  );
};