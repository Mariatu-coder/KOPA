export interface BusinessData {
  industry: string;
  revenue: string;
  profitMargin: string;
  debtToIncome: string;
}

export interface Dossier {
  financialOptimization: {
    analysis: string;
    strategies: string[];
  };
  riskMitigation: {
    risks: {
      risk: string;
      counter: string;
    }[];
  };
  rateNegotiation: {
    script: string;
    milestones: string[];
  };
  alternativeFunding: {
    options: {
      name: string;
      description: string;
      discountType: string;
    }[];
  };
}
