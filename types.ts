
export enum ComplianceStatus {
  COMPLIANT = 'COMPLIANT',
  NON_COMPLIANT = 'NON_COMPLIANT',
  INDETERMINATE = 'INDETERMINATE',
  NOT_APPLICABLE = 'NOT_APPLICABLE'
}

export interface PolicyRule {
  id: string;
  title: string;
  description: string;
  conditions: string[];
  exceptions: string[];
  consequences: string;
}

export interface PolicyAnalysis {
  title: string;
  version: string;
  scope: string;
  rules: PolicyRule[];
  ambiguities: {
    phrase: string;
    issue: string;
    suggestion: string;
  }[];
  conflicts: {
    ruleIds: string[];
    description: string;
  }[];
  missingDefinitions: string[];
}

export interface EvaluationResult {
  status: ComplianceStatus;
  overallScore: number;
  explanation: string;
  findings: {
    ruleId: string;
    assessment: string;
    isCompliant: boolean;
  }[];
}

export interface AppState {
  rawText: string;
  isAnalyzing: boolean;
  analysis: PolicyAnalysis | null;
  scenarios: {
    input: string;
    result: EvaluationResult | null;
    isEvaluating: boolean;
  }[];
}
