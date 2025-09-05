import { useState } from "react";
import { Building, Hospital, ExternalLink, CheckCircle, Scale, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Plan {
  id: string;
  name: string;
  provider: string;
  coverage: string;
  premium: string;
  hospitalClass: string;
  type: 'private' | 'public';
  icon: 'building' | 'hospital';
  link: string;
  details: {
    deductible: string;
    copay: string;
    annualLimit: string;
    preExisting: string;
    maternity: string;
  };
}

const plans: Plan[] = [
  {
    id: 'ntuc',
    name: 'Enhanced IncomeShield',
    provider: 'NTUC Income',
    coverage: 'Up to Class A',
    premium: '$300/year',
    hospitalClass: 'Private',
    type: 'private',
    icon: 'building',
    link: 'https://www.income.com.sg/health-insurance/enhanced-incomeshield',
    details: {
      deductible: '$3,500',
      copay: '10%',
      annualLimit: 'No limit',
      preExisting: '1 year waiting',
      maternity: 'Not covered'
    }
  },
  {
    id: 'ge',
    name: 'Great SupremeHealth',
    provider: 'Great Eastern',
    coverage: 'Up to Class B1',
    premium: '$250/year',
    hospitalClass: 'Public',
    type: 'public',
    icon: 'hospital',
    link: 'https://www.greateasternlife.com/sg/en/personal-insurance/our-products/health-insurance/great-supremehealth.html',
    details: {
      deductible: '$2,000',
      copay: '15%',
      annualLimit: '$500,000',
      preExisting: 'Covered after 3 years',
      maternity: 'Covered with rider'
    }
  },
  {
    id: 'axa',
    name: 'AXA Shield',
    provider: 'AXA',
    coverage: 'Up to Class A',
    premium: '$320/year',
    hospitalClass: 'Private',
    type: 'private',
    icon: 'building',
    link: 'https://myaxa-singapore.cdn.axa-contento-118412.eu/myaxa-singapore%2Fb9c21620-b268-4d00-968b-72a3b07f3f35_axa+shield+brochure.pdf',
    details: {
      deductible: '$3,000',
      copay: '5%',
      annualLimit: 'No limit',
      preExisting: 'Not covered',
      maternity: 'Covered with rider'
    }
  },
  {
    id: 'prudential',
    name: 'PRUShield',
    provider: 'Prudential',
    coverage: 'Up to Class B1',
    premium: '$270/year',
    hospitalClass: 'Public',
    type: 'public',
    icon: 'hospital',
    link: 'https://www.prudential.com.sg/products/health-insurance/medical/prushield',
    details: {
      deductible: '$2,500',
      copay: '10%',
      annualLimit: '$1,000,000',
      preExisting: 'Covered after 2 years',
      maternity: 'Covered with rider'
    }
  },
  {
    id: 'raffles',
    name: 'Raffles Shield',
    provider: 'Raffles Health',
    coverage: 'Up to Class A',
    premium: '$310/year',
    hospitalClass: 'Private',
    type: 'private',
    icon: 'building',
    link: 'https://www.raffleshealthinsurance.com/integrated-shield-plan',
    details: {
      deductible: '$3,200',
      copay: '8%',
      annualLimit: 'No limit',
      preExisting: 'Covered after 1 year',
      maternity: 'Not covered'
    }
  },
  {
    id: 'singlife',
    name: 'Singlife Shield',
    provider: 'Singlife',
    coverage: 'Up to Class B1',
    premium: '$260/year',
    hospitalClass: 'Public',
    type: 'public',
    icon: 'hospital',
    link: 'https://singlife.com/en/medical-insurance/shield',
    details: {
      deductible: '$1,800',
      copay: '12%',
      annualLimit: '$750,000',
      preExisting: 'Covered after 3 years',
      maternity: 'Covered with rider'
    }
  }
];

export const PlanComparison = () => {
  const [filter, setFilter] = useState<'all' | 'private' | 'public'>('all');
  const [selectedPlans, setSelectedPlans] = useState<string[]>([]);
  const [showComparison, setShowComparison] = useState(false);

  const filteredPlans = plans.filter(plan => filter === 'all' || plan.type === filter);

  const togglePlanSelection = (planId: string) => {
    if (selectedPlans.includes(planId)) {
      setSelectedPlans(selectedPlans.filter(id => id !== planId));
    } else if (selectedPlans.length < 3) {
      setSelectedPlans([...selectedPlans, planId]);
    } else {
      alert("You can compare up to 3 plans at a time");
    }
  };

  const getSelectedPlanDetails = () => {
    return plans.filter(plan => selectedPlans.includes(plan.id));
  };

  return (
    <section className="bg-white rounded-2xl p-8 my-10 max-w-6xl mx-auto shadow-card" id="comparison">
      <h2 className="text-3xl text-primary mb-8 text-center font-bold relative after:content-[''] after:absolute after:bottom-[-10px] after:left-1/2 after:transform after:-translate-x-1/2 after:w-20 after:h-1 after:bg-accent after:rounded-full">
        Integrated Shield Plan Comparison
      </h2>
      
      {/* Filter Buttons */}
      <div className="flex justify-center gap-4 mb-8 flex-wrap">
        <Button
          variant={filter === 'all' ? 'default' : 'filter'}
          onClick={() => setFilter('all')}
          className="rounded-full"
        >
          All Plans
        </Button>
        <Button
          variant={filter === 'private' ? 'default' : 'filter'}
          onClick={() => setFilter('private')}
          className="rounded-full"
        >
          Private Hospitals
        </Button>
        <Button
          variant={filter === 'public' ? 'default' : 'filter'}
          onClick={() => setFilter('public')}
          className="rounded-full"
        >
          Public Hospitals
        </Button>
      </div>

      {/* Plan Selection */}
      <div className="flex justify-center gap-4 mb-8 flex-wrap">
        {plans.map((plan) => (
          <Button
            key={plan.id}
            variant={selectedPlans.includes(plan.id) ? 'default' : 'outline'}
            onClick={() => togglePlanSelection(plan.id)}
            className="flex items-center gap-2"
          >
            {plan.icon === 'building' ? <Building className="w-4 h-4" /> : <Hospital className="w-4 h-4" />}
            {plan.provider}
          </Button>
        ))}
      </div>

      <Button
        variant="compare"
        disabled={selectedPlans.length < 2}
        onClick={() => setShowComparison(true)}
        className="mx-auto block mb-8 rounded-full"
      >
        <Scale className="w-4 h-4 mr-2" />
        Compare {selectedPlans.length > 1 ? `${selectedPlans.length} Plans` : 'Selected Plans'}
      </Button>

      {/* Plans Table */}
      <div className="overflow-x-auto rounded-xl shadow-card">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-primary text-white">
              <th className="p-4 text-left font-semibold">Provider</th>
              <th className="p-4 text-left font-semibold">Coverage</th>
              <th className="p-4 text-left font-semibold">Premium</th>
              <th className="p-4 text-left font-semibold">Hospital Class</th>
              <th className="p-4 text-left font-semibold">Plan Link</th>
            </tr>
          </thead>
          <tbody>
            {filteredPlans.map((plan, index) => (
              <tr
                key={plan.id}
                className={`${
                  index % 2 === 0 ? 'bg-gray-50' : 'bg-white'
                } hover:bg-primary-light/20 transition-colors border-l-4 ${
                  plan.type === 'private' ? 'border-l-purple-500' : 'border-l-teal-500'
                }`}
              >
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    {plan.icon === 'building' ? <Building className="w-5 h-5 text-primary" /> : <Hospital className="w-5 h-5 text-primary" />}
                    <span className="font-medium">{plan.provider}</span>
                  </div>
                </td>
                <td className="p-4">{plan.coverage}</td>
                <td className="p-4 font-semibold text-primary">{plan.premium}</td>
                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      plan.type === 'private'
                        ? 'bg-purple-100 text-purple-700'
                        : 'bg-teal-100 text-teal-700'
                    }`}
                  >
                    {plan.hospitalClass}
                  </span>
                </td>
                <td className="p-4">
                  <a
                    href={plan.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-primary/80 font-medium flex items-center gap-2 transition-colors"
                  >
                    View Plan
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Detailed Comparison Modal */}
      {showComparison && selectedPlans.length > 1 && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto shadow-elegant">
            <div className="p-6 border-b flex items-center justify-between bg-gradient-primary text-white rounded-t-2xl">
              <h3 className="text-2xl font-bold">Plan Comparison</h3>
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/20" onClick={() => setShowComparison(false)}>
                <X className="w-6 h-6" />
              </Button>
            </div>
            
            <div className="p-6 overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b-2 border-primary/20">
                    <th className="p-4 text-left bg-primary-light font-semibold text-primary">Features</th>
                    {getSelectedPlanDetails().map((plan) => (
                      <th key={plan.id} className="p-4 text-center bg-primary text-white">
                        <div className="flex items-center justify-center gap-2">
                          {plan.icon === 'building' ? <Building className="w-5 h-5" /> : <Hospital className="w-5 h-5" />}
                          {plan.provider}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: 'Coverage', key: 'coverage' },
                    { name: 'Annual Premium', key: 'premium' },
                    { name: 'Hospital Class', key: 'hospitalClass' },
                    { name: 'Deductible', key: 'deductible' },
                    { name: 'Co-payment', key: 'copay' },
                    { name: 'Annual Limit', key: 'annualLimit' },
                    { name: 'Pre-existing Conditions', key: 'preExisting' },
                    { name: 'Maternity Coverage', key: 'maternity' }
                  ].map((feature, index) => (
                    <tr key={feature.name} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                      <td className="p-4 font-medium bg-primary-light text-primary">{feature.name}</td>
                      {getSelectedPlanDetails().map((plan) => (
                        <td key={plan.id} className="p-4 text-center">
                          {['deductible', 'copay', 'annualLimit', 'preExisting', 'maternity'].includes(feature.key)
                            ? plan.details[feature.key as keyof typeof plan.details]
                            : feature.key === 'coverage' ? plan.coverage
                            : feature.key === 'premium' ? plan.premium
                            : feature.key === 'hospitalClass' ? plan.hospitalClass
                            : ''
                          }
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};