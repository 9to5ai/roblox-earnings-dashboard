import { ScoringWeights, EarningsSetupScore, ComponentScore, ScenarioInput, ScenarioResult } from '@/types';

// Default weights — configurable
export const DEFAULT_WEIGHTS: ScoringWeights = {
  bookingsGrowth: 0.20,
  dauGrowth: 0.15,
  engagement: 0.15,
  monetisation: 0.15,
  profitability: 0.15,
  creatorEconomy: 0.05,
  advertising: 0.05,
  safetyRisk: 0.05,
  priceAction: 0.05,
};

function makeComponent(
  value: number,
  trend: 'improving' | 'stable' | 'worsening',
  explanation: string,
  bullishThreshold: number,
  bearishThreshold: number,
  bullInterpretation: string,
  baseInterpretation: string,
  bearInterpretation: string,
  whatNeedsToHappen: string,
): ComponentScore {
  return {
    value: Math.max(0, Math.min(100, value)),
    trend,
    explanation,
    bullishThreshold,
    bearishThreshold,
    bullInterpretation,
    baseInterpretation,
    bearInterpretation,
    whatNeedsToHappen,
  };
}

function scoreBookingsGrowth(
  bookingsYoY: number,
  bookingsVsConsensus: number,
  bookingsVsGuidance: number,
  bookingsGrowthTrend: 'improving' | 'stable' | 'worsening',
): ComponentScore {
  let score = 50;
  if (bookingsYoY >= 30) score += 20;
  else if (bookingsYoY >= 20) score += 15;
  else if (bookingsYoY >= 15) score += 10;
  else if (bookingsYoY >= 10) score += 5;
  else if (bookingsYoY < 5) score -= 15;
  else if (bookingsYoY < 0) score -= 25;

  if (bookingsVsConsensus > 5) score += 15;
  else if (bookingsVsConsensus > 2) score += 10;
  else if (bookingsVsConsensus > 0) score += 5;
  else if (bookingsVsConsensus < -3) score -= 15;
  else if (bookingsVsConsensus < 0) score -= 10;

  if (bookingsVsGuidance > 5) score += 10;
  else if (bookingsVsGuidance > 0) score += 5;
  else if (bookingsVsGuidance < -5) score -= 15;
  else if (bookingsVsGuidance < 0) score -= 10;

  return makeComponent(
    score,
    bookingsGrowthTrend,
    `Bookings YoY: ${bookingsYoY}%. Beat consensus by ${bookingsVsConsensus}%. vs guidance: ${bookingsVsGuidance}%.`,
    75, 40,
    `Bookings growing >20% YoY with consistent beats`,
    `Bookings growing 10-20% in line with expectations`,
    `Bookings growth decelerating or missing expectations`,
    `Q/Q acceleration in bookings, clear beat vs consensus, raised guidance`,
  );
}

function scoreDauGrowth(
  dauYoY: number,
  dauVsExpectations: number,
  age13PlusGrowth: number,
  intlGrowth: number,
  trend: 'improving' | 'stable' | 'worsening',
): ComponentScore {
  let score = 50;
  if (dauYoY >= 20) score += 20;
  else if (dauYoY >= 15) score += 15;
  else if (dauYoY >= 10) score += 10;
  else if (dauYoY >= 5) score += 5;
  else if (dauYoY < 3) score -= 15;
  else if (dauYoY < 0) score -= 25;

  if (dauVsExpectations > 3) score += 10;
  else if (dauVsExpectations > 0) score += 5;
  else if (dauVsExpectations < -3) score -= 15;
  else if (dauVsExpectations < 0) score -= 10;

  if (age13PlusGrowth > 20) score += 10;
  else if (age13PlusGrowth > 10) score += 5;
  else if (age13PlusGrowth < 5 && dauYoY > 15) score -= 5;

  return makeComponent(
    score,
    trend,
    `DAU YoY: ${dauYoY}%. 13+ growth: ${age13PlusGrowth}%. Intl: ${intlGrowth}%.`,
    75, 40,
    `DAUs growing >20% YoY with strong 13+ and international growth`,
    `DAUs growing 10-20% with balanced demographics`,
    `DAU growth slowing, heavy reliance on younger cohorts`,
    `Accelerating DAU growth, evidence of 13+ and international traction`,
  );
}

function scoreEngagement(
  hoursYoY: number,
  hoursPerDauTrend: 'improving' | 'stable' | 'worsening',
  hoursPerDauValue: number,
  sessionFrequencyTrend: 'improving' | 'stable' | 'worsening',
): ComponentScore {
  let score = 50;
  if (hoursYoY >= 20) score += 20;
  else if (hoursYoY >= 15) score += 15;
  else if (hoursYoY >= 10) score += 10;
  else if (hoursYoY >= 5) score += 5;
  else if (hoursYoY < 0) score -= 20;
  else if (hoursYoY < 5) score -= 10;

  if (hoursPerDauTrend === 'improving') score += 15;
  else if (hoursPerDauTrend === 'stable') score += 5;
  else score -= 10;

  if (hoursPerDauValue > 2.5) score += 10;
  else if (hoursPerDauValue > 2.0) score += 5;
  else if (hoursPerDauValue < 1.8) score -= 10;

  return makeComponent(
    score,
    hoursPerDauTrend,
    `Hours engaged YoY: ${hoursYoY}%. Hours/DAU trend: ${hoursPerDauTrend}.`,
    75, 40,
    `Hours/DAU improving — users are getting more engaged, not just more users`,
    `Hours growing in line with users — healthy but not accelerating`,
    `Hours/DAU declining — engagement quality is deteriorating`,
    `Proving that engagement depth is improving, not just user count growing`,
  );
}

function scoreMonetisation(
  abpdauYoY: number,
  abpdauTrend: 'improving' | 'stable' | 'worsening',
  payerGrowthYoY: number,
  payerConversionTrend: 'improving' | 'stable' | 'worsening',
  bookingsPerPayerTrend: 'improving' | 'stable' | 'worsening',
): ComponentScore {
  let score = 50;
  if (abpdauYoY > 0) score += 10;
  else if (abpdauYoY < -5) score -= 20;
  else if (abpdauYoY < 0) score -= 10;

  if (abpdauTrend === 'improving') score += 15;
  else if (abpdauTrend === 'stable') score += 5;
  else score -= 15;

  if (payerGrowthYoY >= 15) score += 15;
  else if (payerGrowthYoY >= 10) score += 10;
  else if (payerGrowthYoY >= 5) score += 5;
  else if (payerGrowthYoY < 0) score -= 15;
  else if (payerGrowthYoY < 5) score -= 5;

  if (payerConversionTrend === 'improving') score += 10;
  else if (payerConversionTrend === 'stable') score += 0;
  else score -= 10;

  return makeComponent(
    score,
    abpdauTrend,
    `ABPDAU YoY: ${abpdauYoY}%. Payer growth: ${payerGrowthYoY}%. Trend: ${abpdauTrend}.`,
    75, 40,
    `ABPDAU stable/growing, payer base expanding, conversion improving`,
    `ABPDAU stable, payer growth healthy but not accelerating`,
    `ABPDAU declining or payer growth slowing — monetisation per user weakening`,
    `ABPDAU growth resumes, payer conversion improving, payer base expanding`,
  );
}

function scoreProfitability(
  adjustedEbitdaMargin: number,
  ebitdaTrend: 'improving' | 'stable' | 'worsening',
  fcfPositive: boolean,
  fcfTrend: 'improving' | 'stable' | 'worsening',
  grossMargin: number,
  sbcAsPercentRevenue: number,
): ComponentScore {
  let score = 50;
  if (adjustedEbitdaMargin >= 25) score += 20;
  else if (adjustedEbitdaMargin >= 20) score += 15;
  else if (adjustedEbitdaMargin >= 15) score += 10;
  else if (adjustedEbitdaMargin >= 10) score += 5;
  else if (adjustedEbitdaMargin >= 5) score += 0;
  else if (adjustedEbitdaMargin < 0) score -= 15;
  else if (adjustedEbitdaMargin < 5) score -= 10;

  if (ebitdaTrend === 'improving') score += 15;
  else if (ebitdaTrend === 'stable') score += 5;
  else score -= 15;

  if (fcfPositive) score += 10;
  else score -= 10;

  if (fcfTrend === 'improving') score += 10;
  else if (fcfTrend === 'stable') score += 0;
  else score -= 10;

  if (sbcAsPercentRevenue > 30) score -= 10;
  else if (sbcAsPercentRevenue > 20) score -= 5;
  else if (sbcAsPercentRevenue < 15) score += 5;

  return makeComponent(
    score,
    ebitdaTrend,
    `Adj EBITDA margin: ${adjustedEbitdaMargin}%. FCF positive: ${fcfPositive}. SBC/revenue: ${sbcAsPercentRevenue}%.`,
    75, 40,
    `EBITDA margin expanding, FCF positive and growing, SBC declining as % of revenue`,
    `Margins stable, FCF reasonable, SBC manageable`,
    `Margins compressing, FCF negative or deteriorating, high SBC dilution`,
    `EBITDA margin expansion, FCF improvement, declining SBC as % of revenue`,
  );
}

function scoreCreatorEconomy(
  devexFeesYoY: number,
  creatorPayoutTrend: 'improving' | 'stable' | 'worsening',
  meaningfulCreatorCountTrend: 'improving' | 'stable' | 'worsening',
  marketplaceHealth: 'healthy' | 'stable' | 'concerning',
): ComponentScore {
  let score = 50;
  if (devexFeesYoY >= 20) score += 20;
  else if (devexFeesYoY >= 15) score += 15;
  else if (devexFeesYoY >= 10) score += 10;
  else if (devexFeesYoY >= 5) score += 5;
  else if (devexFeesYoY < 0) score -= 15;
  else if (devexFeesYoY < 5) score -= 5;

  if (creatorPayoutTrend === 'improving') score += 15;
  else if (creatorPayoutTrend === 'stable') score += 5;
  else score -= 15;

  if (meaningfulCreatorCountTrend === 'improving') score += 10;
  else if (meaningfulCreatorCountTrend === 'stable') score += 0;
  else score -= 10;

  if (marketplaceHealth === 'healthy') score += 10;
  else if (marketplaceHealth === 'concerning') score -= 15;
  else score += 0;

  return makeComponent(
    score,
    creatorPayoutTrend,
    `DevEx fees YoY: ${devexFeesYoY}%. Creator payout trend: ${creatorPayoutTrend}. Marketplace: ${marketplaceHealth}.`,
    70, 45,
    `Creator ecosystem expanding — more creators earning meaningful money, DevEx fees growing`,
    `Creator ecosystem stable — reasonable payouts, marketplace healthy`,
    `Creator dissatisfaction rising, concentration risk, payout growth slowing`,
    `More creators crossing meaningful earnings thresholds, DevEx fees accelerating`,
  );
}

function scoreAdvertising(
  advertisingRevenueTrend: 'improving' | 'stable' | 'worsening' | 'none',
  brandPartnerships: number,
  commerceIntegrationProgress: 'strong' | 'moderate' | 'weak' | 'none',
  aiToolsProgress: 'strong' | 'moderate' | 'weak' | 'none',
): ComponentScore {
  let score = 40;
  if (advertisingRevenueTrend === 'improving') score += 25;
  else if (advertisingRevenueTrend === 'stable') score += 10;
  else if (advertisingRevenueTrend === 'worsening') score -= 10;
  else score += 0;

  if (brandPartnerships >= 10) score += 15;
  else if (brandPartnerships >= 5) score += 10;
  else if (brandPartnerships >= 1) score += 5;

  if (commerceIntegrationProgress === 'strong') score += 15;
  else if (commerceIntegrationProgress === 'moderate') score += 8;
  else if (commerceIntegrationProgress === 'weak') score -= 5;
  else score += 0;

  if (aiToolsProgress === 'strong') score += 15;
  else if (aiToolsProgress === 'moderate') score += 8;
  else if (aiToolsProgress === 'weak') score -= 5;
  else score += 0;

  return makeComponent(
    score,
    advertisingRevenueTrend === 'none' ? 'stable' : advertisingRevenueTrend,
    `Ad trend: ${advertisingRevenueTrend}. Partners: ${brandPartnerships}. Commerce: ${commerceIntegrationProgress}. AI: ${aiToolsProgress}.`,
    65, 35,
    `Advertising becoming a real revenue stream, strong brand partnerships, AI tools driving creator productivity`,
    `Advertising narrative intact but not yet material, some AI tool progress`,
    `No meaningful ad revenue traction, vague AI/commerce roadmap, missed opportunities`,
    `Advertising revenue disclosed as meaningful, demonstrable AI tool adoption, brand deal momentum`,
  );
}

function scoreSafetyRisk(
  safetyIncidentsTrend: 'improving' | 'stable' | 'worsening',
  regulatoryActionsCount: number,
  safetyCostTrend: 'improving' | 'stable' | 'worsening',
  ageVerificationProgress: 'strong' | 'moderate' | 'weak',
  managementResponseQuality: 'strong' | 'adequate' | 'weak',
): ComponentScore {
  let score = 50;
  if (safetyIncidentsTrend === 'improving') score += 25;
  else if (safetyIncidentsTrend === 'stable') score += 10;
  else score -= 20;

  if (regulatoryActionsCount === 0) score += 15;
  else if (regulatoryActionsCount === 1) score += 5;
  else if (regulatoryActionsCount >= 3) score -= 20;
  else score -= 10;

  if (safetyCostTrend === 'improving') score += 10;
  else if (safetyCostTrend === 'worsening') score -= 15;
  else score += 0;

  if (ageVerificationProgress === 'strong') score += 10;
  else if (ageVerificationProgress === 'weak') score -= 10;
  else score += 0;

  if (managementResponseQuality === 'strong') score += 10;
  else if (managementResponseQuality === 'weak') score -= 15;
  else score += 0;

  return makeComponent(
    score,
    safetyIncidentsTrend,
    `Safety trend: ${safetyIncidentsTrend}. Regulatory actions: ${regulatoryActionsCount}. Age verification: ${ageVerificationProgress}.`,
    70, 35,
    `Safety incidents declining, no regulatory escalation, proactive trust & safety investment`,
    `Safety stable but monitor, manageable regulatory exposure`,
    `Safety incidents rising, active regulatory scrutiny, reactive posture`,
    `Demonstrable reduction in safety incidents, proactive regulatory engagement, clear safety roadmap`,
  );
}

function scorePriceAction(
  sharePriceChange1M: number,
  sharePriceChange3M: number,
  analystRevisionsTrend: 'improving' | 'stable' | 'worsening',
  shortInterestTrend: 'improving' | 'stable' | 'worsening',
  valuationVsHistorical: 'cheap' | 'fair' | 'expensive',
): ComponentScore {
  let score = 50;
  if (sharePriceChange1M >= 10) score += 10;
  else if (sharePriceChange1M >= 5) score += 5;
  else if (sharePriceChange1M >= 0) score += 0;
  else if (sharePriceChange1M >= -10) score -= 5;
  else score -= 15;

  if (sharePriceChange3M >= 20) score += 10;
  else if (sharePriceChange3M >= 10) score += 5;
  else if (sharePriceChange3M >= 0) score += 0;
  else if (sharePriceChange3M >= -15) score -= 5;
  else score -= 10;

  if (analystRevisionsTrend === 'improving') score += 15;
  else if (analystRevisionsTrend === 'stable') score += 5;
  else score -= 15;

  if (shortInterestTrend === 'improving') score += 5;
  else if (shortInterestTrend === 'worsening') score -= 10;
  else score += 0;

  if (valuationVsHistorical === 'cheap') score += 10;
  else if (valuationVsHistorical === 'expensive') score -= 10;
  else score += 0;

  return makeComponent(
    score,
    analystRevisionsTrend,
    `1M: ${sharePriceChange1M}%. 3M: ${sharePriceChange3M}%. Analysts: ${analystRevisionsTrend}. Val: ${valuationVsHistorical}.`,
    70, 40,
    `Strong recent price action, analyst upgrades, valuation reasonable`,
    `Price stable, analysts mixed, valuation fair`,
    `Price weakness, downgrades, valuation stretched for growth quality`,
    `Price breakout, multiple analyst upgrades, valuation re-rating`,
  );
}

export function calculateEarningsSetupScore(params: {
  bookingsYoY: number;
  bookingsVsConsensus: number;
  bookingsVsGuidance: number;
  bookingsGrowthTrend: 'improving' | 'stable' | 'worsening';
  dauYoY: number;
  dauVsExpectations: number;
  age13PlusGrowth: number;
  intlGrowth: number;
  dauTrend: 'improving' | 'stable' | 'worsening';
  hoursYoY: number;
  hoursPerDauTrend: 'improving' | 'stable' | 'worsening';
  hoursPerDauValue: number;
  sessionFrequencyTrend: 'improving' | 'stable' | 'worsening';
  abpdauYoY: number;
  abpdauTrend: 'improving' | 'stable' | 'worsening';
  payerGrowthYoY: number;
  payerConversionTrend: 'improving' | 'stable' | 'worsening';
  bookingsPerPayerTrend: 'improving' | 'stable' | 'worsening';
  adjustedEbitdaMargin: number;
  ebitdaTrend: 'improving' | 'stable' | 'worsening';
  fcfPositive: boolean;
  fcfTrend: 'improving' | 'stable' | 'worsening';
  grossMargin: number;
  sbcAsPercentRevenue: number;
  devexFeesYoY: number;
  creatorPayoutTrend: 'improving' | 'stable' | 'worsening';
  meaningfulCreatorCountTrend: 'improving' | 'stable' | 'worsening';
  marketplaceHealth: 'healthy' | 'stable' | 'concerning';
  advertisingRevenueTrend: 'improving' | 'stable' | 'worsening' | 'none';
  brandPartnerships: number;
  commerceIntegrationProgress: 'strong' | 'moderate' | 'weak' | 'none';
  aiToolsProgress: 'strong' | 'moderate' | 'weak' | 'none';
  safetyIncidentsTrend: 'improving' | 'stable' | 'worsening';
  regulatoryActionsCount: number;
  safetyCostTrend: 'improving' | 'stable' | 'worsening';
  ageVerificationProgress: 'strong' | 'moderate' | 'weak';
  managementResponseQuality: 'strong' | 'adequate' | 'weak';
  sharePriceChange1M: number;
  sharePriceChange3M: number;
  analystRevisionsTrend: 'improving' | 'stable' | 'worsening';
  shortInterestTrend: 'improving' | 'stable' | 'worsening';
  valuationVsHistorical: 'cheap' | 'fair' | 'expensive';
}, weights = DEFAULT_WEIGHTS): EarningsSetupScore {
  const components = {
    bookingsGrowth: scoreBookingsGrowth(params.bookingsYoY, params.bookingsVsConsensus, params.bookingsVsGuidance, params.bookingsGrowthTrend),
    dauGrowth: scoreDauGrowth(params.dauYoY, params.dauVsExpectations, params.age13PlusGrowth, params.intlGrowth, params.dauTrend),
    engagement: scoreEngagement(params.hoursYoY, params.hoursPerDauTrend, params.hoursPerDauValue, params.sessionFrequencyTrend),
    monetisation: scoreMonetisation(params.abpdauYoY, params.abpdauTrend, params.payerGrowthYoY, params.payerConversionTrend, params.bookingsPerPayerTrend),
    profitability: scoreProfitability(params.adjustedEbitdaMargin, params.ebitdaTrend, params.fcfPositive, params.fcfTrend, params.grossMargin, params.sbcAsPercentRevenue),
    creatorEconomy: scoreCreatorEconomy(params.devexFeesYoY, params.creatorPayoutTrend, params.meaningfulCreatorCountTrend, params.marketplaceHealth),
    advertising: scoreAdvertising(params.advertisingRevenueTrend, params.brandPartnerships, params.commerceIntegrationProgress, params.aiToolsProgress),
    safetyRisk: scoreSafetyRisk(params.safetyIncidentsTrend, params.regulatoryActionsCount, params.safetyCostTrend, params.ageVerificationProgress, params.managementResponseQuality),
    priceAction: scorePriceAction(params.sharePriceChange1M, params.sharePriceChange3M, params.analystRevisionsTrend, params.shortInterestTrend, params.valuationVsHistorical),
  };

  const overall = Math.round(
    components.bookingsGrowth.value * weights.bookingsGrowth +
    components.dauGrowth.value * weights.dauGrowth +
    components.engagement.value * weights.engagement +
    components.monetisation.value * weights.monetisation +
    components.profitability.value * weights.profitability +
    components.creatorEconomy.value * weights.creatorEconomy +
    components.advertising.value * weights.advertising +
    components.safetyRisk.value * weights.safetyRisk +
    components.priceAction.value * weights.priceAction
  );

  function getScoreBand(score: number): string {
    if (score >= 80) return 'Strong setup';
    if (score >= 65) return 'Constructive but needs confirmation';
    if (score >= 50) return 'Neutral / mixed';
    if (score >= 35) return 'Caution';
    return 'High risk';
  }

  return {
    overall: Math.max(0, Math.min(100, overall)),
    band: getScoreBand(overall) as EarningsSetupScore['band'],
    components,
    lastUpdated: new Date().toISOString(),
  };
}

export function runScenarioAnalysis(input: ScenarioInput, preEarningsScore: EarningsSetupScore): ScenarioResult {
  let bullScore = 0;
  let bearScore = 0;
  const takeaways: string[] = [];
  const changes: string[] = [];

  if (input.actualBookings !== undefined && input.consensusBookings !== undefined) {
    const beat = ((input.actualBookings - input.consensusBookings) / input.consensusBookings) * 100;
    if (beat > 5) {
      bullScore += 30;
      takeaways.push(`Bookings beat consensus by ${beat.toFixed(1)}% — material upside`);
      changes.push(`Bookings beat: ${beat.toFixed(1)}% above consensus`);
    } else if (beat > 0) {
      bullScore += 15;
      takeaways.push(`Bookings beat consensus by ${beat.toFixed(1)}%`);
      changes.push(`Bookings beat: ${beat.toFixed(1)}% above consensus`);
    } else if (beat < -5) {
      bearScore += 35;
      takeaways.push(`Bookings MISSED consensus by ${Math.abs(beat).toFixed(1)}% — significant concern`);
      changes.push(`Bookings miss: ${Math.abs(beat).toFixed(1)}% below consensus`);
    } else if (beat < 0) {
      bearScore += 15;
      takeaways.push(`Bookings missed consensus by ${Math.abs(beat).toFixed(1)}%`);
      changes.push(`Bookings miss: ${Math.abs(beat).toFixed(1)}% below consensus`);
    }
  }

  if (input.managementGuidance !== undefined && input.actualBookings !== undefined) {
    const vsGuidance = ((input.actualBookings - input.managementGuidance) / input.managementGuidance) * 100;
    if (vsGuidance > 5) {
      bullScore += 15;
      takeaways.push(`Bookings ${vsGuidance.toFixed(1)}% above management guidance — credibility boost`);
      changes.push(`Raised guidance: bookings above prior guidance`);
    } else if (vsGuidance < -5) {
      bearScore += 20;
      takeaways.push(`Bookings ${Math.abs(vsGuidance).toFixed(1)}% below management guidance — credibility concern`);
      changes.push(`Guidance cut: bookings below prior guidance`);
    }
  }

  if (input.actualDau !== undefined && input.expectedDau !== undefined) {
    const dauBeat = ((input.actualDau - input.expectedDau) / input.expectedDau) * 100;
    if (dauBeat > 3) {
      bullScore += 15;
      takeaways.push(`DAUs beat expectations by ${dauBeat.toFixed(1)}%`);
      changes.push(`DAU beat: ${dauBeat.toFixed(1)}% above expectations`);
    } else if (dauBeat < -3) {
      bearScore += 20;
      takeaways.push(`DAUs missed expectations by ${Math.abs(dauBeat).toFixed(1)}%`);
      changes.push(`DAU miss: ${Math.abs(dauBeat).toFixed(1)}% below expectations`);
    }
  }

  if (input.actualHoursEngaged !== undefined && input.expectedHoursEngaged !== undefined) {
    const hoursBeat = ((input.actualHoursEngaged - input.expectedHoursEngaged) / input.expectedHoursEngaged) * 100;
    if (hoursBeat > 5) {
      bullScore += 10;
      takeaways.push(`Hours engaged beat expectations by ${hoursBeat.toFixed(1)}%`);
    } else if (hoursBeat < -5) {
      bearScore += 15;
      takeaways.push(`Hours engaged missed expectations by ${Math.abs(hoursBeat).toFixed(1)}%`);
    }
  }

  if (input.actualAbpdau !== undefined) {
    if (input.actualAbpdau > 4.5) {
      bullScore += 10;
      takeaways.push(`ABPDAU strong at $${input.actualAbpdau}`);
    } else if (input.actualAbpdau < 3.8) {
      bearScore += 15;
      takeaways.push(`ABPDAU concerning at $${input.actualAbpdau}`);
    }
  }

  if (input.freeCashFlow !== undefined) {
    if (input.freeCashFlow > 0) {
      bullScore += 10;
      takeaways.push(`FCF positive at $${(input.freeCashFlow / 1e6).toFixed(1)}M`);
    } else {
      bearScore += 15;
      takeaways.push(`FCF negative at $${(input.freeCashFlow / 1e6).toFixed(1)}M`);
    }
  }

  if (input.safetyCommentaryQuality === 'strong') {
    bullScore += 10;
    takeaways.push('Strong safety and regulatory commentary from management');
  } else if (input.safetyCommentaryQuality === 'weak') {
    bearScore += 15;
    takeaways.push('Weak or evasive safety/regulatory commentary');
  }

  if (input.advertisingCommentaryQuality === 'strong') {
    bullScore += 10;
    takeaways.push('Strong advertising and commerce progress commentary');
  } else if (input.advertisingCommentaryQuality === 'weak') {
    bearScore += 5;
    takeaways.push('Vague or disappointing advertising/commerce commentary');
  }

  const netScore = bullScore - bearScore;
  let result: 'Bull' | 'Base' | 'Bear';
  let interpretation: string;

  if (netScore >= 20) {
    result = 'Bull';
    interpretation = 'Earnings demonstrated material upside across multiple dimensions. Bookings, users, engagement, or monetisation surprised to the upside. Management raised or strongly reaffirmed guidance. Safety addressed credibly.';
  } else if (netScore >= -10) {
    result = 'Base';
    interpretation = 'Results roughly in line. No major surprises. Guidance maintained. Business trends stable. The setup remains constructive but needs confirmation from execution.';
  } else {
    result = 'Bear';
    interpretation = 'Earnings revealed meaningful deterioration. Bookings miss or guidance cut. User or engagement trends weakening. Cost pressures increasing. Safety/regulatory concerns unaddressed. The investment thesis is at risk.';
  }

  const scoreAdjustment = Math.round(netScore * 0.3);
  const updatedScore = Math.max(0, Math.min(100, preEarningsScore.overall + scoreAdjustment));

  return {
    result,
    bookingsBeat: input.actualBookings !== undefined && input.consensusBookings !== undefined
      ? ((input.actualBookings - input.consensusBookings) / input.consensusBookings * 100) > 2
        ? 'beat'
        : ((input.actualBookings - input.consensusBookings) / input.consensusBookings * 100) < -2
        ? 'miss'
        : 'meet'
      : 'unknown',
    updatedScore,
    keyTakeaways: takeaways,
    whatChanged: changes,
    interpretation: `${result === 'Bull' ? '🐂 Bull Case' : result === 'Base' ? '➡️ Base Case' : '🐻 Bear Case'}\n\n${interpretation}\n\nEarnings Setup Score: ${preEarningsScore.overall} → ${updatedScore} (${scoreAdjustment >= 0 ? '+' : ''}${scoreAdjustment})\n\n${takeaways.length > 0 ? 'Key takeaways:\n' + takeaways.map(t => `• ${t}`).join('\n') : ''}`,
  };
}
