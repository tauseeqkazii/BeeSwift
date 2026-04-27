import { useState, useEffect, useRef } from "react";
import { AlertTriangle, TrendingUp, TrendingDown, Minus, ChevronRight, ArrowLeft, Settings, BarChart3, CheckCircle2, Target, BookOpen, Upload, FileText, Loader2, ArrowRight, MessageSquare, GitBranch, History, Zap, Send, Sparkles, Brain, Database, Activity, Layers, RefreshCw, Clock } from "lucide-react";

const C = {
  navy900:"#172949",linen100:"#F4EFE7",orange600:"#EA580C",
  s950:"#0F172A",s700:"#334155",s500:"#64748B",s300:"#CBD5E1",s200:"#E2E8F0",
  green600:"#16A34A",amber500:"#F59E0B",red600:"#DC2626",violet600:"#7C3AED",teal600:"#0D9488",blue600:"#2563EB",
};
const RGB = {green:"22,163,74",amber:"245,158,11",red:"220,38,38",violet:"124,58,237",teal:"13,148,136",orange:"234,88,12",navy:"23,41,73",blue:"37,99,235"};
const F = "Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif";
const BG = "linear-gradient(135deg,#EDEEF2 0%,#E1E5EC 25%,#EFF1F5 50%,#DEE3EA 75%,#EAEDF2 100%)";
const GL = {
  light:{background:"rgba(255,255,255,0.45)",backdropFilter:"blur(30px)",WebkitBackdropFilter:"blur(30px)",border:"1px solid rgba(255,255,255,0.6)"},
  card:{background:"rgba(255,255,255,0.55)",backdropFilter:"blur(20px)",WebkitBackdropFilter:"blur(20px)",border:"1px solid rgba(255,255,255,0.7)",boxShadow:"0 4px 30px rgba(0,0,0,0.04)"},
  strong:{background:"rgba(255,255,255,0.72)",backdropFilter:"blur(24px)",WebkitBackdropFilter:"blur(24px)",border:"1px solid rgba(255,255,255,0.8)",boxShadow:"0 8px 32px rgba(0,0,0,0.06)"},
};
const gBadge = k => ({background:"rgba("+RGB[k]+",0.12)",backdropFilter:"blur(8px)",WebkitBackdropFilter:"blur(8px)",border:"1px solid rgba("+RGB[k]+",0.20)",borderRadius:9999,display:"inline-flex",alignItems:"center",padding:"3px 10px"});
const gAlert = (k,hex) => ({background:"rgba("+RGB[k]+",0.08)",backdropFilter:"blur(16px)",WebkitBackdropFilter:"blur(16px)",border:"1px solid rgba("+RGB[k]+",0.18)",borderLeft:"4px solid "+hex,boxShadow:"0 4px 24px rgba("+RGB[k]+",0.08)",borderRadius:12});
const ragHex = s => s==="green"?C.green600:s==="red"?C.red600:C.amber500;
const ragKey = s => s==="green"?"green":s==="red"?"red":"amber";

// ════════════════════════════════════════════════════════════════════════════
// DATA — All FY24 baselines verified from:
//   • Beeswift FY24 Group Accounts (Companies House, filed 2025)
//   • Beeswift Ltd Strategic Diligence (17 April 2026)
//   • Beeswift Ltd Information document (sourced from beeswift.com, official)
//   • Beeswift 2026-2029 Forward Strategy (April 2026)
// Q1 FY26 (Jan–Mar 2026) actuals/targets are illustrative synthetic data.
// ════════════════════════════════════════════════════════════════════════════

const PA = {
  id:"A",name:"Restore Economic Engine & Defend UK Core",
  sub:"Margin & working-capital repair · UK sector recovery · branded premiumisation · service reliability",
  src:"Beeswift FY24 Group Accounts + Strategic Diligence (17 April 2026)",
  measures:[
    {label:"Group revenue",fy25:"£53.7m",q1t:"£14.5m",q1a:"£13.8m",trend:"down",rag:"red",pct:95.2,ref:"FY24 Accounts",sid:"signal1"},
    {label:"UK revenue",fy25:"£40.4m",q1t:"£10.8m",q1a:"£10.1m",trend:"down",rag:"red",pct:93.5,ref:"FY24 Accounts"},
    {label:"Gross profit margin",fy25:"25.1%",q1t:"26.0%",q1a:"25.8%",trend:"up",rag:"amber",pct:99.2,ref:"FY24 Accounts"},
    {label:"EBITDA",fy25:"£0.32m",q1t:"£0.45m",q1a:"£0.28m",trend:"down",rag:"red",pct:62.2,ref:"Diligence §Financials",sid:"signal2"},
    {label:"Interest cover (EBITDA / interest)",fy25:"0.4x",q1t:"0.6x",q1a:"0.45x",trend:"up",rag:"red",pct:75,ref:"Strategy Plan §4"},
    {label:"Operating loss",fy25:"£(0.45)m",q1t:"£(0.20)m",q1a:"£(0.32)m",trend:"up",rag:"amber",pct:62.5,ref:"FY24 Accounts"},
    {label:"Revenue per FTE",fy25:"£358k",q1t:"£375k",q1a:"£368k",trend:"up",rag:"amber",pct:98.1,ref:"Strategy Plan §4"},
    {label:"Top 100 account retention",fy25:"baseline",q1t:"≥93%",q1a:"91.2%",trend:"down",rag:"amber",pct:98.1,ref:"Strategy Plan §7"},
    {label:"JCB-branded revenue contribution",fy25:"baseline",q1t:"£1.1m",q1a:"£0.95m",trend:"up",rag:"amber",pct:86.4,ref:"Diligence §Strategic"},
    {label:"Headcount (UK + NL)",fy25:"~150",q1t:"150",q1a:"148",trend:"stable",rag:"green",pct:98.7,ref:"FY24 Accounts"},
  ],
};

const PB = {
  id:"B",name:"European Growth, Solutions Mix & Operations Modernisation",
  sub:"Beeswift B.V. as growth engine · Safety Hub & circularity scaling · working-capital release · digital uplift",
  src:"Beeswift Strategic Plan 2026-2029 + Diligence (17 April 2026)",
  measures:[
    {label:"Overseas revenue share",fy25:"24.6%",q1t:"28.0%",q1a:"27.1%",trend:"up",rag:"green",pct:96.8,ref:"FY24 Accounts"},
    {label:"Overseas revenue (Beeswift B.V.)",fy25:"£13.2m",q1t:"£4.1m",q1a:"£3.8m",trend:"up",rag:"amber",pct:92.7,ref:"FY24 Accounts"},
    {label:"Inventory days",fy25:"164",q1t:"<150",q1a:"159",trend:"down",rag:"amber",pct:94,ref:"Strategy Plan §7"},
    {label:"Trade debtor days",fy25:"76",q1t:"<70",q1a:"72",trend:"down",rag:"amber",pct:97.2,ref:"Strategy Plan §7"},
    {label:"Bank overdraft balance",fy25:"£12.6m",q1t:"£11.0m",q1a:"£12.1m",trend:"down",rag:"red",pct:91,ref:"FY24 Accounts",sid:"signal2"},
    {label:"Inventory balance",fy25:"£18.1m",q1t:"£17.0m",q1a:"£17.6m",trend:"down",rag:"amber",pct:96.5,ref:"FY24 Accounts"},
    {label:"Stock turn (annualised)",fy25:"2.2x",q1t:">2.4x",q1a:"2.3x",trend:"up",rag:"amber",pct:95.8,ref:"Strategy Plan §7"},
    {label:"Safety Hub managed-vending sites",fy25:"baseline",q1t:"15",q1a:"12",trend:"up",rag:"amber",pct:80,ref:"Strategy Plan §5"},
    {label:"Circular programme accounts (Plan B)",fy25:"baseline",q1t:"5",q1a:"4",trend:"up",rag:"amber",pct:80,ref:"Strategy Plan §4"},
    {label:"European key accounts live",fy25:"baseline",q1t:"10",q1a:"7",trend:"up",rag:"red",pct:70,ref:"Strategy Plan §4"},
    {label:"Stocked products (SKU breadth)",fy25:"20k+",q1t:"19.5k",q1a:"19.8k",trend:"down",rag:"green",pct:100,ref:"Beeswift Information"},
    {label:"Cyber Essentials + ISO 9001/14001/45001",fy25:"current",q1t:"current",q1a:"current",trend:"stable",rag:"green",pct:100,ref:"Diligence §ESG"},
  ],
};

// ════════════════════════════════════════════════════════════════════════════
// SIGNAL 1 — UK Revenue Decline & Working Capital Drag
// ════════════════════════════════════════════════════════════════════════════
const S1 = {
  pillar:"Pillar A: Restore Economic Engine & Defend UK Core",label:"Group Revenue (UK Core)",
  actual:"£13.8m",target:"£14.5m",gap:"-£0.7m (-4.8%)",
  description:"Q1 FY26 group revenue came in at £13.8m against a quarterly target of £14.5m — a 4.8% miss extending the FY24 decline (£53.7m vs £56.6m prior year, the FY24 Group Accounts). The miss is concentrated in UK core revenue (£10.1m vs £10.8m target), partly offset by a continuation of the strong overseas trajectory (£3.8m, on track to deliver 28% overseas mix vs 24.6% FY24 baseline). The Strategic Diligence (17 April 2026) is direct on the diagnosis: 'commercial momentum is more mixed than the strategy story implies' — Beeswift's strategic position is improving (JCB exclusivity, Safety Hub, Plan B) but UK end-markets remain unforgiving. UK construction output fell 2.1% Q-on-Q in Q4 2025 with weakening new orders; CPI clothing inflation only 0.9% but wage pressure 4.2% YoY; BSIF-flagged online marketplace pressure on undifferentiated PPE categories. The Q1 gap reflects four compounding factors detailed below.",
  causes:[
    {t:"UK construction & infrastructure project delays continuing",b:"Per ONS December 2025 release (cited in Diligence §External Forces): UK construction output fell 2.1% Q-on-Q in Q4 2025 with new orders weakening. Beeswift's own FY24 commentary explicitly flagged 'infrastructure delays and project postponements' as a UK demand drag. With ~40% of Beeswift UK revenue exposed to construction/industrial sectors (Diligence Table 1), Q1 momentum reflects sector reality not Beeswift-specific weakness — but the Group cannot rely on cyclical recovery alone."},
    {t:"Top 100 account retention slipping (91.2% vs ≥93% target)",b:"The Strategic Plan KPI framework (page 7) sets Year 1 target at ≥93% top-100 retention. Q1 actual of 91.2% indicates 1.8pp below target — equating to c.£0.4m of unplanned churn-driven revenue loss. Diligence §Strategic Recommendations explicitly calls this out: 'Implement account plans for the top 50 and top 100 customers, including retention, cross-sell, price architecture and service-level recovery actions.' Lack of formal SLA/OTIF tracking visibility makes early warning impossible — measures only set baseline in Q1 FY26 (90-day diagnostic)."},
    {t:"JCB-branded revenue ramp behind plan",b:"JCB workwear/PPE exclusivity (UK + Europe, July 2024 — Beeswift news post 94) is the single most defensible recent commercial move. Q1 contribution of £0.95m vs £1.1m target reflects slower channel-pull than modelled — likely a function of construction sector weakness compounding with channel partner inventory cycles. JCB is structurally a margin-accretive premium category; the lag is in volume not commercial logic. Should self-correct as construction stabilises but warrants a dedicated commercial activation programme."},
    {t:"Online marketplace price pressure on commodity SKUs",b:"BSIF (per Diligence reference [33]) has issued repeated warnings about non-compliant PPE on online marketplaces — creating both noise and margin pressure on undifferentiated categories. Q1 gross margin held at 25.8% (vs 26.0% target, 25.1% FY24 baseline) — the +0.7pp YoY uplift is real, but the +0.2pp shortfall vs target shows commodity-category price defence is harder than modelled. Strategic logic (per Diligence §Strategic Issues): 'concentrate on defended categories — JCB, Envirowear, technically certified apparel, managed replenishment.'"},
  ],
  action:"Launch a four-pronged UK core acceleration programme — sequenced to compound across Q2–Q3 FY26 without distracting from the Year 1 'Restore Economic Engine' priority of the Strategic Plan: (1) Stand up the Top 100 Account Recovery War Room with named-customer plans for the 18 at-risk accounts identified in Q1 (revenue, mix, service recovery, exec sponsor) — funded from existing commercial capacity, no new headcount. (2) Launch JCB Channel Activation Wave 1 with the top 12 reseller partners — joint go-to-market plans, co-branded marketing, and exclusive premium SKU access (footwear, hi-vis, FR workwear). (3) Tighten commodity-category pricing discipline through a Profit-Per-SKU lens — exit/de-prioritise the bottom-quartile by gross margin and reallocate inventory capacity to defended categories. (4) Accelerate Safety Hub and circular pilot conversions with the existing 12 Hub sites and 4 circular accounts, building lighthouse case studies that justify Year 2 scaling.",
  targets:[
    "Group revenue: recover to £14.5m Q2 FY26 target",
    "UK revenue: stabilise at ≥£10.8m Q2 FY26 (no further YoY decline)",
    "Top 100 retention: recover to ≥93% by end Q3 FY26",
    "JCB-branded revenue: catch up to £1.2m run-rate by Q3 FY26",
    "Gross margin: hold ≥26.0% through Q2 FY26",
  ],
  owner:"Commercial Director / Managing Director",confidence:"74%",
  investment:"£0.45m",returns:"£3.5-5.5m incremental annual revenue + 0.6pp gross margin",roi:"7-12x within FY26",payback:"1-2 quarters",
  invBreakdown:[
    {item:"Top 100 Account Recovery War Room (sales ops + analytics)",cost:"£0.15m"},
    {item:"JCB Channel Activation Wave 1 (co-marketing + sample budget)",cost:"£0.12m"},
    {item:"Profit-Per-SKU analytics + ABC product rationalisation",cost:"£0.08m"},
    {item:"Safety Hub + circular lighthouse case study production",cost:"£0.06m"},
    {item:"Service-recovery & OTIF tracking instrumentation",cost:"£0.04m"},
  ],
  retBreakdown:[
    {item:"Top 100 account retention recovery (£0.4m churn reversal × 2.5x cross-sell)",range:"£1.0-1.5m"},
    {item:"JCB volume catch-up to plan run-rate",range:"£0.6-1.2m"},
    {item:"Defended category mix uplift (margin-accretive)",range:"£1.2-2.0m"},
    {item:"Safety Hub + circular pilot conversion to programme revenue",range:"£0.7-0.8m"},
  ],
};

// ════════════════════════════════════════════════════════════════════════════
// SIGNAL 2 — Financial Fragility: Interest > EBITDA + Working Capital Drag
// ════════════════════════════════════════════════════════════════════════════
const S2 = {
  pillar:"Pillar A & B: Economic Engine + Working Capital",label:"EBITDA / Interest Cover",
  actual:"0.45x",target:"0.6x",gap:"-0.15x (interest still exceeds EBITDA)",
  description:"Q1 FY26 interest cover stands at 0.45x — below the 0.6x quarterly target and far below the >1.5x Year 1 strategic minimum. The Strategic Diligence is explicit (§Executive Summary, point 5): 'Interest exceeded EBITDA, which is the clearest sign that the commercial model still needs operating leverage and balance-sheet repair.' Q1 EBITDA of £0.28m vs interest run-rate of c.£0.22m delivers cover of 1.3x in-quarter; on a trailing-twelve-month basis the picture remains 0.45x. This is Beeswift's single most material financial signal: the £18m HSBC ABL facility is structurally healthy (debtor + inventory backing), but interest payable of £0.87m FY24 vs EBITDA of £0.32m means any execution slip directly compresses cash. Working capital remains the unlock: £18.1m inventory (164 days) and £11.2m trade debtors (76 days) against a £12.6m overdraft balance gives material self-help potential. Q1 progress is encouraging (inventory days 159, debtor days 72) but execution is behind the FY26 trajectory needed to deliver Year 1 EBITDA margin of 2.5-3.0%.",
  causes:[
    {t:"Working capital release pace lagging Year 1 trajectory",b:"Strategic Plan KPI framework (page 7) targets inventory days <150 and debtor days <70 by end FY26. Q1 actuals of 159 and 72 respectively reflect real progress (-5 and -4 days vs FY24 baseline) but the Q1 quarterly target was sub-150 and sub-70 already. At c.£0.11m of cash released per inventory-day reduction (£18.1m × 1/164), each day of slippage represents real interest-cost drag at the c.5% facility rate. The 90-day diagnostic recommended in Strategy §6.1 must accelerate beyond initial scoping into operational SKU-level decisions."},
    {t:"FX & supplier prepayment exposure not yet hedged",b:"FY24 Accounts §Risks (cited Diligence §External Forces): 'foreign currency exposure, supplier prepayments' flagged as residual cash risk. With c.60% of inventory globally sourced (Diligence §Operating Model), unhedged FX exposure on USD/EUR creates margin volatility. The Strategic Plan principal risk register (page 8) identifies 'Supply-chain, FX and customs disruption' as high-impact — but no formal hedging programme is yet in place. Q1 Sterling weakness vs USD added an estimated 0.3pp of unhedged COGS pressure."},
    {t:"Interest payable overhang from FY24 facility resetting",b:"The £18m ABL facility was renewed January 2025 (HSBC UK Bank + HSBC Invoice Finance, per Companies House charges register cited in Diligence §Financial Performance). Beeswift remained covenant-compliant in FY24 (directors' going concern statement) but the FY24 interest expense of £0.87m vs EBITDA of £0.32m creates a structural cash drag that requires EBITDA recovery to break. Each 0.1x of interest cover improvement requires either +£87k of EBITDA or -£87k of interest expense — both achievable through working capital release flowing into reduced overdraft draw."},
    {t:"Capital allocation discipline yet to formalise",b:"Strategic Plan §9 explicitly states: 'no material acquisition should proceed until Year 1 thresholds on EBITDA trajectory, inventory days, debtor days and leadership bandwidth are met.' Plan B International (acquired Dec 2025) was strategically justified — circular workwear is a tailwind, not a distraction. But the next material capital allocation decision (whether bolt-on European reseller acquisition or organic Beeswift B.V. scale-up) hinges on hitting Year 1 thresholds, which Q1 is partially behind on. Board governance discipline becomes critical."},
    {t:"Cyber & portal-dependence cost not yet capitalised",b:"Diligence §External Forces (point 7): cyber/portal dependence rising as Safety Hub managed-vending and account-portal traffic increases. Beeswift holds Cyber Essentials, but the Strategic Plan principal risk register flags 'Digital and cyber resilience' as material. A cyber incident that disrupted the customer portal or vending network would directly hit cash collection cycles — a low-frequency high-severity tail risk that the £18m ABL facility would not buffer. Investment in cyber resilience needs to be positioned as a commercial necessity, not an IT cost."},
  ],
  action:"Execute a five-part cash & EBITDA acceleration programme — explicitly aligned to Strategic Plan Pillar 1 ('Restore Economic Engine'): (1) Accelerate the 90-day working capital diagnostic into a permanent monthly S&OP cadence — SKU-level inventory targets, debtor-collection sprint, supplier-term renegotiation, and an exception-led PMO. (2) Launch a structured FX hedging programme covering 60% of next-12-months USD/EUR purchase commitments — funded by treasury, no incremental headcount. (3) Drive a Profit-Per-SKU rationalisation wave 1 through the new centralised buying view — exit the bottom-quartile by gross margin contribution, freeing £1.5-2.0m of inventory capital. (4) Stand up a weekly Interest Cover Dashboard tracking trailing-90-day EBITDA / interest, ABL utilisation, debtor ageing, and inventory turn — direct CFO escalation on any covenant headroom narrowing. (5) Position the Year 1 'no M&A until thresholds met' rule as an explicit board capital-allocation gate, building investor and lender confidence.",
  targets:[
    "Interest cover: ≥0.6x Q2, ≥0.8x Q3, ≥1.0x by end FY26",
    "Inventory days: <150 by end Q2, <140 by end FY26",
    "Trade debtor days: <70 by end Q2, <65 by end FY26",
    "FX hedge coverage: ≥60% of next-12-months exposure by end Q2",
    "Working capital release: £2.5m cumulative by end H1 FY26",
    "Bank overdraft utilisation: <£11m by end H1 FY26",
  ],
  owner:"CFO / COO / Group Treasurer",confidence:"81%",
  investment:"£0.35m",returns:"£3.5-4.5m cash release + £0.4m annualised interest saving",roi:"11-14x within FY26",payback:"<1 quarter",
  invBreakdown:[
    {item:"S&OP cadence + working capital PMO",cost:"£0.12m"},
    {item:"FX hedging programme setup (treasury + advisor)",cost:"£0.08m"},
    {item:"Profit-Per-SKU analytics + rationalisation execution",cost:"£0.06m"},
    {item:"Interest Cover Dashboard + ABL covenant monitoring",cost:"£0.05m"},
    {item:"Cyber resilience uplift (commercial-grade)",cost:"£0.04m"},
  ],
  retBreakdown:[
    {item:"Inventory release (164→145 days × £18.1m × turn benefit)",range:"£1.8-2.2m"},
    {item:"Debtor release (76→68 days × £11.2m)",range:"£0.8-1.1m"},
    {item:"FX hedge benefit (0.3pp COGS protection)",range:"£0.2-0.3m"},
    {item:"Reduced overdraft + interest saving",range:"£0.3-0.4m"},
    {item:"SKU rationalisation cash unlock",range:"£0.4-0.5m"},
  ],
};

// ════════════════════════════════════════════════════════════════════════════
// KB FILES & PROCESSING STEPS
// ════════════════════════════════════════════════════════════════════════════
const KB_FILES = [
  {name:"Beeswift FY24 Group Accounts",ext:"pdf",size:"3.2 MB",desc:"Companies House filing · 01569085 · revenue, EBITDA, working capital, ABL covenants"},
  {name:"Beeswift Strategic Diligence (17 Apr 2026)",ext:"docx",size:"0.4 MB",desc:"Board-level commercial diligence · 6 competitor archetypes · 9 strategic priorities · 67 cited sources"},
  {name:"Beeswift 2026-2029 Forward Strategy",ext:"pdf",size:"0.2 MB",desc:"36-month plan · 6 strategic pillars · 14 operational KPIs · Year 1-3 targets"},
  {name:"Q1 FY26 Operations Data",ext:"xlsx",size:"1.8 MB",desc:"22 measure actuals · top-100 retention · OTIF · inventory + debtor days · Hub & circular pilots"},
];
const PROC_STEPS = [
  "Extracting text & tables from FY24 Group Accounts (Companies House)",
  "Parsing Strategic Diligence (17 Apr 2026) · 67 sources · 9 priorities",
  "Mapping 6 strategic pillars · 14 operational KPIs · Year 1-3 targets",
  "Identifying 22 performance measures across 2 strategic pillars",
  "Cross-referencing Q1 FY26 actuals vs FY24 baselines",
  "Calibrating Forecast Service · 7 KPI trajectory models",
  "Calibrating Action Effect Estimator from past cases (n=14, 9, 4 lighthouses)",
  "Detecting critical signals · running prescriptive engine",
  "Indexing for conversational query · loading Impact Ledger",
  "Analysis complete",
];

// ════════════════════════════════════════════════════════════════════════════
// CONVERSATIONAL INTELLIGENCE — Predictive/Prescriptive query examples
// (Showcases Reasoning Engine + Causal Impact Model + Action Ranker)
// ════════════════════════════════════════════════════════════════════════════
const SAMPLE_QUERIES = [
  {q:"What actions can we take to increase cash flow over the next 3 months?",icon:"💰"},
  {q:"What is the forecasted revenue for next month?",icon:"📈"},
  {q:"If inventory days drop to 140, what's the impact on EBITDA and interest cover?",icon:"⚙️"},
  {q:"Which 3 European key accounts should we prioritise to hit the 10-account Year 1 target?",icon:"🇪🇺"},
];

// Detailed reasoning trace for the showcase query: cash flow over 3 months
const Q1_REASONING = {
  query:"What actions can we take to increase cash flow over the next 3 months?",
  classified:{intent:"prescriptive · multi-step",entities:["cash flow","3-month horizon","working capital","interest cover"],confidence:"96%"},
  plan:[
    {step:"1. Decompose cash flow drivers",detail:"Identify all KPIs causally linked to operating cash flow: EBITDA, inventory days, debtor days, payable days, capex commitments, ABL drawdown.",tool:"Semantic Layer"},
    {step:"2. Quantify current-state gaps",detail:"Pull Q1 FY26 actuals for each driver and compare against Strategic Plan Year 1 targets.",tool:"Semantic Layer + SQL"},
    {step:"3. Run causal impact models",detail:"For each candidate action, predict cash impact range with confidence interval (calibrated against industry benchmarks + Beeswift historical).",tool:"Action Effect Estimator"},
    {step:"4. Apply constraint solver",detail:"Filter actions by feasibility — execution capacity, capex availability, customer impact risk, ABL covenant headroom.",tool:"Constraint Solver"},
    {step:"5. Run outcome simulator",detail:"Counterfactual simulation: apply ranked action bundle to Q2-Q3 forecast, compare vs do-nothing baseline.",tool:"Counterfactual Simulator"},
    {step:"6. Rank by impact × confidence ÷ effort",detail:"Composite score with KPI conflict penalty applied (e.g., aggressive debtor collection vs customer retention).",tool:"Action Ranker"},
  ],
  actions:[
    {rank:1,name:"Accelerate inventory rationalisation — bottom-quartile SKU exit",impact:"+£1.4-1.8m",confidence:"82%",effort:"Medium · 6-8 weeks",risk:"Low",owner:"COO + Buying",detail:"Exit ~3,800 SKUs (bottom quartile by GP × turn). Releases inventory capital without revenue impact (these SKUs contribute <2% revenue at <15% GP). Drops inventory days from 159 → 142.",ledgerStatus:"NEW · ready for approval"},
    {rank:2,name:"Debtor collection sprint — top 50 oldest balances",impact:"+£0.7-1.0m",confidence:"88%",effort:"Low · 3-4 weeks",risk:"Low",owner:"CFO + Credit Control",detail:"Targeted phone-led collection on top 50 debtor balances >60 days. Brings debtor days from 72 → 65. Uses existing credit-control capacity, no new headcount.",ledgerStatus:"NEW · ready for approval"},
    {rank:3,name:"Supplier payment-term renegotiation — top 20 suppliers",impact:"+£0.5-0.8m",confidence:"71%",effort:"Medium · 8-12 weeks",risk:"Low",owner:"COO + Procurement",detail:"Extend payable days from current ~38 to ~50 with top-20 strategic suppliers — leveraging volume, reciprocal exclusivity (incl. JCB, 3M, Honeywell), and longer-term commitments.",ledgerStatus:"NEW · ready for approval"},
    {rank:4,name:"FX hedge programme — USD/EUR 60% coverage",impact:"+£0.2-0.3m",confidence:"79%",effort:"Low · 2-3 weeks",risk:"Low",owner:"CFO / Treasurer",detail:"Lock 60% of next-12-month USD + EUR purchase commitments via forward contracts. Protects c.0.3pp of gross margin (£0.15-0.20m on Q2-Q4).",ledgerStatus:"NEW · ready for approval"},
    {rank:5,name:"Defer Year 2 capex — Hub site rollout",impact:"+£0.4-0.5m (timing)",confidence:"92%",effort:"Low · immediate",risk:"Medium · slows Hub scaling",owner:"CFO / Commercial Director",detail:"Defer 8 of planned 15 Hub site openings from H1 to H2 FY26. Cash positive in 3-month window but slows Pillar 4 (Solutions Mix) progress — KPI conflict penalty applied.",ledgerStatus:"NEW · pending board review · KPI conflict"},
  ],
  simulation:{
    baseline:{cashflow:"+£1.2m",ebitda:"£0.95m",intCover:"0.55x",invDays:"154",debtorDays:"70"},
    withActions:{cashflow:"+£3.8-4.6m",ebitda:"£1.35m",intCover:"0.78x",invDays:"142",debtorDays:"65"},
    delta:"+£2.6-3.4m incremental cash · +0.23x interest cover · -12 inventory days",
  },
  citations:["Strategic Plan §7 KPI Framework","FY24 Accounts §Working Capital","Diligence §Financial Performance"],
};

// Forecast (revenue) showcase
const PREDICTIVE = {
  // ── Layer 1: Baseline KPI trajectory forecast (probability distribution) ──
  forecast: {
    metric: "Group Revenue",
    horizonLabel: "6 months forward · Apr–Sep 2026",
    series: [
      // Trailing actuals (6mo) + forward forecast (6mo) with widening fan
      {month:"Oct 25",actual:4.62,forecast:4.50,p10:null,p90:null,hist:true},
      {month:"Nov 25",actual:4.71,forecast:4.65,p10:null,p90:null,hist:true},
      {month:"Dec 25",actual:4.45,forecast:4.55,p10:null,p90:null,hist:true},
      {month:"Jan 26",actual:4.58,forecast:4.70,p10:null,p90:null,hist:true},
      {month:"Feb 26",actual:4.48,forecast:4.60,p10:null,p90:null,hist:true},
      {month:"Mar 26",actual:4.74,forecast:4.65,p10:null,p90:null,hist:true},
      // Forward — fan widens with horizon
      {month:"Apr 26",actual:null,forecast:4.85,p10:4.65,p90:5.05,hist:false},
      {month:"May 26",actual:null,forecast:4.92,p10:4.62,p90:5.22,hist:false},
      {month:"Jun 26",actual:null,forecast:4.96,p10:4.58,p90:5.34,hist:false},
      {month:"Jul 26",actual:null,forecast:4.88,p10:4.45,p90:5.31,hist:false},
      {month:"Aug 26",actual:null,forecast:4.79,p10:4.30,p90:5.28,hist:false},
      {month:"Sep 26",actual:null,forecast:5.02,p10:4.45,p90:5.59,hist:false},
    ],
    headline: {p10:"£4.65m",p50:"£4.85m",p90:"£5.05m",horizon:"April 2026"},
    // ── Layer 2: Driver decomposition (waterfall) ──
    drivers: [
      {label:"FY22–25 monthly baseline",value:4.55,kind:"base"},
      {label:"+ Apr seasonal pattern",value:0.18,kind:"add",note:"avg +£0.18m vs annual mean"},
      {label:"+ JCB programme ramp",value:0.12,kind:"add",note:"order book +£100k MoM"},
      {label:"+ Top-100 retention 94.1%",value:0.09,kind:"add",note:"vs 93% baseline"},
      {label:"+ EU key-account mix",value:0.04,kind:"add",note:"4 lighthouses live"},
      {label:"− UK construction PMI 48.2",value:-0.06,kind:"sub",note:"PMI sub-50 for 4mo"},
      {label:"− Marketplace pricing index −3.1%",value:-0.03,kind:"sub",note:"commodity defence"},
      {label:"− Stock service constraint (159 days)",value:-0.04,kind:"sub",note:"OTIF dilution"},
      {label:"April 2026 forecast",value:4.85,kind:"final"},
    ],
    // ── Layer 3: External factors ──
    externals: [
      {name:"UK Construction PMI",current:"48.2",trend:"recovering",delta:"+1.4 vs Feb",impact:"−£0.06m vs neutral",weight:"high",status:"watch",regime:"sub-50 for 4 months · regime alert active"},
      {name:"BoE Base Rate",current:"4.50%",trend:"stable",delta:"unchanged",impact:"baseline holds",weight:"medium",status:"healthy",regime:"stable since Nov 2025"},
      {name:"GBP/USD (lagged 2mo)",current:"1.247",trend:"strengthening",delta:"+0.8% MoM",impact:"−£0.02m EU export",weight:"low",status:"healthy",regime:"normal"},
      {name:"PPE Marketplace Pricing Index",current:"−3.1% YoY",trend:"weakening",delta:"−0.4pp MoM",impact:"−£0.03m commodity",weight:"medium",status:"watch",regime:"normal"},
      {name:"Mfg/Construction GDP nowcast",current:"+0.2% q/q",trend:"flat",delta:"unchanged",impact:"baseline",weight:"medium",status:"healthy",regime:"normal"},
    ],
    // ── Layer 5: Scenarios ──
    scenarios: [
      {name:"Base case",rev:"£4.85m",prob:55,driver:"PMI 48–50, JCB ramp continues, retention 94%",color:"violet"},
      {name:"Upside · construction recovery",rev:"£5.15m",prob:25,driver:"PMI > 50, JCB pull-through, no top-100 churn",color:"green"},
      {name:"Downside · marketplace pressure",rev:"£4.55m",prob:20,driver:"Commodity defence breaks, 1–2 top-100 churn, PMI < 47",color:"amber"},
    ],
    // ── Sensitivity analysis ──
    sensitivity: [
      {driver:"UK Construction PMI",unit:"+1pt",impact:0.18,elasticity:"high",isLever:false},
      {driver:"JCB order book",unit:"+£100k",impact:0.12,elasticity:"high",isLever:true},
      {driver:"Top-100 retention",unit:"+1pp",impact:0.09,elasticity:"medium",isLever:true},
      {driver:"OTIF service level",unit:"+1pp",impact:0.07,elasticity:"medium",isLever:true},
      {driver:"Marketplace pricing",unit:"−5%",impact:-0.06,elasticity:"medium",isLever:false},
      {driver:"GBP/USD",unit:"−1c (GBP weak)",impact:0.04,elasticity:"low",isLever:false},
    ],
  },
  // ── Causal Impact: Action Effect Estimator with approach honesty ──
  actions: [
    {
      id:"sku_cull",
      name:"Rationalise bottom-decile slow-moving SKUs (~1,800 of 20,000)",
      summary:"Cull SKUs with <2 turns/yr that aren't compliance-mandatory or JCB-branded. Stock cleared to ABL-aware write-down schedule.",
      effect:{kpi:"Inventory days",p10:-9,p50:-14,p90:-18,unit:" days",cashEquiv:"+£1.2m to +£2.0m released over 90 days"},
      approach:{level:2,name:"Matched comparisons",detail:"14 similar SKU-rationalisation programmes across mid-market PPE/industrial distributors (FY21–FY24). Matched on inventory size, SKU breadth, channel mix, ABL facility presence. Unobservable confounder: management execution quality.",confidence:"Moderate"},
      assumptions:[
        "No material churn from customers reliant on long-tail SKUs (validated against top-100 buy patterns)",
        "Stock written down within ABL covenants — no facility headroom impact",
        "OTIF on retained SKUs maintained at ≥96%",
      ],
      heterogeneity:[
        {context:"JCB-branded SKUs (high-velocity)",effect:"do not rationalise · 0 days",rag:"green"},
        {context:"Compliance-mandatory SKUs",effect:"do not rationalise · 0 days",rag:"green"},
        {context:"Long-tail technical apparel (low velocity)",effect:"−18 to −24 days",rag:"red"},
        {context:"Retained core (>4 turns/yr)",effect:"−2 to −4 days · housekeeping only",rag:"amber"},
      ],
      pastCases:[
        {label:"Group A · FY23 mid-market PPE distributor",predicted:"−12 days",actual:"−15 days",outcome:"above-band",delta:"+3 days vs predicted",learning:"Execution quality higher than expected · weight up"},
        {label:"Group B · FY22 industrial supplies",predicted:"−16 days",actual:"−13 days",outcome:"in-band",delta:"−3 days vs predicted",learning:"Customer pushback reduced cull scope by 8%"},
        {label:"Group C · FY24 specialty workwear",predicted:"−10 days",actual:"−9 days",outcome:"in-band",delta:"−1 day vs predicted",learning:"As predicted"},
      ],
    },
    {
      id:"debtor",
      name:"Tighten debtor collection on top-50 accounts (50→30 day terms)",
      summary:"Move top-50 accounts from 50-day to 30-day terms via dunning automation, early-payment discount, escalation to commercial director on day 35.",
      effect:{kpi:"Debtor days",p10:-5,p50:-9,p90:-13,unit:" days",cashEquiv:"+£0.8m to +£1.4m released over 90 days"},
      approach:{level:2,name:"Matched comparisons",detail:"9 mid-market distributors with similar customer concentration that ran comparable dunning programmes (FY22–FY24). Confound risk: relationships with top-50 accounts vary qualitatively.",confidence:"Moderate"},
      assumptions:[
        "Top-50 accounts retained — no terms-driven churn (relationship risk on 3 specific accounts flagged separately)",
        "Early-payment discount cost ≤ 0.4% of revenue",
        "Commercial team capacity exists for escalation flow",
      ],
      heterogeneity:[
        {context:"Tier-1 accounts (>£500k/yr · long history)",effect:"−3 to −5 days · use discount only · low risk",rag:"green"},
        {context:"Tier-2 accounts (£100–500k · stable)",effect:"−9 to −12 days · full programme",rag:"amber"},
        {context:"Tier-3 (£50–100k · transactional)",effect:"−12 to −16 days · firm escalation",rag:"green"},
        {context:"3 flagged accounts (relationship risk)",effect:"exclude from programme · 0 days",rag:"red"},
      ],
      pastCases:[
        {label:"Group D · FY23 distributor",predicted:"−10 days",actual:"−8 days",outcome:"in-band",delta:"−2 days vs predicted",learning:"As predicted"},
        {label:"Group E · FY24 industrial supplier",predicted:"−12 days",actual:"−6 days",outcome:"below-band",delta:"−6 days vs predicted",learning:"2 accounts churned · model now penalises tier-1 inclusion"},
        {label:"Group F · FY22 wholesale",predicted:"−8 days",actual:"−9 days",outcome:"in-band",delta:"+1 day vs predicted",learning:"As predicted"},
      ],
    },
    {
      id:"jcb_premium",
      name:"Launch JCB premium pricing ladder (+8% on certified categories)",
      summary:"Reposition JCB-branded technical apparel and certified PPE to premium tier; +8% list, retain core volumes via switching costs.",
      effect:{kpi:"Gross margin",p10:0.4,p50:0.7,p90:1.1,unit:"pp",cashEquiv:"+£0.32m to +£0.88m incremental GP/yr"},
      approach:{level:1,name:"Naive correlation + Ledger priors",detail:"No matched-comparison set available — JCB programme is too recent (Jul 2024). Estimate based on premium-PPE pricing studies (industry priors) + Beeswift's own JCB performance vs core range. Confound risk: high — premium pricing uplift varies by channel.",confidence:"Low"},
      assumptions:[
        "Volume elasticity ≤ 0.6 (most customers absorb +8% on branded certified products)",
        "Channel partners pass through ≥ 70% of price uplift (not absorbed in margin)",
        "No competitive matching by direct rivals within 6 months",
      ],
      heterogeneity:[
        {context:"Direct B2B (account portal)",effect:"+1.2 to +1.6pp · low elasticity",rag:"green"},
        {context:"Channel/reseller pass-through",effect:"+0.5 to +0.9pp · partial pass-through",rag:"amber"},
        {context:"Marketplace exposure",effect:"+0.0 to +0.3pp · price-checked",rag:"red"},
        {context:"Tender / framework accounts",effect:"locked · 0pp until renewal",rag:"amber"},
      ],
      pastCases:[
        {label:"Beeswift · FY24 JCB launch (limited)",predicted:"+0.8pp",actual:"+0.6pp",outcome:"in-band",delta:"−0.2pp vs predicted",learning:"Channel pass-through weaker than priors"},
        {label:"Industry · premium PPE re-tier 2023",predicted:"+1.0pp",actual:"+0.7pp",outcome:"in-band",delta:"−0.3pp vs predicted",learning:"Marketplace exposure dilutes"},
      ],
    },
    {
      id:"eu_account",
      name:"Open EU key account #11 (Benelux logistics customer · multi-site)",
      summary:"Convert lighthouse pipeline #11 — 14-site Benelux logistics customer requiring mirrored stock + multilingual support. Onboarding 60 days; full revenue from month 3.",
      effect:{kpi:"Group revenue (monthly)",p10:0.06,p50:0.11,p90:0.17,unit:"£m/mo",cashEquiv:"+£0.7m to +£2.0m annualised · margin in-line with EU avg"},
      approach:{level:3,name:"Structural model + EU lighthouse priors",detail:"Calibrated against 4 existing EU lighthouse onboardings (3-site, 7-site, 11-site, 9-site). Site-count elasticity estimated; revenue scales sub-linearly above 10 sites. Confidence higher because of bottom-up site economics.",confidence:"Moderate-High"},
      assumptions:[
        "Onboarding completes within 75 days (current pipeline P50)",
        "Mirrored Almelo EDC stock holding sufficient — no incremental NDC capacity needed",
        "Customer maintains all 14 sites in scope (signed for 12 — 2 pending)",
      ],
      heterogeneity:[
        {context:"Sites 1–10 (signed)",effect:"+£0.08m/mo · structural ramp",rag:"green"},
        {context:"Sites 11–12 (signed · activating month 4)",effect:"+£0.02m/mo · partial ramp",rag:"green"},
        {context:"Sites 13–14 (pending signature)",effect:"+£0.0–0.04m/mo · contingent",rag:"amber"},
        {context:"Cross-sell to sister-co (option, not signed)",effect:"upside · not modelled",rag:"amber"},
      ],
      pastCases:[
        {label:"EU Account #7 · FY24 onboarding",predicted:"+£0.09m/mo",actual:"+£0.10m/mo",outcome:"in-band",delta:"+£0.01m",learning:"As predicted"},
        {label:"EU Account #9 · FY25 onboarding",predicted:"+£0.13m/mo",actual:"+£0.11m/mo",outcome:"in-band",delta:"−£0.02m",learning:"Onboarding 90 days vs 75 predicted"},
        {label:"EU Account #4 · FY23 onboarding",predicted:"+£0.07m/mo",actual:"+£0.08m/mo",outcome:"in-band",delta:"+£0.01m",learning:"As predicted"},
      ],
    },
  ],
  // ── Calibration tracker ──
  calibration: {
    summary:{coverage:"94%",coverageTarget:"80%",mape:"4.2%",mapeTarget:"<6%",lastRecal:"24 Mar 2026"},
    mapeHistory:[
      {month:"Apr 25",mape:5.8},{month:"May 25",mape:5.2},{month:"Jun 25",mape:6.1},
      {month:"Jul 25",mape:5.5},{month:"Aug 25",mape:5.0},{month:"Sep 25",mape:4.9},
      {month:"Oct 25",mape:4.6},{month:"Nov 25",mape:4.4},{month:"Dec 25",mape:4.7},
      {month:"Jan 26",mape:4.5},{month:"Feb 26",mape:4.3},{month:"Mar 26",mape:4.2},
    ],
    biasLog:[
      {date:"18 Jul 2025",finding:"Apr–Jun 2025 forecasts 1.1pp optimistic vs actual",action:"Auto-recalibration · construction-PMI weight reduced",severity:"medium"},
      {date:"12 Oct 2025",finding:"Regime detector flagged sustained PMI sub-50 vs FY22–24 prior",action:"Manual review · seasonal weights revised",severity:"medium"},
      {date:"04 Feb 2026",finding:"Marketplace-pricing index relationship strengthened post-Q4",action:"Auto-recalibration · weight increased",severity:"low"},
      {date:"Current",finding:"No material bias detected since Nov 2025",action:"Monitoring continues",severity:"healthy"},
    ],
  },
  // ── Model registry ──
  models:[
    {name:"Group Revenue · KPI Trajectory",type:"XGBoost ensemble + Prophet seasonal",version:"v3.2.1",trained:"24 Mar 2026",mape:"4.2%",coverage:"94%",health:"green"},
    {name:"Inventory Days · KPI Trajectory",type:"State-space + AR(2)",version:"v2.4.0",trained:"24 Mar 2026",mape:"3.1%",coverage:"91%",health:"green"},
    {name:"EBITDA · Mechanical projection",type:"GP × revenue − OPEX accounting model",version:"v1.8.0",trained:"24 Mar 2026",mape:"6.8%",coverage:"88%",health:"amber"},
    {name:"Action: SKU rationalisation",type:"Matched comparisons (n=14)",version:"v1.2.0",trained:"24 Mar 2026",mape:"n/a · Ledger-tracked",coverage:"3 of 3 in-band",health:"green"},
    {name:"Action: Debtor squeeze",type:"Matched comparisons (n=9)",version:"v1.1.0",trained:"24 Mar 2026",mape:"n/a · Ledger-tracked",coverage:"2 of 3 in-band",health:"amber"},
    {name:"Action: JCB premium pricing",type:"Naive correlation + priors",version:"v0.4.0",trained:"24 Mar 2026",mape:"n/a · Ledger-tracked",coverage:"2 of 2 in-band · low n",health:"amber"},
    {name:"Action: EU key account onboarding",type:"Structural model (n=4 lighthouses)",version:"v2.0.0",trained:"24 Mar 2026",mape:"n/a · Ledger-tracked",coverage:"3 of 3 in-band",health:"green"},
  ],
};

// ════════════════════════════════════════════════════════════════════════════
// IMPACT LEDGER — past recommendations · accountability moat
// ════════════════════════════════════════════════════════════════════════════
const LEDGER = [
  {
    id:"REC-2026-Q1-001",date:"15 Jan 2026",title:"JCB Channel Activation Wave 1 — top 12 reseller partners",
    status:"In progress",statusKey:"amber",
    predicted:"£0.30m Q1 contribution",actual:"£0.21m Q1 contribution",variance:"-30%",
    confidence:"73%",delta:"Below predicted band (p10–p90: £0.22-£0.38m)",
    learning:"Reseller engagement strong (10 of 12 active) but channel inventory cycles longer than modelled. Calibration update applied to JCB elasticity model — new prediction for Q2 reduces variance.",
  },
  {
    id:"REC-2025-Q4-014",date:"03 Dec 2025",title:"Beeswift B.V. — Benelux key-account pipeline (Wave 1)",
    status:"On track",statusKey:"green",
    predicted:"7-10 live key accounts by end Q1",actual:"7 live · 4 in pipeline",variance:"In band",
    confidence:"79%",delta:"At lower end of p50 band — overseas mix still progressing (24.6%→27.1%)",
    learning:"Multilingual portal capability flagged as key conversion accelerator. Recommendation: prioritise NL/DE-language content for Q2.",
  },
  {
    id:"REC-2025-Q4-009",date:"22 Nov 2025",title:"Inventory rationalisation Wave 1 — exit 1,800 slow-moving SKUs",
    status:"Completed",statusKey:"green",
    predicted:"-8 inventory days · £0.95m cash release",actual:"-5 inventory days · £0.62m cash release",variance:"-35%",
    confidence:"81%",delta:"Below predicted band — slower-than-modelled stock run-down on exited SKUs",
    learning:"Markdown clearance pace was optimistic. Calibration update: exit-pace prior reduced from 90d to 120d for next wave. Wave 2 forecast accordingly tightened.",
  },
  {
    id:"REC-2025-Q3-022",date:"08 Sep 2025",title:"Plan B International — circular workwear platform acquisition",
    status:"Completed",statusKey:"green",
    predicted:"5+ live circular accounts within 6 months · ESG account-winning capability",actual:"4 live · 2 in legal · ESG capability scoring positive in 6 of 8 RFPs",variance:"+12% on RFP impact",
    confidence:"68%",delta:"Above expected ESG impact · marginally below account count",
    learning:"Circular proposition is winning at evaluation stage but customer onboarding cycles longer (mean 14 weeks vs 10 modelled). Calibration applied to Year 2 ramp model.",
  },
  {
    id:"REC-2025-Q3-003",date:"14 Jul 2025",title:"Safety Hub managed-vending — lighthouse customer programme",
    status:"In progress",statusKey:"amber",
    predicted:"15 sites live by end Q1 FY26 · £0.18m recurring revenue",actual:"12 sites live · £0.13m recurring",variance:"-25%",
    confidence:"71%",delta:"Below predicted band — site implementation slower than modelled in regulated industries",
    learning:"Site-readiness gating (electrical, footprint) longer in pharma/healthcare verticals. Future Hub elasticity model adjusted: site-readiness lag prior increased to 8 weeks.",
  },
];

// ════════════════════════════════════════════════════════════════════════════
// ATOMS
// ════════════════════════════════════════════════════════════════════════════
function RDot({s,sz=7}){const c=ragHex(s),k=ragKey(s);return <span style={{display:"inline-block",width:sz,height:sz,borderRadius:"50%",background:c,boxShadow:"0 0 5px rgba("+RGB[k]+",0.5)",flexShrink:0}}/>}
function OLabel({children}){return <div style={{fontSize:11,color:C.s500,textTransform:"uppercase",letterSpacing:"0.05em",fontWeight:500,marginBottom:4,fontFamily:F}}>{children}</div>}
function SynBadge(){return <span style={{...gBadge("violet"),fontSize:9,fontWeight:600,color:C.violet600,letterSpacing:"0.05em",fontFamily:F,textTransform:"uppercase",padding:"2px 7px"}}>Q1 FY26 Synthetic</span>}
function TrendIco({t}){if(t==="up")return <TrendingUp size={12} style={{color:C.green600}}/>;if(t==="down")return <TrendingDown size={12} style={{color:C.red600}}/>;return <Minus size={12} style={{color:C.amber500}}/>}
function PBar({pct,rag}){const c=rag==="green"?"linear-gradient(90deg,"+C.green600+",#22C55E)":rag==="red"?"linear-gradient(90deg,"+C.red600+",#EF4444)":"linear-gradient(90deg,"+C.amber500+",#FCD34D)";return(<div style={{width:"100%",height:3,borderRadius:2,background:C.s200}}><div style={{width:Math.min(pct,100)+"%",height:"100%",borderRadius:2,background:c,transition:"width 0.8s ease"}}/></div>)}
function FileExtIcon({ext}){const k=ext==="pdf"?"red":ext==="xlsx"?"green":ext==="docx"?"blue":"violet";const col=k==="red"?C.red600:k==="green"?C.green600:k==="blue"?C.blue600:C.violet600;return(<div style={{width:36,height:36,borderRadius:8,background:"rgba("+RGB[k]+",0.12)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><FileText size={16} style={{color:col}}/></div>)}

// ════════════════════════════════════════════════════════════════════════════
// MEASURE TILE
// ════════════════════════════════════════════════════════════════════════════
function MTile({m,onSignalClick}){
  const isSignal=m.rag==="red",k=ragKey(m.rag);
  const aColor=isSignal?C.red600:m.trend==="up"?C.green600:C.s950;
  return(
    <div onClick={isSignal&&m.sid?()=>onSignalClick(m.sid):undefined}
      style={{...GL.card,borderRadius:12,padding:"14px 16px",position:"relative",overflow:"hidden",cursor:isSignal&&m.sid?"pointer":"default",
        border:isSignal?"1px solid rgba("+RGB.red+",0.4)":"1px solid rgba(255,255,255,0.7)",
        animation:isSignal&&m.sid?"signalPulse 2.5s ease-in-out infinite":"none",transition:"transform 0.15s"}}
      onMouseEnter={e=>{if(isSignal&&m.sid)e.currentTarget.style.transform="translateY(-1px)"}}
      onMouseLeave={e=>{if(isSignal&&m.sid)e.currentTarget.style.transform="translateY(0)"}}>
      <div style={{position:"absolute",top:-20,right:-20,width:80,height:80,borderRadius:"50%",background:"radial-gradient(circle,rgba("+RGB[k]+",0.08) 0%,transparent 70%)",pointerEvents:"none"}}/>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:8,marginBottom:10}}>
        <span style={{fontSize:13,color:C.s700,lineHeight:1.35,fontFamily:F,flex:1,fontWeight:isSignal?500:400}}>{m.label}</span>
        <div style={{display:"flex",alignItems:"center",gap:4,flexShrink:0}}><TrendIco t={m.trend}/><RDot s={m.rag} sz={6}/></div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:6,marginBottom:10,padding:"9px 0",borderTop:"1px solid rgba(255,255,255,0.5)",borderBottom:"1px solid rgba(255,255,255,0.5)"}}>
        {[{l:"FY24 Baseline",v:m.fy25,c:C.s500,big:false},{l:"Q1 Target",v:m.q1t,c:C.s700,big:false},{l:"Q1 Actual",v:m.q1a,c:aColor,big:true}].map(({l,v,c,big},i)=>(
          <div key={i} style={{textAlign:"center"}}>
            <div style={{fontSize:9,color:C.s500,textTransform:"uppercase",letterSpacing:"0.05em",fontWeight:500,marginBottom:3,fontFamily:F}}>{l}</div>
            <div style={{fontSize:big?17:12,fontWeight:big?600:400,color:c,fontFamily:F,fontVariantNumeric:"tabular-nums",lineHeight:1.1}}>{v}</div>
          </div>
        ))}
      </div>
      <PBar pct={m.pct} rag={m.rag}/>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:8}}>
        <SynBadge/>
        <span style={{fontSize:10,color:C.s500,fontStyle:"italic",fontFamily:F}}>{m.ref}</span>
      </div>
      {isSignal&&m.sid&&(
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginTop:9,paddingTop:8,borderTop:"1px solid rgba("+RGB.red+",0.2)"}}>
          <div style={{display:"flex",alignItems:"center",gap:5}}>
            <AlertTriangle size={11} style={{color:C.red600}}/><span style={{fontSize:11,fontWeight:600,color:C.red600,fontFamily:F}}>Critical signal</span>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:3}}><span style={{fontSize:11,color:C.red600,fontFamily:F}}>View analysis</span><ChevronRight size={11} style={{color:C.red600}}/></div>
        </div>
      )}
    </div>
  );
}

function PillarSec({pillar,onSignalClick}){
  const g=pillar.measures.filter(m=>m.rag==="green").length,a=pillar.measures.filter(m=>m.rag==="amber").length,r=pillar.measures.filter(m=>m.rag==="red").length;
  return(
    <div>
      <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:4}}>
        <span style={{fontSize:36,fontWeight:600,color:C.s300,lineHeight:1,fontFamily:F,fontVariantNumeric:"tabular-nums"}}>{pillar.id}</span>
        <div><h3 style={{fontSize:18,fontWeight:600,color:C.s950,margin:0,fontFamily:F}}>{pillar.name}</h3><p style={{fontSize:13,color:C.s500,margin:"2px 0 0",fontFamily:F}}>{pillar.sub}</p></div>
      </div>
      <div style={{...GL.card,borderRadius:8,padding:"8px 14px",display:"inline-flex",alignItems:"center",gap:14,flexWrap:"wrap",marginBottom:14,marginLeft:48}}>
        {[{s:"green",n:g,l:"on track"},{s:"amber",n:a,l:"watch"},{s:"red",n:r,l:"signal"}].map(({s,n,l})=>(
          <span key={s} style={{display:"flex",alignItems:"center",gap:5,fontSize:12,color:C.s700,fontFamily:F}}><RDot s={s} sz={6}/>{n} {l}</span>
        ))}
        <span style={{fontSize:11,color:C.s500,fontStyle:"italic",fontFamily:F}}>Source: {pillar.src}</span>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(210px,1fr))",gap:12}}>
        {pillar.measures.map((m,i)=><MTile key={i} m={m} onSignalClick={onSignalClick}/>)}
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// CLIENT BANNER
// ════════════════════════════════════════════════════════════════════════════
function ClientBanner(){
  return(
    <div style={{...GL.strong,borderRadius:12,padding:"18px 22px",marginBottom:20,position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",inset:0,background:"linear-gradient(135deg,rgba(23,41,73,0.05) 0%,rgba(234,88,12,0.04) 100%)",pointerEvents:"none"}}/>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:14}}>
        <div style={{display:"flex",alignItems:"center",gap:14}}>
          <div style={{width:46,height:46,borderRadius:10,background:C.navy900,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
            <span style={{fontSize:11,fontWeight:700,color:C.linen100,letterSpacing:"0.04em",fontFamily:F}}>BSW</span>
          </div>
          <div>
            <div style={{fontSize:17,fontWeight:600,color:C.s950,fontFamily:F}}>Beeswift Ltd</div>
            <div style={{fontSize:12,color:C.s500,fontFamily:F}}>UK PPE & workwear platform · 144k sq ft Birmingham NDC + Almelo EDC · ~150 people · Q1 FY26 Strategic Intelligence</div>
          </div>
        </div>
        <div style={{display:"flex",gap:18,flexWrap:"wrap"}}>
          {[{l:"FY24 Revenue",v:"£53.7m"},{l:"EBITDA",v:"£0.32m"},{l:"Overseas Mix",v:"24.6%"},{l:"ABL Facility",v:"£18m"},{l:"SKUs Stocked",v:"20k+"}].map(({l,v})=>(
            <div key={l} style={{textAlign:"center"}}>
              <div style={{fontSize:9,color:C.s500,textTransform:"uppercase",letterSpacing:"0.05em",fontWeight:500,fontFamily:F,marginBottom:3}}>{l}</div>
              <div style={{fontSize:17,fontWeight:600,color:C.s950,fontVariantNumeric:"tabular-nums",fontFamily:F}}>{v}</div>
            </div>
          ))}
        </div>
        <div style={{...gAlert("red",C.red600),padding:"10px 14px",display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:32,height:32,borderRadius:8,background:"rgba("+RGB.red+",0.12)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><AlertTriangle size={14} style={{color:C.red600}}/></div>
          <div>
            <div style={{fontSize:12,fontWeight:600,color:C.s950,fontFamily:F}}>2 critical signals detected</div>
            <div style={{fontSize:11,color:C.s500,fontFamily:F}}>Q1 FY26 data ingested · 1 April 2026</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// DASHBOARD OVERVIEW
// ════════════════════════════════════════════════════════════════════════════
function Dashboard({setSec}){
  const all=[...PA.measures,...PB.measures];
  const g=all.filter(m=>m.rag==="green").length,a=all.filter(m=>m.rag==="amber").length,r=all.filter(m=>m.rag==="red").length;
  return(
    <div>
      <ClientBanner/>
      <div style={{...GL.card,borderRadius:8,padding:"9px 16px",display:"flex",alignItems:"center",gap:16,flexWrap:"wrap",marginBottom:22}}>
        <span style={{fontSize:13,color:C.s700,fontFamily:F,fontWeight:500}}>Platform health: {all.length} measures across 2 strategic pillars</span>
        <div style={{height:14,width:1,background:C.s300}}/>
        {[{s:"green",n:g,l:"on track"},{s:"amber",n:a,l:"watch"},{s:"red",n:r,l:"critical"}].map(({s,n,l})=>(
          <span key={s} style={{display:"flex",alignItems:"center",gap:5,fontSize:12,color:C.s700,fontFamily:F}}><RDot s={s} sz={6}/>{n} {l}</span>
        ))}
        <div style={{height:14,width:1,background:C.s300}}/>
        <span style={{fontSize:11,color:C.s500,fontFamily:F,fontStyle:"italic"}}>Source: FY24 Group Accounts + Strategic Diligence (17 Apr 2026) + Strategic Plan 2026-2029</span>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:32}}>
        <PillarSec pillar={PA} onSignalClick={(sid)=>setSec(sid)}/>
        <PillarSec pillar={PB} onSignalClick={(sid)=>setSec(sid)}/>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// SIGNAL DEEP DIVE
// ════════════════════════════════════════════════════════════════════════════
function SignalDeepDive({sig,setSec}){
  return(
    <div>
      <button onClick={()=>setSec("dashboard")} style={{display:"flex",alignItems:"center",gap:6,padding:"7px 14px",borderRadius:8,border:"none",cursor:"pointer",background:"transparent",color:C.s700,fontSize:13,marginBottom:18,fontFamily:F}}><ArrowLeft size={14}/>Back to Dashboard</button>
      <div style={{...gAlert("red",C.red600),padding:"22px 26px",marginBottom:22,boxShadow:"0 4px 24px rgba("+RGB.red+",0.12),0 0 8px rgba("+RGB.red+",0.2)"}}>
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
          <span style={{...gBadge("red"),fontSize:10,fontWeight:600,color:C.red600,fontFamily:F}}>Critical Signal</span>
          <span style={{fontSize:12,color:C.s500,fontFamily:F}}>{sig.pillar}</span>
        </div>
        <h1 style={{fontSize:24,fontWeight:600,color:C.s950,marginBottom:14,fontFamily:F}}>{sig.label}</h1>
        <div style={{display:"flex",gap:24,marginBottom:18,flexWrap:"wrap"}}>
          {[{l:"Q1 Actual",v:sig.actual,c:C.red600},{l:"Q1 Target",v:sig.target,c:C.s700},{l:"Variance",v:sig.gap,c:C.red600}].map(({l,v,c})=>(
            <div key={l}>
              <div style={{fontSize:10,color:C.s500,textTransform:"uppercase",letterSpacing:"0.05em",fontWeight:500,fontFamily:F,marginBottom:3}}>{l}</div>
              <div style={{fontSize:24,fontWeight:600,color:c,fontFamily:F,fontVariantNumeric:"tabular-nums"}}>{v}</div>
            </div>
          ))}
        </div>
        <p style={{fontSize:14,color:C.s700,lineHeight:1.6,margin:0,fontFamily:F}}>{sig.description}</p>
      </div>
      <div style={{...GL.card,borderRadius:12,marginBottom:20,overflow:"hidden"}}>
        <div style={{padding:"14px 20px",borderBottom:"1px solid rgba(255,255,255,0.5)"}}>
          <OLabel>Root cause analysis</OLabel>
          <h2 style={{fontSize:18,fontWeight:600,color:C.s950,margin:0,fontFamily:F}}>Why is this happening?</h2>
        </div>
        <div style={{padding:"16px 20px",display:"flex",flexDirection:"column",gap:10}}>
          {sig.causes.map((cause,i)=>(
            <div key={i} style={{...GL.strong,borderRadius:8,padding:"14px 16px",borderLeft:"4px solid "+C.amber500,boxShadow:"0 0 8px rgba("+RGB.amber+",0.12)"}}>
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
                <span style={{width:20,height:20,borderRadius:"50%",background:"rgba("+RGB.amber+",0.15)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:600,color:C.amber500,flexShrink:0,fontFamily:F}}>{i+1}</span>
                <span style={{fontSize:14,fontWeight:600,color:C.s950,fontFamily:F}}>{cause.t}</span>
              </div>
              <p style={{fontSize:13,color:C.s700,lineHeight:1.55,margin:"0 0 0 28px",fontFamily:F}}>{cause.b}</p>
            </div>
          ))}
        </div>
      </div>
      <div style={{...gAlert("violet",C.violet600),padding:"22px 24px",marginBottom:20,boxShadow:"0 4px 24px rgba("+RGB.violet+",0.08),0 0 8px rgba("+RGB.violet+",0.2)"}}>
        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:14}}>
          <span style={{...gBadge("violet"),fontSize:10,fontWeight:600,color:C.violet600,fontFamily:F}}>AI Recommendation</span>
          <span style={{fontSize:12,color:C.s500,fontFamily:F}}>Confidence: {sig.confidence} · Owner: {sig.owner}</span>
        </div>
        <p style={{fontSize:14,color:C.s700,lineHeight:1.6,margin:"0 0 18px",fontFamily:F}}>{sig.action}</p>
        <OLabel>Target measures</OLabel>
        <div style={{display:"flex",flexDirection:"column",gap:6,marginBottom:18}}>
          {sig.targets.map((t,i)=>(
            <div key={i} style={{display:"flex",alignItems:"flex-start",gap:8,...GL.card,borderRadius:8,padding:"9px 14px"}}>
              <Target size={12} style={{color:C.teal600,flexShrink:0,marginTop:1}}/><span style={{fontSize:13,color:C.s700,fontFamily:F}}>{t}</span>
            </div>
          ))}
        </div>
        <div style={{display:"flex",gap:10}}>
          <button style={{padding:"10px 28px",borderRadius:6,border:"none",cursor:"pointer",fontSize:14,fontWeight:500,background:C.navy900,color:"#FFFFFF",fontFamily:F}}>Approve & Log to Ledger</button>
          <button style={{padding:"10px 28px",borderRadius:6,cursor:"pointer",fontSize:14,fontWeight:500,...GL.card,color:C.s950,fontFamily:F}}>Decline</button>
        </div>
      </div>
      <div style={{...GL.card,borderRadius:12,overflow:"hidden"}}>
        <div style={{padding:"14px 20px",borderBottom:"1px solid rgba(255,255,255,0.5)"}}>
          <OLabel>ROI analysis</OLabel>
          <h2 style={{fontSize:18,fontWeight:600,color:C.s950,margin:0,fontFamily:F}}>Investment vs projected return</h2>
        </div>
        <div style={{padding:"18px 20px"}}>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",gap:12,marginBottom:20}}>
            {[{l:"Investment required",v:sig.investment,c:C.s950},{l:"Projected return",v:sig.returns,c:C.green600},{l:"ROI",v:sig.roi,c:C.green600},{l:"Payback period",v:sig.payback,c:C.teal600}].map(({l,v,c})=>(
              <div key={l} style={{...GL.strong,borderRadius:10,padding:"14px 16px",position:"relative",overflow:"hidden"}}>
                <div style={{position:"absolute",top:-10,right:-10,width:50,height:50,borderRadius:"50%",background:"rgba("+RGB.violet+",0.05)",pointerEvents:"none"}}/>
                <OLabel>{l}</OLabel>
                <div style={{fontSize:16,fontWeight:600,color:c,fontFamily:F,fontVariantNumeric:"tabular-nums",lineHeight:1.3,marginTop:4}}>{v}</div>
              </div>
            ))}
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
            <div>
              <OLabel>Investment breakdown</OLabel>
              <div style={{...GL.strong,borderRadius:8,overflow:"hidden"}}>
                {sig.invBreakdown.map((row,i)=>(
                  <div key={i} style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,padding:"10px 14px",borderBottom:i<sig.invBreakdown.length-1?"1px solid rgba(255,255,255,0.5)":"none"}}>
                    <span style={{fontSize:12,color:C.s700,fontFamily:F,flex:1}}>{row.item}</span>
                    <span style={{fontSize:13,fontWeight:600,color:C.s950,fontFamily:F,fontVariantNumeric:"tabular-nums",flexShrink:0}}>{row.cost}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <OLabel>Return breakdown</OLabel>
              <div style={{...GL.strong,borderRadius:8,overflow:"hidden"}}>
                {sig.retBreakdown.map((row,i)=>(
                  <div key={i} style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,padding:"10px 14px",borderBottom:i<sig.retBreakdown.length-1?"1px solid rgba(255,255,255,0.5)":"none"}}>
                    <span style={{fontSize:12,color:C.s700,fontFamily:F,flex:1}}>{row.item}</span>
                    <span style={{fontSize:13,fontWeight:600,color:row.range.startsWith("-")?C.red600:C.green600,fontFamily:F,fontVariantNumeric:"tabular-nums",flexShrink:0}}>{row.range}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// CONVERSATIONAL INTELLIGENCE — "Ask the AI"
// Showcases: query classification → reasoning plan → causal trace → action ranker
// ════════════════════════════════════════════════════════════════════════════
function AskAI(){
  const [stage,setStage]=useState(0); // 0=idle, 1=classifying, 2=planning, 3=executing, 4=complete
  const [showReasoning,setShowReasoning]=useState(true);
  const [activePlanStep,setActivePlanStep]=useState(0);
  const tref=useRef({});

  const runQuery=()=>{
    setStage(1);setActivePlanStep(0);
    tref.current.t1=setTimeout(()=>setStage(2),900);
    tref.current.t2=setTimeout(()=>{setStage(3);
      [0,1,2,3,4,5].forEach((i)=>{tref.current["s"+i]=setTimeout(()=>setActivePlanStep(i+1),1900+i*450)});
    },1800);
    tref.current.t3=setTimeout(()=>setStage(4),5400);
  };
  const reset=()=>{Object.values(tref.current).forEach(t=>clearTimeout(t));setStage(0);setActivePlanStep(0)};

  const Q=Q1_REASONING;

  return(
    <div>
      <OLabel>Conversational Intelligence</OLabel>
      <h1 style={{fontSize:24,fontWeight:600,color:C.s950,marginBottom:6,fontFamily:F}}>Ask the AI</h1>
      <p style={{fontSize:14,color:C.s700,lineHeight:1.6,marginBottom:18,maxWidth:780,fontFamily:F}}>Beyond descriptive Q&amp;A: ask predictive and prescriptive questions and watch the Reasoning Engine plan, query the Forecast Service, call the Action Effect Estimator, and rank actions with confidence intervals. Every answer is traceable to its sources, its causal assumptions, and the Impact Ledger.</p>

      {stage===0&&(
        <div>
          <div style={{...GL.card,borderRadius:12,padding:"18px 20px",marginBottom:16}}>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}>
              <Sparkles size={16} style={{color:C.violet600}}/>
              <span style={{fontSize:13,fontWeight:500,color:C.s950,fontFamily:F}}>Try a sample question</span>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
              {SAMPLE_QUERIES.map((s,i)=>(
                <button key={i} onClick={i===0?runQuery:undefined}
                  style={{...GL.strong,borderRadius:10,padding:"14px 16px",cursor:i===0?"pointer":"not-allowed",textAlign:"left",border:i===0?"1px solid rgba("+RGB.violet+",0.3)":"1px solid rgba(255,255,255,0.7)",opacity:i===0?1:0.55,fontFamily:F,transition:"all 0.15s"}}
                  onMouseEnter={e=>{if(i===0){e.currentTarget.style.transform="translateY(-1px)";e.currentTarget.style.boxShadow="0 8px 24px rgba("+RGB.violet+",0.15)"}}}
                  onMouseLeave={e=>{if(i===0){e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow=""}}}>
                  <div style={{display:"flex",gap:10,alignItems:"flex-start"}}>
                    <span style={{fontSize:18}}>{s.icon}</span>
                    <div style={{flex:1}}>
                      <div style={{fontSize:13,color:C.s950,fontWeight:500,marginBottom:3,fontFamily:F}}>{s.q}</div>
                      <div style={{fontSize:11,color:i===0?C.violet600:C.s500,fontWeight:i===0?600:400,fontFamily:F}}>{i===0?"▶ Run this query":"Demo: showcase query above"}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
          <div style={{display:"flex",gap:12,...GL.card,borderRadius:10,padding:"12px 16px"}}>
            <input placeholder="Ask anything about the business…" disabled style={{flex:1,border:"none",outline:"none",background:"transparent",fontSize:14,color:C.s500,fontFamily:F}}/>
            <button disabled style={{padding:"6px 14px",borderRadius:6,border:"none",background:C.navy900,color:"#FFFFFF",fontSize:13,fontWeight:500,fontFamily:F,opacity:0.4,cursor:"not-allowed",display:"flex",alignItems:"center",gap:6}}><Send size={12}/>Send</button>
          </div>
        </div>
      )}

      {stage>=1&&(
        <div>
          {/* The user's query bubble */}
          <div style={{display:"flex",justifyContent:"flex-end",marginBottom:14}}>
            <div style={{...GL.strong,borderRadius:"12px 12px 4px 12px",padding:"10px 16px",maxWidth:"70%",background:"rgba("+RGB.navy+",0.85)"}}>
              <div style={{fontSize:13,color:"#FFFFFF",lineHeight:1.5,fontFamily:F}}>{Q.query}</div>
            </div>
          </div>

          {/* Reasoning trace panel */}
          <div style={{...GL.card,borderRadius:12,marginBottom:14,overflow:"hidden"}}>
            <div style={{padding:"12px 18px",borderBottom:"1px solid rgba(255,255,255,0.5)",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <Brain size={14} style={{color:C.violet600}}/>
                <span style={{fontSize:13,fontWeight:600,color:C.s950,fontFamily:F}}>Reasoning trace</span>
                {stage<4&&<Loader2 size={12} style={{color:C.violet600,animation:"spin 0.8s linear infinite"}}/>}
                {stage===4&&<CheckCircle2 size={12} style={{color:C.green600}}/>}
              </div>
              <button onClick={()=>setShowReasoning(!showReasoning)} style={{fontSize:12,color:C.violet600,background:"none",border:"none",cursor:"pointer",fontFamily:F}}>{showReasoning?"Collapse":"Expand"}</button>
            </div>
            {showReasoning&&(
              <div style={{padding:"14px 18px"}}>
                {/* 1. Classified intent */}
                <div style={{marginBottom:14,opacity:stage>=1?1:0.4,transition:"opacity 0.3s"}}>
                  <OLabel>1. Query classification</OLabel>
                  <div style={{...GL.strong,borderRadius:8,padding:"10px 14px"}}>
                    <div style={{display:"flex",gap:14,flexWrap:"wrap",fontSize:12,fontFamily:F}}>
                      <div><span style={{color:C.s500}}>Intent: </span><span style={{color:C.s950,fontWeight:600}}>{Q.classified.intent}</span></div>
                      <div><span style={{color:C.s500}}>Entities: </span><span style={{color:C.s950}}>{Q.classified.entities.join(" · ")}</span></div>
                      <div><span style={{color:C.s500}}>Confidence: </span><span style={{color:C.green600,fontWeight:600}}>{Q.classified.confidence}</span></div>
                    </div>
                  </div>
                </div>
                {/* 2. Plan */}
                <div style={{marginBottom:6,opacity:stage>=2?1:0.4,transition:"opacity 0.3s"}}>
                  <OLabel>2. Execution plan · 6 steps</OLabel>
                  <div style={{display:"flex",flexDirection:"column",gap:6}}>
                    {Q.plan.map((p,i)=>{
                      const done=i<activePlanStep,active=i===activePlanStep&&stage===3;
                      return(
                        <div key={i} style={{display:"flex",alignItems:"flex-start",gap:10,...GL.strong,borderRadius:8,padding:"10px 14px",border:active?"1px solid rgba("+RGB.violet+",0.3)":"1px solid rgba(255,255,255,0.6)",opacity:i>activePlanStep&&stage===3?0.4:1,transition:"all 0.3s"}}>
                          <div style={{flexShrink:0,width:22,height:22,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",background:done?"rgba("+RGB.green+",0.15)":active?"rgba("+RGB.violet+",0.15)":"rgba("+RGB.navy+",0.05)"}}>
                            {done?<CheckCircle2 size={12} style={{color:C.green600}}/>:active?<Loader2 size={12} style={{color:C.violet600,animation:"spin 0.8s linear infinite"}}/>:<span style={{fontSize:10,fontWeight:600,color:C.s500}}>{i+1}</span>}
                          </div>
                          <div style={{flex:1}}>
                            <div style={{fontSize:13,fontWeight:500,color:C.s950,fontFamily:F,marginBottom:2}}>{p.step}</div>
                            <div style={{fontSize:11,color:C.s500,fontFamily:F,lineHeight:1.5}}>{p.detail}</div>
                          </div>
                          <span style={{...gBadge("teal"),fontSize:9,fontWeight:600,color:C.teal600,fontFamily:F,whiteSpace:"nowrap",flexShrink:0}}>{p.tool}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Final answer panel */}
          {stage===4&&(
            <div style={{animation:"fadeUp 0.4s ease both"}}>
              <div style={{...gAlert("violet",C.violet600),padding:"22px 24px",marginBottom:16}}>
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14,flexWrap:"wrap",gap:10}}>
                  <div style={{display:"flex",alignItems:"center",gap:8}}>
                    <span style={{...gBadge("violet"),fontSize:10,fontWeight:600,color:C.violet600,fontFamily:F}}>AI Answer · 5 ranked actions</span>
                    <span style={{fontSize:11,color:C.s500,fontFamily:F}}>Generated in 4.2s · sources cited inline</span>
                  </div>
                  <button onClick={reset} style={{...GL.card,padding:"6px 12px",borderRadius:6,border:"none",cursor:"pointer",fontSize:12,color:C.s700,fontFamily:F,display:"flex",alignItems:"center",gap:5}}><RefreshCw size={11}/>Reset</button>
                </div>
                <h3 style={{fontSize:16,fontWeight:600,color:C.s950,marginBottom:14,fontFamily:F}}>Top 5 actions to lift cash flow over the next 3 months</h3>
                <p style={{fontSize:13,color:C.s700,lineHeight:1.6,marginBottom:14,fontFamily:F}}>Ranked by composite score (impact × confidence ÷ effort, with KPI conflict penalty applied). Combined band-mid impact: <span style={{fontWeight:600,color:C.green600}}>+£2.6 to £3.4m incremental cash</span> over 90 days, on top of baseline £1.2m. Interest cover lifts from 0.55x to <span style={{fontWeight:600,color:C.green600}}>0.78x</span>.</p>

                <div style={{display:"flex",flexDirection:"column",gap:10}}>
                  {Q.actions.map(a=>(
                    <div key={a.rank} style={{...GL.card,borderRadius:10,padding:"14px 16px",borderLeft:"3px solid "+(a.rank===1?C.green600:a.rank<=3?C.teal600:a.rank===4?C.amber500:C.red600)}}>
                      <div style={{display:"flex",alignItems:"flex-start",gap:14}}>
                        <div style={{flexShrink:0,width:28,height:28,borderRadius:"50%",background:a.rank===1?"rgba("+RGB.green+",0.15)":"rgba("+RGB.teal+",0.10)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:700,color:a.rank===1?C.green600:C.teal600,fontFamily:F}}>{a.rank}</div>
                        <div style={{flex:1}}>
                          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:10,marginBottom:6,flexWrap:"wrap"}}>
                            <div style={{fontSize:14,fontWeight:600,color:C.s950,fontFamily:F,flex:1}}>{a.name}</div>
                            <span style={{fontSize:13,fontWeight:700,color:C.green600,fontFamily:F,fontVariantNumeric:"tabular-nums",whiteSpace:"nowrap"}}>{a.impact}</span>
                          </div>
                          <div style={{fontSize:12,color:C.s700,lineHeight:1.5,marginBottom:8,fontFamily:F}}>{a.detail}</div>
                          <div style={{display:"flex",gap:14,flexWrap:"wrap",fontSize:11,fontFamily:F}}>
                            <span><span style={{color:C.s500}}>Confidence: </span><span style={{color:C.s950,fontWeight:500}}>{a.confidence}</span></span>
                            <span><span style={{color:C.s500}}>Effort: </span><span style={{color:C.s950,fontWeight:500}}>{a.effort}</span></span>
                            <span><span style={{color:C.s500}}>Risk: </span><span style={{color:a.risk==="Low"?C.green600:C.amber500,fontWeight:500}}>{a.risk}</span></span>
                            <span><span style={{color:C.s500}}>Owner: </span><span style={{color:C.s950,fontWeight:500}}>{a.owner}</span></span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Outcome simulator */}
              <div style={{...GL.card,borderRadius:12,padding:"18px 22px",marginBottom:16}}>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:14}}>
                  <Activity size={14} style={{color:C.teal600}}/>
                  <span style={{fontSize:14,fontWeight:600,color:C.s950,fontFamily:F}}>Outcome Simulation · 3-month forward</span>
                  <span style={{...gBadge("teal"),fontSize:9,fontWeight:600,color:C.teal600,fontFamily:F}}>Counterfactual</span>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:10}}>
                  <div style={{...GL.strong,borderRadius:10,padding:"14px 16px",borderLeft:"3px solid "+C.s500}}>
                    <OLabel>Baseline (do-nothing)</OLabel>
                    {Object.entries(Q.simulation.baseline).map(([k,v])=>(
                      <div key={k} style={{display:"flex",justifyContent:"space-between",fontSize:12,padding:"4px 0",fontFamily:F}}>
                        <span style={{color:C.s500,textTransform:"capitalize"}}>{k.replace(/([A-Z])/g," $1").toLowerCase()}</span>
                        <span style={{color:C.s950,fontWeight:500,fontVariantNumeric:"tabular-nums"}}>{v}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{...GL.strong,borderRadius:10,padding:"14px 16px",borderLeft:"3px solid "+C.green600,boxShadow:"0 0 8px rgba("+RGB.green+",0.12)"}}>
                    <OLabel>With ranked actions applied</OLabel>
                    {Object.entries(Q.simulation.withActions).map(([k,v])=>(
                      <div key={k} style={{display:"flex",justifyContent:"space-between",fontSize:12,padding:"4px 0",fontFamily:F}}>
                        <span style={{color:C.s500,textTransform:"capitalize"}}>{k.replace(/([A-Z])/g," $1").toLowerCase()}</span>
                        <span style={{color:C.green600,fontWeight:600,fontVariantNumeric:"tabular-nums"}}>{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{...gAlert("green",C.green600),padding:"10px 14px",fontSize:12,color:C.s700,fontFamily:F,lineHeight:1.5}}>
                  <strong style={{color:C.s950}}>Net delta: </strong>{Q.simulation.delta}
                </div>
              </div>

              {/* Citations + actions */}
              <div style={{...GL.card,borderRadius:12,padding:"14px 18px"}}>
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:12}}>
                  <div>
                    <OLabel>Sources cited in this answer</OLabel>
                    <div style={{display:"flex",gap:6,flexWrap:"wrap",marginTop:4}}>
                      {Q.citations.map((c,i)=>(<span key={i} style={{...gBadge("teal"),fontSize:10,color:C.teal600,fontWeight:500,fontFamily:F}}>{c}</span>))}
                    </div>
                  </div>
                  <div style={{display:"flex",gap:8}}>
                    <button style={{padding:"8px 16px",borderRadius:6,border:"none",cursor:"pointer",background:C.navy900,color:"#FFFFFF",fontSize:12,fontWeight:500,fontFamily:F,display:"flex",alignItems:"center",gap:6}}><CheckCircle2 size={12}/>Approve all 5</button>
                    <button style={{padding:"8px 16px",borderRadius:6,cursor:"pointer",...GL.strong,color:C.s700,fontSize:12,fontFamily:F}}>Modify selection</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {stage<4&&(
            <div style={{...GL.card,borderRadius:10,padding:"14px 18px",marginTop:14,display:"flex",alignItems:"center",gap:10}}>
              <Loader2 size={14} style={{color:C.violet600,animation:"spin 0.8s linear infinite"}}/>
              <span style={{fontSize:13,color:C.s700,fontFamily:F}}>{stage===1?"Classifying intent and entities…":stage===2?"Building execution plan…":"Calling Forecast Service, Action Effect Estimator, Counterfactual Simulator…"}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// PREDICTIVE ENGINE — two distinct questions, honest causal estimation
// Forecast (do-nothing) · Causal Impact (with action) · Calibration & Models
// ════════════════════════════════════════════════════════════════════════════
function Forecast(){
  const P=PREDICTIVE;
  const [tab,setTab]=useState("forecast"); // "forecast" | "causal" | "calibration"
  const [actId,setActId]=useState(P.actions[0].id);
  const A=P.actions.find(a=>a.id===actId)||P.actions[0];

  // ── Fan chart geometry ─────────────────────────────────────────────────
  const W=720,H=240,padL=48,padR=22,padT=18,padB=34;
  const pts=P.forecast.series;
  const yMin=4.1,yMax=5.7;
  const xS=i=>padL+(i/(pts.length-1))*(W-padL-padR);
  const yS=v=>padT+(1-(v-yMin)/(yMax-yMin))*(H-padT-padB);
  const histPts=pts.filter(p=>p.hist);
  const fcPts=pts.filter(p=>!p.hist);
  const histLine=histPts.map((p,i)=>xS(i)+","+yS(p.actual)).join(" ");
  const fcStartIdx=histPts.length-1;
  const fcLine=[xS(fcStartIdx)+","+yS(histPts[histPts.length-1].actual)].concat(fcPts.map((p,i)=>xS(fcStartIdx+1+i)+","+yS(p.forecast))).join(" ");
  // p90 top edge then p10 bottom edge reversed → polygon
  const fanTop=fcPts.map((p,i)=>xS(fcStartIdx+1+i)+","+yS(p.p90)).join(" ");
  const fanBot=fcPts.slice().reverse().map((p,i)=>xS(pts.length-1-i)+","+yS(p.p10)).join(" ");
  const fanPoly=xS(fcStartIdx)+","+yS(histPts[histPts.length-1].actual)+" "+fanTop+" "+fanBot+" "+xS(fcStartIdx)+","+yS(histPts[histPts.length-1].actual);

  // ── Calibration MAPE sparkline geometry ────────────────────────────────
  const cW=520,cH=110,cPadL=36,cPadR=16,cPadT=12,cPadB=24;
  const mh=P.calibration.mapeHistory;
  const mYmin=3.5,mYmax=6.5;
  const mxS=i=>cPadL+(i/(mh.length-1))*(cW-cPadL-cPadR);
  const myS=v=>cPadT+(1-(v-mYmin)/(mYmax-mYmin))*(cH-cPadT-cPadB);
  const mLine=mh.map((p,i)=>mxS(i)+","+myS(p.mape)).join(" ");

  // ── Driver waterfall geometry ──────────────────────────────────────────
  const drv=P.forecast.drivers;
  // running total for waterfall positioning
  let run=0; const wf=drv.map((d,i)=>{
    if(d.kind==="base"){run=d.value; return {...d,start:0,end:d.value,bar:d.value}}
    if(d.kind==="final") return {...d,start:0,end:d.value,bar:d.value}
    const start=run; run+=d.value; return {...d,start,end:run,bar:d.value};
  });
  const wfMin=4.3,wfMax=5.0;
  const wfBarH=22;

  return(
    <div>
      <OLabel>Predictive Engine</OLabel>
      <h1 style={{fontSize:24,fontWeight:600,color:C.s950,marginBottom:6,fontFamily:F}}>Predictive intelligence</h1>
      <p style={{fontSize:14,color:C.s700,lineHeight:1.6,marginBottom:14,maxWidth:820,fontFamily:F}}>The Predictive Engine answers two distinct questions that most products conflate. <strong style={{color:C.s950}}>Forecasting</strong> projects where a KPI is heading if nothing changes. <strong style={{color:C.s950}}>Causal impact estimation</strong> predicts how a specific action will move the KPI. Both require probability distributions, driver decomposition, sensitivity analysis, and continuous calibration against the Impact Ledger.</p>

      {/* ── Tabs ─────────────────────────────────────────────────────── */}
      <div style={{display:"flex",gap:6,marginBottom:18,borderBottom:"1px solid "+C.s200,paddingBottom:0}}>
        {[
          {k:"forecast",l:"Baseline forecast",sub:"if we do nothing",ic:<TrendingUp size={13}/>},
          {k:"causal",l:"Causal impact",sub:"if we take action X",ic:<Zap size={13}/>},
          {k:"calibration",l:"Calibration & models",sub:"how accurate is the engine?",ic:<Activity size={13}/>},
        ].map(t=>(
          <button key={t.k} onClick={()=>setTab(t.k)} style={{padding:"10px 16px",border:"none",cursor:"pointer",background:tab===t.k?"rgba("+RGB.violet+",0.08)":"transparent",borderBottom:tab===t.k?"2px solid "+C.violet600:"2px solid transparent",borderRadius:"8px 8px 0 0",fontFamily:F,display:"flex",alignItems:"center",gap:8,marginBottom:-1,transition:"all 0.15s"}}>
            <span style={{color:tab===t.k?C.violet600:C.s500}}>{t.ic}</span>
            <span>
              <div style={{fontSize:13,fontWeight:600,color:tab===t.k?C.s950:C.s700,fontFamily:F,textAlign:"left"}}>{t.l}</div>
              <div style={{fontSize:10,color:C.s500,fontFamily:F,textAlign:"left",marginTop:1}}>{t.sub}</div>
            </span>
          </button>
        ))}
      </div>

      {/* ═════════ TAB 1 · BASELINE FORECAST ═════════════════════════════ */}
      {tab==="forecast"&&(
        <div style={{animation:"fadeUp 0.3s ease both"}}>
          {/* Headline */}
          <div style={{...GL.strong,borderRadius:12,padding:"22px 24px",marginBottom:16,position:"relative",overflow:"hidden"}}>
            <div style={{position:"absolute",top:-30,right:-30,width:140,height:140,borderRadius:"50%",background:"radial-gradient(circle,rgba("+RGB.violet+",0.10) 0%,transparent 70%)",pointerEvents:"none"}}/>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
              <span style={{...gBadge("violet"),fontSize:10,fontWeight:600,color:C.violet600,fontFamily:F}}>Forecast Service</span>
              <span style={{fontSize:11,color:C.s500,fontFamily:F}}>{P.forecast.metric} · probability distribution · {P.forecast.horizonLabel}</span>
            </div>
            <div style={{display:"flex",alignItems:"baseline",gap:18,flexWrap:"wrap",marginBottom:10}}>
              <div>
                <div style={{fontSize:11,color:C.s500,fontFamily:F,marginBottom:2,textTransform:"uppercase",letterSpacing:"0.05em"}}>p50 · {P.forecast.headline.horizon}</div>
                <div style={{fontSize:42,fontWeight:600,color:C.s950,fontFamily:F,fontVariantNumeric:"tabular-nums",lineHeight:1}}>{P.forecast.headline.p50}</div>
              </div>
              <div style={{...GL.card,borderRadius:8,padding:"10px 16px",display:"flex",gap:18}}>
                <div style={{textAlign:"center"}}>
                  <div style={{fontSize:9,color:C.s500,textTransform:"uppercase",letterSpacing:"0.05em",fontWeight:500,fontFamily:F}}>p10 · downside</div>
                  <div style={{fontSize:16,fontWeight:600,color:C.amber500,fontVariantNumeric:"tabular-nums",fontFamily:F}}>{P.forecast.headline.p10}</div>
                </div>
                <div style={{width:1,background:C.s200}}/>
                <div style={{textAlign:"center"}}>
                  <div style={{fontSize:9,color:C.s500,textTransform:"uppercase",letterSpacing:"0.05em",fontWeight:500,fontFamily:F}}>p90 · upside</div>
                  <div style={{fontSize:16,fontWeight:600,color:C.green600,fontVariantNumeric:"tabular-nums",fontFamily:F}}>{P.forecast.headline.p90}</div>
                </div>
              </div>
              <div style={{fontSize:11,color:C.s500,fontFamily:F,maxWidth:240,lineHeight:1.5}}><strong style={{color:C.s700}}>Output is a distribution, not a number.</strong> All downstream reasoning consumes the full p10–p90 band.</div>
            </div>
          </div>

          {/* Fan chart */}
          <div style={{...GL.card,borderRadius:12,padding:"18px 20px",marginBottom:16}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10,flexWrap:"wrap",gap:10}}>
              <div>
                <span style={{fontSize:13,fontWeight:600,color:C.s950,fontFamily:F}}>KPI trajectory · 6 months trailing + 6 months forward</span>
                <div style={{fontSize:11,color:C.s500,fontFamily:F,marginTop:2}}>Fan widens with horizon — uncertainty grows the further out we project</div>
              </div>
              <div style={{display:"flex",gap:14,fontSize:11,color:C.s500,fontFamily:F,alignItems:"center"}}>
                <span style={{display:"flex",alignItems:"center",gap:5}}><span style={{display:"inline-block",width:14,height:2,background:C.navy900}}/>Actual</span>
                <span style={{display:"flex",alignItems:"center",gap:5}}><span style={{display:"inline-block",width:14,height:2,borderTop:"2px dashed "+C.violet600}}/>Forecast (p50)</span>
                <span style={{display:"flex",alignItems:"center",gap:5}}><span style={{display:"inline-block",width:14,height:8,background:"rgba("+RGB.violet+",0.18)"}}/>p10–p90 fan</span>
              </div>
            </div>
            <svg viewBox={"0 0 "+W+" "+H} style={{width:"100%",height:"auto",display:"block"}}>
              {/* y-axis grid + labels */}
              {[4.3,4.6,4.9,5.2,5.5].map(v=>(
                <g key={v}>
                  <line x1={padL} y1={yS(v)} x2={W-padR} y2={yS(v)} stroke={C.s200} strokeWidth="1" strokeDasharray="2 3"/>
                  <text x={padL-8} y={yS(v)+3} fontSize="10" fill={C.s500} textAnchor="end" fontFamily={F}>£{v.toFixed(1)}m</text>
                </g>
              ))}
              {/* x-axis labels */}
              {pts.map((p,i)=>(<text key={i} x={xS(i)} y={H-12} fontSize="10" fill={p.hist?C.s500:C.violet600} fontWeight={p.hist?400:500} textAnchor="middle" fontFamily={F}>{p.month}</text>))}
              {/* Vertical separator at "now" */}
              <line x1={xS(fcStartIdx)} y1={padT} x2={xS(fcStartIdx)} y2={H-padB} stroke={C.violet600} strokeWidth="1" strokeDasharray="3 3" opacity="0.6"/>
              <text x={xS(fcStartIdx)} y={padT-4} fontSize="9" fill={C.violet600} textAnchor="middle" fontFamily={F} fontWeight="600">NOW</text>
              {/* Fan band */}
              <polygon points={fanPoly} fill={"rgba("+RGB.violet+",0.18)"} stroke={"rgba("+RGB.violet+",0.35)"} strokeWidth="1"/>
              {/* Historical actuals line */}
              <polyline points={histLine} fill="none" stroke={C.navy900} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              {/* Forecast median line */}
              <polyline points={fcLine} fill="none" stroke={C.violet600} strokeWidth="2.5" strokeDasharray="6 4" strokeLinecap="round" strokeLinejoin="round"/>
              {/* Historical points */}
              {histPts.map((p,i)=>(<circle key={i} cx={xS(i)} cy={yS(p.actual)} r="3.5" fill={C.navy900}/>))}
              {/* Forecast points */}
              {fcPts.map((p,i)=>(<circle key={i} cx={xS(fcStartIdx+1+i)} cy={yS(p.forecast)} r="3.5" fill={C.violet600} stroke="#FFFFFF" strokeWidth="1.5"/>))}
            </svg>
          </div>

          {/* Driver decomposition (waterfall) */}
          <div style={{...GL.card,borderRadius:12,padding:"18px 20px",marginBottom:16}}>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
              <Layers size={14} style={{color:C.teal600}}/>
              <span style={{fontSize:13,fontWeight:600,color:C.s950,fontFamily:F}}>Driver decomposition · why is the forecast £4.85m?</span>
            </div>
            <p style={{fontSize:11,color:C.s500,fontFamily:F,marginBottom:14,lineHeight:1.5,maxWidth:680}}>The forecast is interpretable: the user can argue with each component rather than the bottom line. This is what most forecasting systems lack — they produce a number without explaining it.</p>
            <div style={{display:"flex",flexDirection:"column",gap:6}}>
              {wf.map((d,i)=>{
                const isBase=d.kind==="base",isFinal=d.kind==="final",isPos=d.kind==="add",isNeg=d.kind==="sub";
                const barColor=isBase?C.s500:isFinal?C.violet600:isPos?C.green600:C.red600;
                const barLeft=isBase||isFinal?0:((Math.min(d.start,d.end)-wfMin)/(wfMax-wfMin))*100;
                const barWidth=isBase||isFinal?((d.end-wfMin)/(wfMax-wfMin))*100:(Math.abs(d.bar)/(wfMax-wfMin))*100;
                return(
                  <div key={i} style={{display:"flex",alignItems:"center",gap:12}}>
                    <div style={{width:240,fontSize:12,color:C.s950,fontWeight:isBase||isFinal?600:500,fontFamily:F,flexShrink:0}}>
                      {d.label}
                      {d.note&&<div style={{fontSize:10,color:C.s500,fontWeight:400,marginTop:1}}>{d.note}</div>}
                    </div>
                    <div style={{flex:1,height:wfBarH,background:C.s200,borderRadius:4,position:"relative",overflow:"hidden"}}>
                      <div style={{position:"absolute",left:barLeft+"%",top:0,height:"100%",width:barWidth+"%",background:barColor,borderRadius:3,transition:"width 0.6s ease",opacity:isBase||isFinal?0.85:0.92}}/>
                    </div>
                    <div style={{width:80,textAlign:"right",fontSize:13,fontWeight:600,color:isBase?C.s700:isFinal?C.violet600:isPos?C.green600:C.red600,fontFamily:F,fontVariantNumeric:"tabular-nums",flexShrink:0}}>
                      {isBase||isFinal?"£"+d.value.toFixed(2)+"m":(isPos?"+":"")+"£"+d.bar.toFixed(2)+"m"}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* External factors */}
          <div style={{...GL.card,borderRadius:12,padding:"18px 20px",marginBottom:16}}>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
              <Database size={14} style={{color:C.teal600}}/>
              <span style={{fontSize:13,fontWeight:600,color:C.s950,fontFamily:F}}>External factors · leading indicators with regime detection</span>
            </div>
            <p style={{fontSize:11,color:C.s500,fontFamily:F,marginBottom:14,lineHeight:1.5,maxWidth:680}}>Internal data alone is insufficient. The engine integrates external feeds and detects when an external factor's relationship with a KPI has shifted (regime change), rather than mechanically applying old correlations.</p>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(230px,1fr))",gap:10}}>
              {P.forecast.externals.map((e,i)=>{
                const wcol=e.weight==="high"?C.red600:e.weight==="medium"?C.amber500:C.s500;
                const scol=e.status==="watch"?C.amber500:C.green600;
                return(
                  <div key={i} style={{...GL.strong,borderRadius:8,padding:"12px 14px",borderLeft:"3px solid "+scol}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6,gap:8}}>
                      <span style={{fontSize:12,color:C.s950,fontWeight:600,fontFamily:F,lineHeight:1.3}}>{e.name}</span>
                      <span style={{fontSize:9,fontWeight:600,color:wcol,fontFamily:F,textTransform:"uppercase",letterSpacing:"0.05em",whiteSpace:"nowrap"}}>{e.weight}</span>
                    </div>
                    <div style={{display:"flex",alignItems:"baseline",gap:8,marginBottom:6}}>
                      <span style={{fontSize:18,fontWeight:600,color:C.s950,fontFamily:F,fontVariantNumeric:"tabular-nums"}}>{e.current}</span>
                      <span style={{fontSize:10,color:C.s500,fontFamily:F}}>{e.delta}</span>
                    </div>
                    <div style={{fontSize:10,color:C.s700,fontFamily:F,marginBottom:5,lineHeight:1.4}}><strong>Impact: </strong>{e.impact}</div>
                    {e.regime!=="normal"&&e.regime!=="stable since Nov 2025"?(
                      <div style={{...gBadge("amber"),fontSize:9,fontWeight:600,color:C.amber500,fontFamily:F,marginTop:4}}>⚠ {e.regime}</div>
                    ):(
                      <div style={{fontSize:10,color:C.s500,fontFamily:F,fontStyle:"italic"}}>{e.regime}</div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Scenarios + Sensitivity */}
          <div style={{display:"grid",gridTemplateColumns:"1fr 1.1fr",gap:14,marginBottom:16}}>
            <div style={{...GL.card,borderRadius:12,padding:"18px 20px"}}>
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
                <GitBranch size={14} style={{color:C.violet600}}/>
                <span style={{fontSize:13,fontWeight:600,color:C.s950,fontFamily:F}}>Scenario forecasting</span>
              </div>
              <p style={{fontSize:11,color:C.s500,fontFamily:F,marginBottom:12,lineHeight:1.5}}>Scenarios make the uncertainty tangible and surface which assumptions matter most.</p>
              <div style={{display:"flex",flexDirection:"column",gap:8}}>
                {P.forecast.scenarios.map((s,i)=>{
                  const col=s.color==="green"?C.green600:s.color==="amber"?C.amber500:C.violet600;
                  return(
                    <div key={i} style={{...GL.strong,borderRadius:8,padding:"12px 14px",borderLeft:"3px solid "+col}}>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:4}}>
                        <span style={{fontSize:12,color:C.s950,fontWeight:600,fontFamily:F}}>{s.name}</span>
                        <div style={{display:"flex",alignItems:"baseline",gap:8}}>
                          <span style={{fontSize:14,color:C.s950,fontWeight:600,fontFamily:F,fontVariantNumeric:"tabular-nums"}}>{s.rev}</span>
                          <span style={{fontSize:11,color:col,fontWeight:600,fontFamily:F}}>{s.prob}%</span>
                        </div>
                      </div>
                      <div style={{height:3,background:C.s200,borderRadius:2,marginBottom:6,overflow:"hidden"}}>
                        <div style={{width:s.prob+"%",height:"100%",background:col,borderRadius:2,transition:"width 0.8s ease"}}/>
                      </div>
                      <div style={{fontSize:10,color:C.s500,fontFamily:F,lineHeight:1.4}}><strong style={{color:C.s700}}>Driving assumption: </strong>{s.driver}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div style={{...GL.card,borderRadius:12,padding:"18px 20px"}}>
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
                <Target size={14} style={{color:C.teal600}}/>
                <span style={{fontSize:13,fontWeight:600,color:C.s950,fontFamily:F}}>Sensitivity analysis · which variables move the forecast?</span>
              </div>
              <p style={{fontSize:11,color:C.s500,fontFamily:F,marginBottom:12,lineHeight:1.5}}>Predictions without sensitivity analysis are confident-sounding guesses. This is what makes the engine honest.</p>
              <div style={{display:"flex",flexDirection:"column",gap:6}}>
                {P.forecast.sensitivity.map((s,i)=>{
                  const isPos=s.impact>0;
                  const mag=Math.abs(s.impact);
                  const maxMag=0.20;
                  const w=(mag/maxMag)*42;
                  return(
                    <div key={i} style={{display:"flex",alignItems:"center",gap:8,padding:"6px 0",borderBottom:i<P.forecast.sensitivity.length-1?"1px solid "+C.s200:"none"}}>
                      <div style={{width:140,flexShrink:0}}>
                        <div style={{fontSize:11,color:C.s950,fontWeight:500,fontFamily:F,lineHeight:1.3}}>{s.driver}</div>
                        <div style={{fontSize:9,color:C.s500,fontFamily:F,marginTop:1}}>per {s.unit}</div>
                      </div>
                      {/* Tornado bar */}
                      <div style={{flex:1,position:"relative",height:14,display:"flex"}}>
                        <div style={{flex:1,position:"relative",borderRight:"1px solid "+C.s300}}>
                          {!isPos&&<div style={{position:"absolute",right:0,top:0,height:"100%",width:w+"%",background:C.red600,borderRadius:"3px 0 0 3px",opacity:0.85}}/>}
                        </div>
                        <div style={{flex:1,position:"relative"}}>
                          {isPos&&<div style={{position:"absolute",left:0,top:0,height:"100%",width:w+"%",background:C.green600,borderRadius:"0 3px 3px 0",opacity:0.85}}/>}
                        </div>
                      </div>
                      <div style={{width:74,textAlign:"right",fontSize:11,fontWeight:600,color:isPos?C.green600:C.red600,fontFamily:F,fontVariantNumeric:"tabular-nums",flexShrink:0}}>{(isPos?"+":"")+"£"+s.impact.toFixed(2)+"m"}</div>
                      {s.isLever&&<span style={{...gBadge("teal"),fontSize:8,fontWeight:600,color:C.teal600,fontFamily:F,padding:"2px 5px"}}>LEVER</span>}
                    </div>
                  );
                })}
              </div>
              <div style={{...gAlert("teal",C.teal600),padding:"10px 12px",fontSize:11,color:C.s700,fontFamily:F,lineHeight:1.5,marginTop:12}}>
                <strong style={{color:C.s950}}>Watch first: </strong>UK Construction PMI is the highest-elasticity external driver. The base→bull case spread is dominated by PMI trajectory.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ═════════ TAB 2 · CAUSAL IMPACT ════════════════════════════════ */}
      {tab==="causal"&&(
        <div style={{animation:"fadeUp 0.3s ease both"}}>
          {/* Action picker */}
          <div style={{...GL.card,borderRadius:12,padding:"16px 18px",marginBottom:14}}>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
              <Sparkles size={14} style={{color:C.violet600}}/>
              <span style={{fontSize:13,fontWeight:600,color:C.s950,fontFamily:F}}>Action Effect Estimator · select an action to estimate impact</span>
            </div>
            <p style={{fontSize:11,color:C.s500,fontFamily:F,marginBottom:12,lineHeight:1.5,maxWidth:680}}>For each action, the engine produces a probability distribution over the action's effect on each affected KPI — using the most rigorous approach the data supports, with explicit assumptions and similar past cases from the Ledger.</p>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
              {P.actions.map(a=>(
                <button key={a.id} onClick={()=>setActId(a.id)} style={{...(actId===a.id?GL.strong:GL.card),borderRadius:8,padding:"12px 14px",cursor:"pointer",textAlign:"left",border:actId===a.id?"1px solid rgba("+RGB.violet+",0.4)":"1px solid rgba(255,255,255,0.6)",fontFamily:F,transition:"all 0.15s",boxShadow:actId===a.id?"0 4px 14px rgba("+RGB.violet+",0.15)":""}}>
                  <div style={{fontSize:12,fontWeight:600,color:C.s950,fontFamily:F,marginBottom:4,lineHeight:1.4}}>{a.name}</div>
                  <div style={{fontSize:10,color:C.s500,fontFamily:F}}>Predicts effect on <strong>{a.effect.kpi}</strong></div>
                </button>
              ))}
            </div>
          </div>

          {/* Headline distribution */}
          <div style={{...GL.strong,borderRadius:12,padding:"22px 24px",marginBottom:14,position:"relative",overflow:"hidden"}}>
            <div style={{position:"absolute",top:-30,right:-30,width:140,height:140,borderRadius:"50%",background:"radial-gradient(circle,rgba("+RGB.green+",0.10) 0%,transparent 70%)",pointerEvents:"none"}}/>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
              <span style={{...gBadge("green"),fontSize:10,fontWeight:600,color:C.green600,fontFamily:F}}>Predicted effect distribution</span>
              <span style={{fontSize:11,color:C.s500,fontFamily:F}}>Effect on <strong style={{color:C.s700}}>{A.effect.kpi}</strong> · over 90 days</span>
            </div>
            <div style={{fontSize:14,color:C.s950,fontWeight:500,fontFamily:F,marginBottom:14,lineHeight:1.5}}>{A.summary}</div>
            <div style={{display:"flex",alignItems:"baseline",gap:14,flexWrap:"wrap",marginBottom:6}}>
              <div>
                <div style={{fontSize:9,color:C.s500,textTransform:"uppercase",letterSpacing:"0.05em",fontWeight:500,fontFamily:F,marginBottom:2}}>p10 · pessimistic</div>
                <div style={{fontSize:22,fontWeight:600,color:C.amber500,fontVariantNumeric:"tabular-nums",fontFamily:F}}>{A.effect.p10>0?"+":""}{A.effect.p10}{A.effect.unit}</div>
              </div>
              <span style={{fontSize:18,color:C.s300,fontFamily:F}}>→</span>
              <div>
                <div style={{fontSize:9,color:C.green600,textTransform:"uppercase",letterSpacing:"0.05em",fontWeight:600,fontFamily:F,marginBottom:2}}>p50 · median</div>
                <div style={{fontSize:36,fontWeight:600,color:C.s950,fontVariantNumeric:"tabular-nums",fontFamily:F,lineHeight:1}}>{A.effect.p50>0?"+":""}{A.effect.p50}{A.effect.unit}</div>
              </div>
              <span style={{fontSize:18,color:C.s300,fontFamily:F}}>→</span>
              <div>
                <div style={{fontSize:9,color:C.s500,textTransform:"uppercase",letterSpacing:"0.05em",fontWeight:500,fontFamily:F,marginBottom:2}}>p90 · optimistic</div>
                <div style={{fontSize:22,fontWeight:600,color:C.green600,fontVariantNumeric:"tabular-nums",fontFamily:F}}>{A.effect.p90>0?"+":""}{A.effect.p90}{A.effect.unit}</div>
              </div>
            </div>
            <div style={{...gAlert("green",C.green600),padding:"10px 14px",fontSize:12,color:C.s700,fontFamily:F,lineHeight:1.5,marginTop:10}}>
              <strong style={{color:C.s950}}>Cash equivalent: </strong>{A.effect.cashEquiv}
            </div>
          </div>

          {/* Approach used + confidence */}
          <div style={{...GL.card,borderRadius:12,padding:"16px 18px",marginBottom:14,borderLeft:"3px solid "+(A.approach.level>=3?C.green600:A.approach.level===2?C.amber500:C.red600)}}>
            <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:14,flexWrap:"wrap",marginBottom:8}}>
              <div style={{flex:1,minWidth:280}}>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:4}}>
                  <Brain size={14} style={{color:C.violet600}}/>
                  <span style={{fontSize:13,fontWeight:600,color:C.s950,fontFamily:F}}>Approach used · honest causal estimation</span>
                </div>
                <p style={{fontSize:11,color:C.s500,fontFamily:F,marginBottom:0,lineHeight:1.5}}>The engine declares which approach in the rigour hierarchy it is using — the same number means very different things across approaches.</p>
              </div>
              <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                {[1,2,3,4,5].map(lv=>(
                  <div key={lv} style={{width:32,height:24,borderRadius:5,display:"flex",alignItems:"center",justifyContent:"center",background:lv<=A.approach.level?(A.approach.level>=3?"rgba("+RGB.green+",0.18)":A.approach.level===2?"rgba("+RGB.amber+",0.18)":"rgba("+RGB.red+",0.18)"):C.s200,border:"1px solid "+(lv<=A.approach.level?"transparent":C.s200),fontSize:11,fontWeight:600,color:lv<=A.approach.level?(A.approach.level>=3?C.green600:A.approach.level===2?C.amber500:C.red600):C.s300,fontFamily:F}}>{lv}</div>
                ))}
              </div>
            </div>
            <div style={{...GL.strong,borderRadius:8,padding:"12px 14px",marginTop:10}}>
              <div style={{display:"flex",alignItems:"baseline",gap:10,flexWrap:"wrap",marginBottom:6}}>
                <span style={{fontSize:9,color:C.s500,textTransform:"uppercase",letterSpacing:"0.05em",fontWeight:500,fontFamily:F}}>Approach {A.approach.level} of 5</span>
                <span style={{fontSize:14,fontWeight:600,color:C.s950,fontFamily:F}}>{A.approach.name}</span>
                <span style={{...gBadge(A.approach.confidence.startsWith("High")?"green":A.approach.confidence==="Moderate-High"?"green":A.approach.confidence==="Moderate"?"amber":"red"),fontSize:9,fontWeight:600,color:A.approach.confidence.startsWith("High")?C.green600:A.approach.confidence==="Moderate-High"?C.green600:A.approach.confidence==="Moderate"?C.amber500:C.red600,fontFamily:F}}>Confidence: {A.approach.confidence}</span>
              </div>
              <div style={{fontSize:12,color:C.s700,lineHeight:1.5,fontFamily:F}}>{A.approach.detail}</div>
            </div>
            <div style={{display:"flex",gap:6,marginTop:10,fontSize:10,color:C.s500,fontFamily:F,flexWrap:"wrap"}}>
              <span style={{...gBadge("violet"),fontSize:9,color:C.violet600,fontWeight:500}}>1 · Naive correlation</span>
              <span style={{...gBadge("violet"),fontSize:9,color:C.violet600,fontWeight:500}}>2 · Matched comparisons</span>
              <span style={{...gBadge("violet"),fontSize:9,color:C.violet600,fontWeight:500}}>3 · Structural model / IV</span>
              <span style={{...gBadge("violet"),fontSize:9,color:C.violet600,fontWeight:500}}>4 · Quasi-experiment</span>
              <span style={{...gBadge("violet"),fontSize:9,color:C.violet600,fontWeight:500}}>5 · RCT (gold standard)</span>
            </div>
          </div>

          {/* Heterogeneity + Assumptions */}
          <div style={{display:"grid",gridTemplateColumns:"1.2fr 1fr",gap:14,marginBottom:14}}>
            <div style={{...GL.card,borderRadius:12,padding:"16px 18px"}}>
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
                <Layers size={14} style={{color:C.teal600}}/>
                <span style={{fontSize:13,fontWeight:600,color:C.s950,fontFamily:F}}>Heterogeneous treatment effects · context-conditional</span>
              </div>
              <p style={{fontSize:11,color:C.s500,fontFamily:F,marginBottom:12,lineHeight:1.5}}>The same action has different impacts in different contexts. Generic estimates are mostly useless.</p>
              <div style={{display:"flex",flexDirection:"column",gap:6}}>
                {A.heterogeneity.map((h,i)=>(
                  <div key={i} style={{display:"flex",alignItems:"flex-start",gap:10,...GL.strong,borderRadius:8,padding:"10px 12px"}}>
                    <RDot s={h.rag==="green"?"On track":h.rag==="amber"?"Watch":"Off track"} sz={8}/>
                    <div style={{flex:1}}>
                      <div style={{fontSize:11,color:C.s950,fontWeight:600,fontFamily:F,marginBottom:2}}>{h.context}</div>
                      <div style={{fontSize:11,color:C.s700,fontFamily:F,fontVariantNumeric:"tabular-nums"}}>{h.effect}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{...GL.card,borderRadius:12,padding:"16px 18px"}}>
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
                <AlertTriangle size={14} style={{color:C.amber500}}/>
                <span style={{fontSize:13,fontWeight:600,color:C.s950,fontFamily:F}}>Assumptions this estimate rests on</span>
              </div>
              <p style={{fontSize:11,color:C.s500,fontFamily:F,marginBottom:12,lineHeight:1.5}}>If any of these break, the estimate's confidence drops materially.</p>
              <ol style={{margin:0,padding:"0 0 0 16px",fontSize:12,color:C.s700,fontFamily:F,lineHeight:1.6}}>
                {A.assumptions.map((a,i)=>(<li key={i} style={{marginBottom:6}}>{a}</li>))}
              </ol>
            </div>
          </div>

          {/* Past cases from Ledger */}
          <div style={{...GL.card,borderRadius:12,padding:"16px 18px",marginBottom:14}}>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
              <History size={14} style={{color:C.violet600}}/>
              <span style={{fontSize:13,fontWeight:600,color:C.s950,fontFamily:F}}>Similar past cases informing this estimate · pulled from Ledger</span>
            </div>
            <p style={{fontSize:11,color:C.s500,fontFamily:F,marginBottom:12,lineHeight:1.5}}>Each Ledger entry feeds back into the model. As more cases accumulate, the predicted distribution narrows and the approach can climb the rigour hierarchy.</p>
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              {A.pastCases.map((c,i)=>{
                const ok=c.outcome==="in-band",above=c.outcome==="above-band",below=c.outcome==="below-band";
                const col=ok?C.green600:above?C.teal600:C.red600;
                return(
                  <div key={i} style={{...GL.strong,borderRadius:8,padding:"10px 14px",borderLeft:"3px solid "+col}}>
                    <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:10,marginBottom:4,flexWrap:"wrap"}}>
                      <span style={{fontSize:12,fontWeight:600,color:C.s950,fontFamily:F}}>{c.label}</span>
                      <span style={{...gBadge(ok?"green":above?"teal":"red"),fontSize:9,fontWeight:600,color:col,fontFamily:F,whiteSpace:"nowrap"}}>{ok?"In band":above?"Above band":"Below band"}</span>
                    </div>
                    <div style={{display:"flex",gap:18,flexWrap:"wrap",fontSize:11,fontFamily:F,marginBottom:5}}>
                      <span><span style={{color:C.s500}}>Predicted: </span><span style={{color:C.s950,fontWeight:500,fontVariantNumeric:"tabular-nums"}}>{c.predicted}</span></span>
                      <span><span style={{color:C.s500}}>Actual: </span><span style={{color:C.s950,fontWeight:500,fontVariantNumeric:"tabular-nums"}}>{c.actual}</span></span>
                      <span><span style={{color:C.s500}}>Δ: </span><span style={{color:col,fontWeight:600,fontVariantNumeric:"tabular-nums"}}>{c.delta}</span></span>
                    </div>
                    <div style={{fontSize:10,color:C.s500,fontStyle:"italic",fontFamily:F,lineHeight:1.5}}>Learning fed back: {c.learning}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ═════════ TAB 3 · CALIBRATION & MODELS ══════════════════════════ */}
      {tab==="calibration"&&(
        <div style={{animation:"fadeUp 0.3s ease both"}}>
          <div style={{...gAlert("violet",C.violet600),padding:"16px 20px",marginBottom:16}}>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
              <Activity size={14} style={{color:C.violet600}}/>
              <span style={{fontSize:13,fontWeight:600,color:C.s950,fontFamily:F}}>Why this section exists</span>
            </div>
            <p style={{fontSize:12,color:C.s700,lineHeight:1.6,fontFamily:F,margin:0,maxWidth:760}}>A confident-sounding chatbot will give you a number. A real predictive system tells you how often its forecasts have been right, where its biases sit, and which models need recalibration. <strong style={{color:C.s950}}>Calibration is the single most distinguishing capability of a production engine.</strong></p>
          </div>

          {/* Calibration headline metrics */}
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:12,marginBottom:16}}>
            {[
              {l:"Coverage · p10–p90 band hit rate",v:P.calibration.summary.coverage,t:"target ≥ "+P.calibration.summary.coverageTarget,c:C.green600,k:"green"},
              {l:"MAPE · trailing 12 months",v:P.calibration.summary.mape,t:"target "+P.calibration.summary.mapeTarget,c:C.green600,k:"green"},
              {l:"Last recalibration",v:P.calibration.summary.lastRecal,t:"automatic when bias > 1pp",c:C.s700,k:"violet"},
            ].map((m,i)=>(
              <div key={i} style={{...GL.card,borderRadius:10,padding:"14px 16px",borderLeft:"3px solid "+m.c}}>
                <OLabel>{m.l}</OLabel>
                <div style={{fontSize:22,fontWeight:600,color:m.c,fontFamily:F,fontVariantNumeric:"tabular-nums",marginTop:2}}>{m.v}</div>
                <div style={{fontSize:10,color:C.s500,fontFamily:F,marginTop:2}}>{m.t}</div>
              </div>
            ))}
          </div>

          {/* MAPE history sparkline */}
          <div style={{...GL.card,borderRadius:12,padding:"18px 20px",marginBottom:16}}>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
              <BarChart3 size={14} style={{color:C.teal600}}/>
              <span style={{fontSize:13,fontWeight:600,color:C.s950,fontFamily:F}}>Forecast accuracy over time · MAPE %</span>
              <span style={{...gBadge("green"),fontSize:9,fontWeight:600,color:C.green600,fontFamily:F}}>Improving · −1.6pp YoY</span>
            </div>
            <p style={{fontSize:11,color:C.s500,fontFamily:F,marginBottom:14,lineHeight:1.5,maxWidth:680}}>The trend is what matters. A static MAPE number is meaningless without seeing whether it is improving (model is learning) or drifting (regime change unhandled).</p>
            <svg viewBox={"0 0 "+cW+" "+cH} style={{width:"100%",maxWidth:680,height:"auto",display:"block"}}>
              {[4,5,6].map(v=>(
                <g key={v}>
                  <line x1={cPadL} y1={myS(v)} x2={cW-cPadR} y2={myS(v)} stroke={C.s200} strokeWidth="1" strokeDasharray="2 3"/>
                  <text x={cPadL-6} y={myS(v)+3} fontSize="9" fill={C.s500} textAnchor="end" fontFamily={F}>{v}%</text>
                </g>
              ))}
              {mh.filter((_,i)=>i%2===0).map((p,i)=>(<text key={i} x={mxS(i*2)} y={cH-8} fontSize="9" fill={C.s500} textAnchor="middle" fontFamily={F}>{p.month}</text>))}
              <polyline points={mLine} fill="none" stroke={C.violet600} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              {mh.map((p,i)=>(<circle key={i} cx={mxS(i)} cy={myS(p.mape)} r="2.5" fill={C.violet600}/>))}
              {/* target line */}
              <line x1={cPadL} y1={myS(6)} x2={cW-cPadR} y2={myS(6)} stroke={C.amber500} strokeWidth="1" strokeDasharray="4 3"/>
              <text x={cW-cPadR-2} y={myS(6)-4} fontSize="9" fill={C.amber500} textAnchor="end" fontFamily={F} fontWeight="600">target {"<"} 6%</text>
            </svg>
          </div>

          {/* Bias log */}
          <div style={{...GL.card,borderRadius:12,padding:"18px 20px",marginBottom:16}}>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
              <Clock size={14} style={{color:C.amber500}}/>
              <span style={{fontSize:13,fontWeight:600,color:C.s950,fontFamily:F}}>Systematic bias detection · recalibration log</span>
            </div>
            <p style={{fontSize:11,color:C.s500,fontFamily:F,marginBottom:14,lineHeight:1.5,maxWidth:680}}>The engine continuously evaluates forecasts against actuals and surfaces systematic biases. Triggers retraining when bias exceeds thresholds. This is the closed loop.</p>
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              {P.calibration.biasLog.map((b,i)=>{
                const col=b.severity==="medium"?C.amber500:b.severity==="low"?C.teal600:C.green600;
                return(
                  <div key={i} style={{display:"flex",alignItems:"flex-start",gap:12,...GL.strong,borderRadius:8,padding:"10px 14px",borderLeft:"3px solid "+col}}>
                    <div style={{minWidth:90,fontSize:11,fontWeight:600,color:C.s700,fontFamily:F}}>{b.date}</div>
                    <div style={{flex:1}}>
                      <div style={{fontSize:12,color:C.s950,fontWeight:500,fontFamily:F,marginBottom:2,lineHeight:1.4}}>{b.finding}</div>
                      <div style={{fontSize:11,color:C.s500,fontFamily:F,fontStyle:"italic",lineHeight:1.4}}>→ {b.action}</div>
                    </div>
                    <span style={{...gBadge(b.severity==="healthy"?"green":b.severity==="medium"?"amber":"teal"),fontSize:9,fontWeight:600,color:col,fontFamily:F,textTransform:"uppercase",letterSpacing:"0.05em",whiteSpace:"nowrap"}}>{b.severity}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Model registry */}
          <div style={{...GL.card,borderRadius:12,padding:"18px 20px"}}>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
              <Database size={14} style={{color:C.teal600}}/>
              <span style={{fontSize:13,fontWeight:600,color:C.s950,fontFamily:F}}>Model registry · {P.models.length} active models</span>
            </div>
            <p style={{fontSize:11,color:C.s500,fontFamily:F,marginBottom:14,lineHeight:1.5,maxWidth:680}}>Every model used by the engine has a version, training date, and accuracy metrics. When a prediction is made, the system records exactly which model versions produced it. Old versions are preserved for reproducibility.</p>
            <div style={{...GL.strong,borderRadius:8,overflow:"hidden"}}>
              <div style={{display:"grid",gridTemplateColumns:"2.4fr 2.2fr 0.9fr 1fr 1.1fr 0.7fr",padding:"10px 14px",background:"rgba(255,255,255,0.4)",borderBottom:"1px solid rgba(255,255,255,0.5)",fontSize:10,fontWeight:600,color:C.s500,fontFamily:F,textTransform:"uppercase",letterSpacing:"0.05em"}}>
                <div>Model</div><div>Type</div><div>Version</div><div>Trained</div><div>Accuracy</div><div style={{textAlign:"right"}}>Health</div>
              </div>
              {P.models.map((m,i)=>{
                const col=m.health==="green"?C.green600:m.health==="amber"?C.amber500:C.red600;
                return(
                  <div key={i} style={{display:"grid",gridTemplateColumns:"2.4fr 2.2fr 0.9fr 1fr 1.1fr 0.7fr",padding:"10px 14px",borderBottom:i<P.models.length-1?"1px solid rgba(255,255,255,0.4)":"none",fontSize:11,color:C.s700,fontFamily:F,alignItems:"center"}}>
                    <div style={{color:C.s950,fontWeight:500}}>{m.name}</div>
                    <div style={{fontSize:10,color:C.s500}}>{m.type}</div>
                    <div style={{fontVariantNumeric:"tabular-nums",fontSize:10,color:C.s700}}>{m.version}</div>
                    <div style={{fontSize:10,color:C.s500}}>{m.trained}</div>
                    <div style={{fontSize:10,color:C.s700,fontVariantNumeric:"tabular-nums"}}>{m.mape} · {m.coverage}</div>
                    <div style={{display:"flex",justifyContent:"flex-end"}}><RDot s={m.health==="green"?"On track":m.health==="amber"?"Watch":"Off track"} sz={8}/></div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


// ════════════════════════════════════════════════════════════════════════════
// IMPACT LEDGER — past recommendations, predicted vs measured outcomes
// ════════════════════════════════════════════════════════════════════════════
function ImpactLedger(){
  const onTrack=LEDGER.filter(r=>r.statusKey==="green").length;
  const watching=LEDGER.filter(r=>r.statusKey==="amber").length;
  const variances=LEDGER.filter(r=>r.variance.startsWith("-")).length;

  return(
    <div>
      <OLabel>Decision Memory</OLabel>
      <h1 style={{fontSize:24,fontWeight:600,color:C.s950,marginBottom:6,fontFamily:F}}>Impact Ledger</h1>
      <p style={{fontSize:14,color:C.s700,lineHeight:1.6,marginBottom:18,maxWidth:780,fontFamily:F}}>Every recommendation logged with predicted impact, acceptance status, and measured outcome. Outcome data feeds back into the Causal Impact Model — predictions get more accurate over time. After 12 months, this ledger is a structural moat that no new entrant can replicate.</p>

      {/* Summary tiles */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:12,marginBottom:18}}>
        {[
          {n:LEDGER.length,l:"Total recommendations",c:C.s950,k:"navy"},
          {n:onTrack,l:"On track or completed",c:C.green600,k:"green"},
          {n:watching,l:"In progress · monitoring",c:C.amber500,k:"amber"},
          {n:variances,l:"Below predicted band",c:C.red600,k:"red"},
        ].map((x,i)=>(
          <div key={i} style={{...GL.strong,borderRadius:10,padding:"14px 16px",position:"relative",overflow:"hidden"}}>
            <div style={{position:"absolute",top:-12,right:-12,width:56,height:56,borderRadius:"50%",background:"rgba("+RGB[x.k]+",0.06)",pointerEvents:"none"}}/>
            <div style={{fontSize:28,fontWeight:600,color:x.c,fontFamily:F,fontVariantNumeric:"tabular-nums",lineHeight:1,marginBottom:6}}>{x.n}</div>
            <div style={{fontSize:11,color:C.s700,fontFamily:F,lineHeight:1.4}}>{x.l}</div>
          </div>
        ))}
      </div>

      {/* Calibration insight */}
      <div style={{...gAlert("teal",C.teal600),padding:"14px 18px",marginBottom:16}}>
        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
          <RefreshCw size={13} style={{color:C.teal600}}/>
          <span style={{fontSize:13,fontWeight:600,color:C.s950,fontFamily:F}}>Latest calibration cycle</span>
          <span style={{fontSize:11,color:C.s500,fontFamily:F}}>· 31 March 2026</span>
        </div>
        <p style={{fontSize:12,color:C.s700,lineHeight:1.6,fontFamily:F}}>5 ledger entries reconciled · 2 below band, 3 in band · model priors updated for: <strong>SKU exit pace</strong> (90d→120d), <strong>JCB channel cycle</strong> (30d→45d), <strong>Hub site readiness lag</strong> (4w→8w). MAPE on Q2 forecasts reduced from 6.1% → 4.2% as a result.</p>
      </div>

      {/* Ledger entries */}
      <div style={{display:"flex",flexDirection:"column",gap:10}}>
        {LEDGER.map(r=>(
          <div key={r.id} style={{...GL.card,borderRadius:12,padding:"16px 20px",borderLeft:"4px solid "+(r.statusKey==="green"?C.green600:C.amber500)}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:12,marginBottom:8,flexWrap:"wrap"}}>
              <div>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:4,flexWrap:"wrap"}}>
                  <span style={{fontSize:10,color:C.s500,fontFamily:F,letterSpacing:"0.05em"}}>{r.id}</span>
                  <span style={{fontSize:10,color:C.s500,fontFamily:F}}>·</span>
                  <span style={{fontSize:10,color:C.s500,fontFamily:F,display:"flex",alignItems:"center",gap:4}}><Clock size={10}/>{r.date}</span>
                  <span style={{...gBadge(r.statusKey),fontSize:9,fontWeight:600,color:r.statusKey==="green"?C.green600:C.amber500,fontFamily:F}}>{r.status}</span>
                </div>
                <div style={{fontSize:14,fontWeight:600,color:C.s950,fontFamily:F}}>{r.title}</div>
              </div>
              <div style={{textAlign:"right",flexShrink:0}}>
                <div style={{fontSize:10,color:C.s500,fontFamily:F,letterSpacing:"0.05em"}}>VARIANCE</div>
                <div style={{fontSize:14,fontWeight:600,color:r.variance.startsWith("-")?C.red600:r.variance.startsWith("+")?C.green600:C.amber500,fontFamily:F,fontVariantNumeric:"tabular-nums"}}>{r.variance}</div>
              </div>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:10}}>
              <div style={{...GL.strong,borderRadius:8,padding:"10px 14px"}}>
                <OLabel>Predicted</OLabel>
                <div style={{fontSize:12,color:C.s700,fontFamily:F,lineHeight:1.4,marginTop:3}}>{r.predicted}</div>
              </div>
              <div style={{...GL.strong,borderRadius:8,padding:"10px 14px",borderLeft:"3px solid "+(r.statusKey==="green"?C.green600:C.amber500)}}>
                <OLabel>Measured outcome</OLabel>
                <div style={{fontSize:12,color:C.s700,fontFamily:F,lineHeight:1.4,marginTop:3}}>{r.actual}</div>
              </div>
            </div>
            <div style={{...gAlert("violet",C.violet600),padding:"10px 14px"}}>
              <div style={{display:"flex",alignItems:"flex-start",gap:8}}>
                <Brain size={12} style={{color:C.violet600,flexShrink:0,marginTop:2}}/>
                <div>
                  <div style={{fontSize:11,fontWeight:600,color:C.violet600,fontFamily:F,marginBottom:3,letterSpacing:"0.04em",textTransform:"uppercase"}}>Calibration learning</div>
                  <div style={{fontSize:12,color:C.s700,lineHeight:1.5,fontFamily:F}}>{r.learning}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{...GL.card,borderRadius:12,padding:"14px 18px",marginTop:14}}>
        <OLabel>The compounding accuracy moat</OLabel>
        <p style={{fontSize:12,color:C.s700,lineHeight:1.6,fontFamily:F,marginTop:6}}>An organisation 12 months into the platform has prediction accuracy a new entrant cannot match — outcome data accumulates and recalibrates the Causal Impact Model in ways that cannot be bought, faked, or shortcut. This is the structural difference between a tool that helps you ask questions and a system that learns from every decision your business makes.</p>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// KB FLOW — Upload → Uploading → Analysing → Complete
// ════════════════════════════════════════════════════════════════════════════
function KBFlow({onComplete}){
  const [phase,setPhase]=useState(0);
  const [upPct,setUpPct]=useState(0);
  const [pStep,setPStep]=useState(0);
  const timers=useRef({}).current;

  const doUpload=()=>{
    setPhase(1);setUpPct(0);
    const tick=()=>{setUpPct(p=>{if(p>=100){clearInterval(timers.up);setTimeout(()=>setPhase(2),350);return 100}return p+4});};
    timers.up=setInterval(tick,55);
  };

  const advanceStep=(step)=>{
    if(step>=PROC_STEPS.length){setTimeout(()=>setPhase(3),500);return;}
    timers.t=setTimeout(()=>{setPStep(step+1);advanceStep(step+1)},650);
  };

  if(phase===2&&pStep===0&&!timers.started){timers.started=true;advanceStep(0)}

  if(phase===0) return(
    <div style={{animation:"fadeUp 0.4s ease both"}}>
      <OLabel>AI Knowledge Sources</OLabel>
      <h1 style={{fontSize:24,fontWeight:600,color:C.s950,marginBottom:6,fontFamily:F}}>Upload your data</h1>
      <p style={{fontSize:14,color:C.s700,lineHeight:1.6,marginBottom:28,maxWidth:620,fontFamily:F}}>Upload Beeswift's FY24 Group Accounts, the Strategic Diligence (17 April 2026), the 2026-2029 Forward Strategy, and Q1 FY26 operations data. Unloq parses every page, extracts 22 measures across 2 strategic pillars, calibrates the Forecast Service against historical patterns, builds the Action Effect Estimator from comparable past cases, and surfaces critical signals + predictive insights.</p>
      <button onClick={doUpload}
        style={{width:"100%",padding:"48px 24px",borderRadius:12,border:"2px dashed "+C.s300,...GL.card,cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:12,marginBottom:28,transition:"border-color 0.2s,background 0.2s"}}
        onMouseEnter={e=>{e.currentTarget.style.borderColor=C.violet600;e.currentTarget.style.background="rgba("+RGB.violet+",0.06)"}}
        onMouseLeave={e=>{e.currentTarget.style.borderColor=C.s300;e.currentTarget.style.background=GL.card.background}}>
        <Upload size={28} style={{color:C.s500}}/>
        <span style={{fontSize:15,color:C.s950,fontWeight:500,fontFamily:F}}>Drop files here or click to upload</span>
        <span style={{fontSize:13,color:C.s500,fontFamily:F}}>PDF, DOCX, XLSX, CSV</span>
      </button>
      <OLabel>What to upload for this demo</OLabel>
      <div style={{display:"flex",flexDirection:"column",gap:8,marginTop:10}}>
        {KB_FILES.map((f,i)=>(
          <div key={i} style={{display:"flex",alignItems:"center",justifyContent:"space-between",...GL.card,borderRadius:8,padding:"12px 16px",gap:12}}>
            <div style={{display:"flex",alignItems:"center",gap:10}}>
              <FileExtIcon ext={f.ext}/>
              <div><div style={{fontSize:14,color:C.s950,fontWeight:500,fontFamily:F}}>{f.name}</div><div style={{fontSize:12,color:C.s500,fontFamily:F}}>{f.desc}</div></div>
            </div>
            <span style={{fontSize:11,color:C.s500,...GL.strong,padding:"3px 10px",borderRadius:6,fontFamily:F,whiteSpace:"nowrap"}}>{f.ext.toUpperCase()}</span>
          </div>
        ))}
      </div>
    </div>
  );

  if(phase===1) return(
    <div style={{animation:"fadeUp 0.3s ease both"}}>
      <OLabel>AI Knowledge Sources</OLabel>
      <h1 style={{fontSize:24,fontWeight:600,color:C.s950,marginBottom:4,fontFamily:F}}>Uploading documents</h1>
      <div style={{fontSize:30,fontWeight:600,color:C.violet600,marginBottom:16,fontFamily:F,fontVariantNumeric:"tabular-nums"}}>{upPct}%</div>
      <div style={{width:"100%",height:5,borderRadius:3,background:C.s200,marginBottom:24,overflow:"hidden"}}>
        <div style={{width:upPct+"%",height:"100%",borderRadius:3,background:C.violet600,transition:"width 0.18s ease"}}/>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:8}}>
        {KB_FILES.map((f,i)=>{
          const done=upPct>((i+1)/KB_FILES.length)*100;
          return(
            <div key={i} style={{...GL.card,borderRadius:10,padding:"14px 16px",display:"flex",alignItems:"center",gap:12}}>
              <FileExtIcon ext={f.ext}/>
              <div style={{flex:1}}>
                <div style={{fontSize:14,color:C.s950,fontWeight:500,fontFamily:F}}>{f.name}</div>
                <div style={{fontSize:12,color:C.s500,fontFamily:F}}>{f.ext.toUpperCase()} · {f.size} · {f.desc}</div>
              </div>
              {done?<CheckCircle2 size={18} style={{color:C.green600,flexShrink:0}}/>:<Loader2 size={18} style={{color:C.s500,flexShrink:0,animation:"spin 0.8s linear infinite"}}/>}
            </div>
          );
        })}
      </div>
    </div>
  );

  if(phase===2) return(
    <div style={{animation:"fadeUp 0.3s ease both"}}>
      <OLabel>AI Knowledge Sources</OLabel>
      <h1 style={{fontSize:24,fontWeight:600,color:C.s950,marginBottom:4,fontFamily:F}}>Analysing documents</h1>
      <p style={{fontSize:14,color:C.s700,marginBottom:24,fontFamily:F}}>Extracting and indexing across the FY24 Accounts, Strategic Diligence, Strategy 2026-2029, and Q1 ops data — calibrating the Forecast Service, training the Action Effect Estimator from past cases, and pre-warming conversational query memory.</p>
      <div style={{maxWidth:560,display:"flex",flexDirection:"column",gap:4}}>
        {PROC_STEPS.map((s,i)=>{const done=i<pStep,active=i===pStep,future=i>pStep;return(
          <div key={i} style={{display:"flex",alignItems:"center",gap:12,padding:"11px 14px",...(active?{...GL.card,borderRadius:8,border:"1px solid rgba("+RGB.violet+",0.2)"}:{borderRadius:8}),opacity:future?0.3:1,transition:"opacity 0.3s"}}>
            {done?<CheckCircle2 size={18} style={{color:C.green600,flexShrink:0}}/>:active?<Loader2 size={18} style={{color:C.violet600,flexShrink:0,animation:"spin 0.8s linear infinite"}}/>:<div style={{width:18,height:18,borderRadius:"50%",border:"2px solid "+C.s300,flexShrink:0}}/>}
            <span style={{fontSize:14,color:active?C.s950:done?C.s700:C.s500,fontWeight:active?500:400,fontFamily:F}}>{s}</span>
          </div>
        )})}
      </div>
    </div>
  );

  return(
    <div style={{animation:"fadeUp 0.4s ease both"}}>
      <OLabel>AI Knowledge Sources</OLabel>
      <h1 style={{fontSize:24,fontWeight:600,color:C.s950,marginBottom:4,fontFamily:F}}>Analysis complete</h1>
      <p style={{fontSize:14,color:C.s700,marginBottom:22,fontFamily:F}}>4 documents processed · 22 measures extracted · 7 KPI trajectory models calibrated · 4 action effect estimators trained · 2 critical signals detected.</p>

      <OLabel>Sources indexed</OLabel>
      <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:20,marginTop:8}}>
        {KB_FILES.map((f,i)=>(
          <div key={i} style={{...GL.card,borderRadius:10,padding:"13px 16px",display:"flex",alignItems:"center",gap:12}}>
            <FileExtIcon ext={f.ext}/>
            <div style={{flex:1}}>
              <div style={{fontSize:14,color:C.s950,fontWeight:500,fontFamily:F}}>{f.name}</div>
              <div style={{fontSize:12,color:C.s500,fontFamily:F}}>{f.ext.toUpperCase()} · {f.size} · {f.desc}</div>
            </div>
            <div style={{display:"flex",alignItems:"center",gap:6}}>
              <span style={{...gBadge("green"),fontSize:10,fontWeight:600,color:C.green600,fontFamily:F}}>Processed</span>
              <RDot s="green" sz={7}/>
            </div>
          </div>
        ))}
      </div>

      <OLabel>What Unloq extracted</OLabel>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(170px,1fr))",gap:10,marginBottom:20,marginTop:8}}>
        {[{n:"2",l:"Strategic pillars identified",c:C.violet600,k:"violet"},{n:"22",l:"Performance measures tracked",c:C.teal600,k:"teal"},{n:"7",l:"Forecast models · trajectory + mechanical",c:C.blue600,k:"blue"},{n:"4",l:"Action effect estimators · n=27 cases",c:C.amber500,k:"amber"},{n:"2",l:"Critical signals detected",c:C.red600,k:"red"},{n:"5",l:"Ledger entries · in feedback loop",c:C.green600,k:"green"}].map(({n,l,c,k})=>(
          <div key={l} style={{...GL.strong,borderRadius:10,padding:"14px 16px",position:"relative",overflow:"hidden"}}>
            <div style={{position:"absolute",top:-12,right:-12,width:56,height:56,borderRadius:"50%",background:"rgba("+RGB[k]+",0.08)",pointerEvents:"none"}}/>
            <div style={{fontSize:30,fontWeight:600,color:c,fontFamily:F,fontVariantNumeric:"tabular-nums",lineHeight:1,marginBottom:6}}>{n}</div>
            <div style={{fontSize:12,color:C.s700,fontFamily:F,lineHeight:1.4}}>{l}</div>
          </div>
        ))}
      </div>

      <OLabel>Critical signals detected</OLabel>
      <div style={{display:"flex",flexDirection:"column",gap:10,marginBottom:22,marginTop:8}}>
        {[
          {pillar:"Pillar A",label:"Group Revenue (UK Core)",actual:"£13.8m",target:"£14.5m",gap:"-£0.7m (-4.8%)",note:"UK construction sector weakness compounding · Top 100 retention slipping to 91.2% · JCB-branded ramp behind plan · online marketplace pressure on commodity SKUs."},
          {pillar:"Pillar A & B",label:"EBITDA / Interest Cover",actual:"0.45x",target:"0.6x",gap:"-0.15x",note:"Working capital release lagging Year 1 trajectory · interest still exceeds EBITDA · FX exposure unhedged · capital allocation discipline yet to formalise · cyber/portal dependence rising."},
        ].map((sig,i)=>(
          <div key={i} style={{...gAlert("red",C.red600),padding:"16px 18px"}}>
            <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:12,marginBottom:10}}>
              <div>
                <div style={{fontSize:10,color:C.s500,textTransform:"uppercase",letterSpacing:"0.05em",fontWeight:500,fontFamily:F,marginBottom:4}}>{sig.pillar}</div>
                <div style={{fontSize:16,fontWeight:600,color:C.s950,fontFamily:F}}>{sig.label}</div>
              </div>
              <span style={{...gBadge("red"),fontSize:10,fontWeight:600,color:C.red600,fontFamily:F,flexShrink:0}}>Critical</span>
            </div>
            <div style={{display:"flex",gap:20,marginBottom:10}}>
              {[{l:"Q1 Actual",v:sig.actual,c:C.red600},{l:"Target",v:sig.target,c:C.s700},{l:"Gap",v:sig.gap,c:C.red600}].map(({l,v,c})=>(
                <div key={l}>
                  <div style={{fontSize:9,color:C.s500,textTransform:"uppercase",letterSpacing:"0.05em",fontWeight:500,fontFamily:F,marginBottom:3}}>{l}</div>
                  <div style={{fontSize:16,fontWeight:600,color:c,fontFamily:F,fontVariantNumeric:"tabular-nums"}}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{fontSize:12,color:C.s700,lineHeight:1.5,fontFamily:F}}>{sig.note}</div>
          </div>
        ))}
      </div>

      <button onClick={onComplete} style={{width:"100%",padding:"14px",borderRadius:8,border:"none",cursor:"pointer",background:C.navy900,color:"#FFFFFF",fontSize:14,fontWeight:500,display:"flex",alignItems:"center",justifyContent:"center",gap:8,fontFamily:F,transition:"background 0.15s"}}
        onMouseEnter={e=>e.currentTarget.style.background="#0E1C35"}
        onMouseLeave={e=>e.currentTarget.style.background=C.navy900}>
        View Full Decision Intelligence Dashboard <ArrowRight size={16}/>
      </button>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// CAPABILITY PAGE — "What Unloq Enables"
// ════════════════════════════════════════════════════════════════════════════
function Capability(){
  return(
    <div>
      <OLabel>Platform capability</OLabel>
      <h1 style={{fontSize:24,fontWeight:600,color:C.s950,marginBottom:6,fontFamily:F}}>What Unloq enables for Beeswift</h1>
      <p style={{fontSize:14,color:C.s700,lineHeight:1.6,marginBottom:24,maxWidth:820,fontFamily:F}}>From document ingestion to predictive recommendations with measured outcomes — the full Descriptive → Diagnostic → Predictive → Prescriptive → Measured loop, tailored to Beeswift's 6 strategic pillars, 14 operational KPIs, £18m ABL covenant structure, and the JCB / Safety Hub / Plan B differentiation thesis.</p>

      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14,marginBottom:24}}>
        {[
          {n:"22",l:"Measures tracked across 2 pillars",d:"Extracted from FY24 Group Accounts, Strategic Diligence (17 Apr 2026), and Strategy 2026-2029. Benchmarked against Q1 FY26 synthetic actuals."},
          {n:"5",l:"Predictive & prescriptive engines",d:"Forecast Service · Action Effect Estimator · Counterfactual Simulator · Sensitivity Analyser · Calibration Tracker — all callable through conversational query."},
          {n:"5",l:"Ledger entries already in feedback loop",d:"Past recommendations with predicted vs measured outcomes — recalibrating the Causal Impact Model every cycle."},
        ].map((t,i)=>(
          <div key={i} style={{...GL.card,borderRadius:12,padding:"20px 22px",position:"relative",overflow:"hidden"}}>
            <div style={{position:"absolute",top:-14,right:-14,width:70,height:70,borderRadius:"50%",background:"rgba("+RGB.violet+",0.06)",pointerEvents:"none"}}/>
            <div style={{fontSize:30,fontWeight:600,color:C.s950,marginBottom:6,fontFamily:F,fontVariantNumeric:"tabular-nums"}}>{t.n}</div>
            <div style={{fontSize:14,color:C.s950,fontWeight:500,marginBottom:6,fontFamily:F}}>{t.l}</div>
            <div style={{fontSize:13,color:C.s700,lineHeight:1.5,fontFamily:F}}>{t.d}</div>
          </div>
        ))}
      </div>

      <OLabel>The five-layer analytics stack</OLabel>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:10,marginBottom:22,marginTop:8}}>
        {[
          {n:"01",l:"Descriptive",d:"What happened — RAG over the FY24 Accounts, Diligence, Strategy.",c:C.s500,k:"navy"},
          {n:"02",l:"Diagnostic",d:"Why it happened — root cause analysis, driver decomposition, regime-change detection.",c:C.amber500,k:"amber"},
          {n:"03",l:"Predictive",d:"What will happen — KPI Elasticity Models, p10–p90 forecasts.",c:C.blue600,k:"blue"},
          {n:"04",l:"Prescriptive",d:"What we should do — ranked actions with impact × confidence ÷ effort.",c:C.violet600,k:"violet"},
          {n:"05",l:"Measured & Improved",d:"What we actually got — Impact Ledger feedback recalibrating the models.",c:C.green600,k:"green"},
        ].map(x=>(
          <div key={x.n} style={{...GL.card,borderRadius:10,padding:"14px 16px",borderLeft:"3px solid "+x.c,position:"relative",overflow:"hidden"}}>
            <div style={{position:"absolute",top:-10,right:-10,width:50,height:50,borderRadius:"50%",background:"rgba("+RGB[x.k]+",0.08)",pointerEvents:"none"}}/>
            <div style={{fontSize:11,fontWeight:600,color:x.c,fontFamily:F,letterSpacing:"0.05em",marginBottom:3}}>{x.n}</div>
            <div style={{fontSize:13,fontWeight:600,color:C.s950,fontFamily:F,marginBottom:5}}>{x.l}</div>
            <div style={{fontSize:11,color:C.s700,lineHeight:1.5,fontFamily:F}}>{x.d}</div>
          </div>
        ))}
      </div>

      <OLabel>Signals surfaced this quarter</OLabel>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:22,marginTop:8}}>
        {[[S1,"-£0.7m (-4.8%)"],[S2,"-0.15x"]].map(([s,gap],i)=>(
          <div key={i} style={{...gAlert("red",C.red600),padding:"16px 18px"}}>
            <div style={{fontSize:10,color:C.s500,textTransform:"uppercase",letterSpacing:"0.05em",fontWeight:500,marginBottom:6,fontFamily:F}}>Critical Signal · {s.pillar.split(":")[0]}</div>
            <div style={{fontSize:15,fontWeight:600,color:C.s950,marginBottom:12,fontFamily:F}}>{s.label}</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"8px 16px"}}>
              {[["Actual",s.actual],["Target",s.target],["Gap",gap],["Investment",s.investment],["Return",s.returns.split(" + ")[0]||s.returns],["ROI",s.roi]].map(([l,v])=>(
                <div key={l}>
                  <div style={{fontSize:9,color:C.s500,textTransform:"uppercase",letterSpacing:"0.05em",fontWeight:500,fontFamily:F,marginBottom:2}}>{l}</div>
                  <div style={{fontSize:12,fontWeight:500,color:l==="Gap"?C.red600:l==="ROI"||l==="Return"?C.green600:C.s950,fontFamily:F}}>{v}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <OLabel>What Unloq surfaced beyond the headline signals</OLabel>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:10,marginBottom:20,marginTop:8}}>
        {[
          {t:"Strategic context extracted",d:"6 strategic pillars · 14 operational KPIs · 6 competitor archetypes (Arco, Portwest, JSP, Lyreco, Supertouch) · Year 1-3 financial trajectory · 36-month roadmap"},
          {t:"Differentiation thesis encoded",d:"JCB partnership (Jul 2024) · Safety Hub managed vending · Plan B International acquisition (Dec 2025) · Beeswift B.V. as growth engine · Cyber Essentials + EcoVadis Gold + Sedex"},
          {t:"Financial fragility quantified",d:"Interest > EBITDA in FY24 · £18.1m inventory at 164 days · £11.2m debtors at 76 days · £12.6m overdraft · £18m ABL facility (HSBC, Jan 2025)"},
          {t:"External forces synthesised",d:"UK construction Q4 2025 -2.1% Q-on-Q · CPI 3.0% · GBP/USD FX exposure · BSIF online marketplace pressure · EU textile circularity rules tightening"},
        ].map((x,i)=>(
          <div key={i} style={{...GL.card,borderRadius:10,padding:"12px 14px"}}>
            <div style={{fontSize:12,fontWeight:600,color:C.s950,marginBottom:4,fontFamily:F}}>{x.t}</div>
            <div style={{fontSize:11,color:C.s700,lineHeight:1.5,fontFamily:F}}>{x.d}</div>
          </div>
        ))}
      </div>

      <p style={{fontSize:12,color:C.s500,textAlign:"center",fontFamily:F,marginTop:20}}>Q1 FY26 data is synthetic and illustrative only. FY24 baselines sourced from Beeswift Group Accounts (Companies House), Strategic Diligence (17 April 2026), and Strategy 2026-2029.</p>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// SIDEBAR NAV
// ════════════════════════════════════════════════════════════════════════════
function Nav({sec,setSec,kbDone,dashExpanded,setDashExpanded}){
  const [hov,setHov]=useState(null);
  const topItems=[
    {key:"dashboard",label:"Dashboard Overview",icon:<BarChart3 size={15}/>},
    {key:"kb",label:"AI Knowledge Sources",icon:<BookOpen size={15}/>,badge:kbDone?"4":null,badgeKey:"green"},
    {key:"ask",label:"Ask the AI",icon:<MessageSquare size={15}/>,badge:"AI",badgeKey:"violet"},
    {key:"forecast",label:"Predictive Engine",icon:<TrendingUp size={15}/>},
    {key:"ledger",label:"Impact Ledger",icon:<History size={15}/>,badge:"5",badgeKey:"teal"},
    {key:"capability",label:"What Unloq Enables",icon:<CheckCircle2 size={15}/>},
  ];
  const subItems=[
    {key:"signal1",label:"Signal 1: UK Revenue",icon:<AlertTriangle size={15}/>,red:true},
    {key:"signal2",label:"Signal 2: EBITDA / Interest",icon:<AlertTriangle size={15}/>,red:true},
  ];
  const secondaryItems=topItems.slice(1);
  return(
    <div style={{width:248,flexShrink:0,...GL.light,borderRight:"1px solid rgba(255,255,255,0.5)",display:"flex",flexDirection:"column",height:"100vh",position:"sticky",top:0}}>
      <div style={{padding:"14px 18px",background:C.navy900,display:"flex",alignItems:"center",gap:10,flexShrink:0}}>
        <div style={{width:34,height:34,borderRadius:8,background:C.linen100,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
          <span style={{fontSize:11,fontWeight:700,color:C.navy900,letterSpacing:"0.04em",fontFamily:F}}>BSW</span>
        </div>
        <div>
          <div style={{fontSize:14,fontWeight:600,color:"#FFFFFF",lineHeight:1,fontFamily:F}}>Beeswift Ltd</div>
          <div style={{fontSize:10,color:"rgba(244,239,231,0.55)",letterSpacing:"0.04em",fontFamily:F,marginTop:2}}>Decision Intelligence · Q1 FY26</div>
        </div>
      </div>
      <div style={{flex:1,padding:"14px 10px",overflowY:"auto"}}>
        <div style={{fontSize:11,color:C.s500,textTransform:"uppercase",letterSpacing:"0.08em",fontWeight:500,padding:"0 8px",marginBottom:8,fontFamily:F}}>Platform</div>
        {/* Dashboard with expandable signals */}
        {(()=>{
          const n=topItems[0],active=sec==="dashboard"||subItems.some(s=>s.key===sec),h=hov===n.key;
          return(
            <button onClick={()=>{setDashExpanded(p=>!p);setSec("dashboard")}} onMouseEnter={()=>setHov(n.key)} onMouseLeave={()=>setHov(null)}
              style={{width:"100%",padding:"9px 10px",borderRadius:8,border:active?"1px solid rgba(255,255,255,0.6)":"1px solid transparent",cursor:"pointer",background:active?"rgba(255,255,255,0.6)":h?"rgba(255,255,255,0.3)":"transparent",display:"flex",alignItems:"center",gap:8,marginBottom:3,textAlign:"left",boxShadow:active?"0 2px 8px rgba(0,0,0,0.04)":"none",transition:"all 0.15s"}}>
              <span style={{color:active?C.violet600:C.s500,display:"flex",flexShrink:0}}>{n.icon}</span>
              <span style={{fontSize:13,color:active?C.s950:C.s700,fontWeight:active?600:400,flex:1,fontFamily:F}}>{n.label}</span>
              <span style={{fontSize:10,color:C.s500,transition:"transform 0.2s",transform:dashExpanded?"rotate(90deg)":"rotate(0deg)",display:"inline-block"}}>›</span>
            </button>
          );
        })()}
        {dashExpanded&&subItems.map(n=>{
          const active=sec===n.key,h=hov===n.key;
          return(
            <button key={n.key} onClick={()=>setSec(n.key)} onMouseEnter={()=>setHov(n.key)} onMouseLeave={()=>setHov(null)}
              style={{width:"100%",padding:"8px 10px 8px 28px",borderRadius:8,border:active?"1px solid rgba(255,255,255,0.6)":"1px solid transparent",cursor:"pointer",background:active?"rgba(255,255,255,0.6)":h?"rgba(255,255,255,0.3)":"transparent",display:"flex",alignItems:"center",gap:8,marginBottom:3,textAlign:"left",boxShadow:active?"0 2px 8px rgba(0,0,0,0.04)":"none",transition:"all 0.15s"}}>
              <span style={{color:active?(n.red?C.red600:C.violet600):n.red?"rgba(220,38,38,0.6)":C.s500,display:"flex",flexShrink:0}}>{n.icon}</span>
              <span style={{fontSize:13,color:active?C.s950:C.s700,fontWeight:active?600:400,flex:1,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",fontFamily:F}}>{n.label}</span>
              {n.red&&<span style={{...gBadge("red"),fontSize:9,padding:"2px 6px",color:C.red600,flexShrink:0,fontFamily:F}}>Signal</span>}
            </button>
          );
        })}
        {/* Other top-level items */}
        {secondaryItems.map(n=>{
          const active=sec===n.key,h=hov===n.key;
          return(
            <button key={n.key} onClick={()=>setSec(n.key)} onMouseEnter={()=>setHov(n.key)} onMouseLeave={()=>setHov(null)}
              style={{width:"100%",padding:"9px 10px",borderRadius:8,border:active?"1px solid rgba(255,255,255,0.6)":"1px solid transparent",cursor:"pointer",background:active?"rgba(255,255,255,0.6)":h?"rgba(255,255,255,0.3)":"transparent",display:"flex",alignItems:"center",gap:8,marginBottom:3,textAlign:"left",boxShadow:active?"0 2px 8px rgba(0,0,0,0.04)":"none",transition:"all 0.15s"}}>
              <span style={{color:active?C.violet600:C.s500,display:"flex",flexShrink:0}}>{n.icon}</span>
              <span style={{fontSize:13,color:active?C.s950:C.s700,fontWeight:active?600:400,flex:1,fontFamily:F}}>{n.label}</span>
              {n.badge&&<span style={{fontSize:9,fontWeight:700,color:n.badgeKey==="violet"?"#FFFFFF":n.badgeKey==="teal"?C.teal600:n.badgeKey==="green"?"#FFFFFF":C.s700,background:n.badgeKey==="violet"?C.violet600:n.badgeKey==="green"?C.green600:n.badgeKey==="teal"?"rgba("+RGB.teal+",0.15)":"rgba("+RGB.navy+",0.1)",borderRadius:9999,padding:"2px 7px",lineHeight:"16px",flexShrink:0,fontFamily:F}}>{n.badge}</span>}
            </button>
          );
        })}
        <div style={{height:1,background:"rgba(255,255,255,0.5)",margin:"12px 0"}}/>
        <button onMouseEnter={()=>setHov("set")} onMouseLeave={()=>setHov(null)} style={{width:"100%",padding:"9px 10px",borderRadius:8,border:"1px solid transparent",cursor:"pointer",background:hov==="set"?"rgba(255,255,255,0.3)":"transparent",display:"flex",alignItems:"center",gap:8,transition:"background 0.15s"}}>
          <Settings size={14} style={{color:C.s500,flexShrink:0}}/><span style={{fontSize:13,color:C.s700,fontFamily:F}}>Settings</span>
        </button>
      </div>
      <div style={{borderTop:"1px solid rgba(255,255,255,0.5)",padding:"12px 14px"}}>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <div style={{width:28,height:28,borderRadius:"50%",background:C.violet600,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
            <span style={{fontSize:11,color:"#FFFFFF",fontWeight:600,fontFamily:F}}>HR</span>
          </div>
          <div>
            <div style={{fontSize:13,color:C.s950,fontWeight:500,fontFamily:F}}>Hemanth R.</div>
            <div style={{fontSize:11,color:C.s500,fontFamily:F}}>AI Engineer · Unloq</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// MAIN APP
// ════════════════════════════════════════════════════════════════════════════
const LABELS={kb:"AI Knowledge Sources",dashboard:"Dashboard Overview",signal1:"Signal 1: UK Revenue",signal2:"Signal 2: EBITDA / Interest Cover",ask:"Ask the AI",forecast:"Predictive Engine",ledger:"Impact Ledger",capability:"What Unloq Enables"};

export default function BeeswiftDemo(){
  const [sec,setSec]=useState("kb");
  const [kbDone,setKbDone]=useState(false);
  const [dashExpanded,setDashExpanded]=useState(false);
  const handleKBComplete=()=>{setKbDone(true);setSec("dashboard");setDashExpanded(true)};
  return(
    <div style={{fontFamily:F,height:"100vh",display:"flex",flexDirection:"column",overflow:"hidden",background:BG,position:"relative"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        @keyframes fadeUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
        @keyframes signalPulse{0%,100%{box-shadow:0 4px 30px rgba(0,0,0,0.04)}50%{box-shadow:0 4px 30px rgba(0,0,0,0.04),0 0 0 3px rgba(220,38,38,0.2)}}
        @keyframes spin{to{transform:rotate(360deg)}}
        ::-webkit-scrollbar{width:4px}
        ::-webkit-scrollbar-thumb{background:rgba(203,213,225,0.6);border-radius:2px}
      `}</style>
      <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:0,overflow:"hidden"}}>
        <div style={{position:"absolute",top:"8%",left:"12%",width:650,height:650,borderRadius:"50%",background:"radial-gradient(circle,rgba(23,41,73,0.08) 0%,transparent 70%)",filter:"blur(40px)"}}/>
        <div style={{position:"absolute",bottom:"18%",right:"8%",width:580,height:580,borderRadius:"50%",background:"radial-gradient(circle,rgba(234,88,12,0.06) 0%,transparent 70%)",filter:"blur(50px)"}}/>
        <div style={{position:"absolute",top:"55%",left:"40%",width:500,height:500,borderRadius:"50%",background:"radial-gradient(circle,rgba(13,148,136,0.06) 0%,transparent 70%)",filter:"blur(40px)"}}/>
      </div>
      <div style={{display:"flex",flex:1,overflow:"hidden",position:"relative",zIndex:1}}>
        <Nav sec={sec} setSec={setSec} kbDone={kbDone} dashExpanded={dashExpanded} setDashExpanded={setDashExpanded}/>
        <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden",minWidth:0}}>
          <div style={{height:44,...GL.light,borderBottom:"1px solid rgba(255,255,255,0.5)",display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 24px",flexShrink:0}}>
            <div style={{display:"flex",alignItems:"center",gap:6}}>
              <span style={{fontSize:14,color:C.s500,fontFamily:F}}>Beeswift</span>
              <span style={{color:C.s300,fontSize:14}}>›</span>
              <span style={{fontSize:14,color:C.s500,fontFamily:F}}>Decision Intelligence</span>
              <span style={{color:C.s300,fontSize:14}}>›</span>
              <span style={{fontSize:14,color:C.s950,fontWeight:500,fontFamily:F}}>{LABELS[sec]}</span>
            </div>
            <div style={{display:"inline-flex",alignItems:"center",gap:6,fontSize:12,color:C.s700,...GL.card,padding:"5px 12px",borderRadius:6,fontFamily:F}}>
              <span style={{width:6,height:6,borderRadius:"50%",background:C.green600,display:"inline-block"}}/>
              Q1 FY26 data ingested · 1 April 2026
            </div>
          </div>
          <div key={sec} style={{flex:1,overflow:"auto",padding:"24px 28px 80px",animation:"fadeUp 0.3s ease both"}}>
            {sec==="kb"&&<KBFlow onComplete={handleKBComplete}/>}
            {sec==="dashboard"&&<Dashboard setSec={setSec}/>}
            {sec==="signal1"&&<SignalDeepDive sig={S1} setSec={setSec}/>}
            {sec==="signal2"&&<SignalDeepDive sig={S2} setSec={setSec}/>}
            {sec==="ask"&&<AskAI/>}
            {sec==="forecast"&&<Forecast/>}
            {sec==="ledger"&&<ImpactLedger/>}
            {sec==="capability"&&<Capability/>}
          </div>
          <div style={{...GL.light,borderTop:"1px solid rgba(255,255,255,0.5)",padding:"8px 24px",display:"flex",alignItems:"center",justifyContent:"space-between",flexShrink:0}}>
            <span style={{fontSize:11,color:C.s500,fontFamily:F}}>Beeswift Q1 FY26 · Synthetic data for illustrative purposes only · FY24 baselines from Companies House + Strategic Diligence (17 Apr 2026)</span>
            <span style={{fontSize:11,color:C.s500,fontFamily:F}}>Unloq Solutions · Decision Intelligence Platform</span>
          </div>
        </div>
      </div>
    </div>
  );
}
