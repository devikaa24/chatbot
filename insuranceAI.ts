interface InsuranceQuery {
  keywords: string[];
  type: 'comparison' | 'claims' | 'premium' | 'recommendation' | 'upgrade' | 'general';
  response: string;
}

export const insuranceKnowledge: InsuranceQuery[] = [
  // Plan Comparisons
  {
    keywords: ['compare', 'ntuc', 'prudential', 'plans'],
    type: 'comparison',
    response: `Based on your request, here's a comparison between NTUC Income and Prudential:

**Coverage:** NTUC covers up to Class A (private), Prudential covers up to Class B1 (public)
**Premium:** NTUC $300/year, Prudential $270/year  
**Annual Limit:** NTUC has no limit, Prudential has $1M limit
**Pre-existing Conditions:** NTUC has 1-year waiting period, Prudential has 2-year waiting period
**Deductible:** NTUC $3,500, Prudential $2,500
**Co-payment:** NTUC 10%, Prudential 10%

Which aspect would you like more details on?`
  },
  
  {
    keywords: ['compare', 'great eastern', 'axa', 'plans'],
    type: 'comparison',
    response: `Here's a comparison between Great Eastern and AXA:

**Coverage:** Great Eastern covers Class B1 (public), AXA covers Class A (private)
**Premium:** Great Eastern $250/year, AXA $320/year
**Annual Limit:** Great Eastern $500K, AXA no limit
**Co-payment:** Great Eastern 15%, AXA 5%
**Maternity:** Both offer coverage with riders

Would you like me to show you how these compare with Prudential plans?`
  },

  // Premium Changes
  {
    keywords: ['june 2025', 'changes', 'premium', 'affect', 'plan'],
    type: 'premium',
    response: `The MediShield Life premium changes in June 2025 affect different age groups differently:

**Ages 30-40:** Premiums increased by about 5%
**Ages 41-50:** Premiums increased by about 6%
**Ages 51-60:** Premiums increased by about 7%
**Over 60:** The increase is around 8%

**Good News:** Prudential's PRUShield plans have built-in premium stability features that help cushion these increases.

Would you like me to calculate your new premium based on your age group?`
  },

  // Claims Process
  {
    keywords: ['claim', 'file', 'hospital', 'stay', 'submit'],
    type: 'claims',
    response: `To file a claim with Prudential, follow these steps:

**1. Notify Prudential** within 30 days of hospitalization
**2. Submit required documents:**
   • Discharge summary
   • Itemized hospital bill
   • Doctor's referral letter
   • Your NRIC and policy number

**3. Use PruServices Digital** for faster processing
**4. Track your claim** via the Pulse app

**Tip:** For cashless admission, present your Prudential card at network hospitals.

Would you like me to send you the direct link to Prudential's e-claim portal?`
  },

  // Family Recommendations
  {
    keywords: ['family', 'children', 'best plan', 'recommend'],
    type: 'recommendation',
    response: `For families with young children, I recommend Prudential plans with:

**✓ Pediatric Coverage** including vaccinations and developmental checks
**✓ Lower Deductibles** for frequent minor claims ($2,500 vs $3,500+)
**✓ Maternity Riders** if planning more children
**✓ Family Discount** for multiple policies

**Recommended:** Prudential's **PRUShield Family Plan** offers:
- Comprehensive pediatric care
- Shared deductible across family members
- Coverage for congenital conditions

Shall I provide detailed pricing for your family size?`
  },

  // Policy Upgrades
  {
    keywords: ['upgrade', 'public', 'private', 'coverage'],
    type: 'upgrade',
    response: `To upgrade from public to private coverage with Prudential:

**Requirements:**
• Health declaration required
• Medical check-up for ages 40+
• No pre-existing claims in last 12 months

**Top Private Options:**
• **PRUShield Premier:** Class A coverage, $350/year
• **PRUShield Elite:** Enhanced benefits, $420/year

**Upgrade Process:**
1. Submit application during annual enrollment (Nov-Dec)
2. Complete health assessment
3. Policy takes effect January 1st

**Benefits:** Access to private specialists, shorter waiting times, private room coverage.

Would you like to see a detailed comparison of our private plan options?`
  },

  // General Prudential Information
  {
    keywords: ['prudential', 'about', 'benefits'],
    type: 'general',
    response: `**Why Choose Prudential PRUShield?**

**✓ Trusted Since 1938** - 85+ years of insurance excellence
**✓ Largest Network** - 1,800+ panel doctors and specialists  
**✓ Fast Claims** - 95% of claims processed within 14 days
**✓ Digital First** - Pulse app for everything from claims to appointments
**✓ 24/7 Support** - Round-the-clock customer service

**Our Promise:** "We Do" - committed to being there when you need us most.

What specific aspect of our coverage would you like to explore?`
  },

  // Deductibles and Co-payments
  {
    keywords: ['deductible', 'co-payment', 'out of pocket'],
    type: 'general',
    response: `**Understanding Prudential PRUShield Costs:**

**Deductible:** $2,500 (lowest among major insurers)
**Co-payment:** 10% after deductible
**Annual Out-of-Pocket Limit:** $3,000 maximum

**Example:** For a $10,000 hospital bill:
• You pay: $2,500 (deductible) + $750 (10% of remaining) = $3,250
• Prudential pays: $6,750

**Pro Tip:** Use Prudential panel hospitals for direct billing - you only pay the deductible upfront!

Need help finding panel hospitals in your area?`
  }
];

export const getInsuranceResponse = (userMessage: string): string => {
  const message = userMessage.toLowerCase();
  
  // Find matching knowledge based on keywords
  const match = insuranceKnowledge.find(item => 
    item.keywords.some(keyword => message.includes(keyword.toLowerCase()))
  );
  
  if (match) {
    return match.response;
  }
  
  // Default responses for common patterns
  if (message.includes('hello') || message.includes('hi')) {
    return `Hello! I'm your Prudential insurance assistant. I can help you with:

• **Plan Comparisons** - Compare different insurance options
• **Claims Processing** - Guide you through filing claims  
• **Premium Information** - Explain costs and changes
• **Coverage Details** - Understand what's covered
• **Recommendations** - Find the best plan for your needs

What would you like to know about today?`;
  }
  
  if (message.includes('thank')) {
    return `You're welcome! Is there anything else about Prudential insurance I can help you with today? I'm here 24/7 to assist with all your healthcare coverage questions.`;
  }
  
  // Fallback response
  return `I'd be happy to help you with that! As your Prudential insurance assistant, I can provide information about:

• Plan comparisons and recommendations
• Claims filing and processing
• Premium calculations and changes  
• Coverage details and benefits
• Network hospitals and doctors

Could you please provide more specific details about what you'd like to know? For example, are you looking to compare plans, file a claim, or understand your coverage?`;
};

export const getSamplePrompts = (searchQuery: string = ''): string[] => {
  const allPrompts = [
    "Compare NTUC and Prudential plans",
    "How do the June 2025 changes affect my plan?", 
    "How do I file a claim for my hospital stay?",
    "What plan is best for a family with young children?",
    "How can I upgrade from public to private coverage?",
    "What's covered under my PRUShield plan?",
    "Find panel hospitals near me",
    "Calculate my deductible and co-payment",
    "Explain pre-existing condition coverage",
    "Compare Class A vs Class B1 coverage",
    "What are the premium payment options?",
    "How to use the Pulse app for claims?"
  ];
  
  if (!searchQuery) return allPrompts;
  
  return allPrompts.filter(prompt => 
    prompt.toLowerCase().includes(searchQuery.toLowerCase())
  );
};