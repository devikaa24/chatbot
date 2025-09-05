import { useState } from "react";
import { TrendingUp, X, Calculator, PieChart, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface ClaimsPredictorProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ClaimsPredictor = ({ isOpen, onClose }: ClaimsPredictorProps) => {
  const [age, setAge] = useState("");
  const [condition, setCondition] = useState("");
  const [treatment, setTreatment] = useState("");
  const [hospital, setHospital] = useState("");
  const [coverage, setCoverage] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [prediction, setPrediction] = useState({ amount: 0, probability: 0, recommendation: "" });

  if (!isOpen) return null;

  const calculateClaim = () => {
    if (!age || !condition) {
      alert("Please fill in all required fields");
      return;
    }

    const claimAmounts = {
      heart: { min: 10000, max: 25000 },
      cancer: { min: 15000, max: 50000 },
      diabetes: { min: 2000, max: 8000 },
      respiratory: { min: 5000, max: 15000 },
      other: { min: 3000, max: 10000 }
    };

    const recommendations = {
      heart: "Cardiac treatments are typically well-covered, but consider supplemental coverage for specialized procedures.",
      cancer: "Oncology treatments can be expensive - review your annual limits and consider critical illness riders.",
      diabetes: "While coverage is generally good for diabetes, ensure medication and regular checkups are included.",
      respiratory: "Respiratory conditions often require ongoing care - verify your coverage for long-term treatments.",
      other: "Based on your inputs, we recommend reviewing your coverage to ensure adequate protection."
    };

    const amount = claimAmounts[condition as keyof typeof claimAmounts] || { min: 5000, max: 15000 };
    const claimValue = Math.floor(Math.random() * (amount.max - amount.min + 1)) + amount.min;
    const approvalProb = 80 + Math.floor(Math.random() * 16); // 80-95%

    setPrediction({
      amount: claimValue,
      probability: approvalProb,
      recommendation: recommendations[condition as keyof typeof recommendations] || recommendations.other
    });

    setShowResult(true);
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-elegant">
        <div className="p-6 border-b flex items-center justify-between bg-gradient-primary text-white rounded-t-2xl">
          <div className="flex items-center gap-3">
            <TrendingUp className="w-6 h-6" />
            <h2 className="text-2xl font-bold">Claims Predictor Engine</h2>
          </div>
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/20" onClick={onClose}>
            <X className="w-6 h-6" />
          </Button>
        </div>

        <div className="p-6 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="age">Age *</Label>
            <Input
              id="age"
              type="number"
              min="18"
              max="100"
              placeholder="Enter your age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="border-primary/20 focus:border-primary"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="condition">Medical Condition *</Label>
            <Select value={condition} onValueChange={setCondition}>
              <SelectTrigger className="border-primary/20 focus:border-primary">
                <SelectValue placeholder="Select condition" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="heart">Heart Disease</SelectItem>
                <SelectItem value="cancer">Cancer</SelectItem>
                <SelectItem value="diabetes">Diabetes</SelectItem>
                <SelectItem value="respiratory">Respiratory Disease</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="treatment">Treatment Type</Label>
            <Select value={treatment} onValueChange={setTreatment}>
              <SelectTrigger className="border-primary/20 focus:border-primary">
                <SelectValue placeholder="Select treatment" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="surgery">Surgery</SelectItem>
                <SelectItem value="chemotherapy">Chemotherapy</SelectItem>
                <SelectItem value="radiotherapy">Radiotherapy</SelectItem>
                <SelectItem value="medication">Medication</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="hospital">Hospital Class</Label>
            <Select value={hospital} onValueChange={setHospital}>
              <SelectTrigger className="border-primary/20 focus:border-primary">
                <SelectValue placeholder="Select class" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="A">Class A</SelectItem>
                <SelectItem value="B1">Class B1</SelectItem>
                <SelectItem value="private">Private Hospital</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="coverage">Current Coverage</Label>
            <Select value={coverage} onValueChange={setCoverage}>
              <SelectTrigger className="border-primary/20 focus:border-primary">
                <SelectValue placeholder="Select coverage" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="basic">Basic MediShield</SelectItem>
                <SelectItem value="public">Public Hospital Plan</SelectItem>
                <SelectItem value="private">Private Hospital Plan</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            onClick={calculateClaim}
            className="w-full rounded-xl shadow-elegant hover:shadow-glow transition-all duration-300"
            size="lg"
          >
            <Calculator className="w-5 h-5 mr-2" />
            Calculate Claim Estimate
          </Button>

          {showResult && (
            <div className="bg-primary-light border border-primary/20 rounded-xl p-6 animate-slide-in">
              <div className="flex items-center gap-3 mb-6">
                <PieChart className="w-6 h-6 text-primary" />
                <h3 className="text-xl font-bold text-primary">Claim Prediction Results</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-white rounded-lg p-4 text-center shadow-card">
                  <h4 className="text-sm font-medium text-muted-foreground mb-2">Estimated Claim Amount</h4>
                  <p className="text-2xl font-bold text-primary">${prediction.amount.toLocaleString()}</p>
                </div>
                <div className="bg-white rounded-lg p-4 text-center shadow-card">
                  <h4 className="text-sm font-medium text-muted-foreground mb-2">Approval Probability</h4>
                  <p className="text-2xl font-bold text-success">{prediction.probability}%</p>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 shadow-card">
                <div className="flex items-center gap-2 mb-3">
                  <Lightbulb className="w-5 h-5 text-warning" />
                  <h4 className="font-semibold text-foreground">Recommendation</h4>
                </div>
                <p className="text-muted-foreground">{prediction.recommendation}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};