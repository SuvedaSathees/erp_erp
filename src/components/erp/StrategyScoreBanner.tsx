export interface StrategyScoreBannerProps {
  moduleName?: string;
  slaLabel?: string;
  overallScore?: number;
  processQuality?: number;
  complianceIndex?: number;
  throughputRate?: number;
  aiAutomation?: number;
  lifecycleStage?: string;
  className?: string;
}

/**
 * StrategyScoreBanner used to show fixed scores. These pages already get the form-completion
 * banner from AppShell, so this renders nothing (kept so existing pages keep compiling).
 */
export function StrategyScoreBanner(_props: StrategyScoreBannerProps) {
  return null;
}
