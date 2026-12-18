import { Ph } from "@/components/ui";

export const thesisCards = [
  ["I.", "Real, tangible value", "Gold has been a store of value for thousands of years. You participate in production of the physical metal, not paper exposure or a token."],
  ["II.", "Fragmented market", "Much of Pakistan's gold activity is small-scale and informal. Operators with proper licensing, processing and governance hold a clear structural advantage."],
  ["III.", "Ethical by design", "Capital is deployed through profit-and-loss sharing, with no interest-based instruments. Partners share in real production outcomes."],
];

export const approach: [string, string][] = [
  ["Geological evidence before capital", "Sampling and assay results come before any deployment decision."],
  ["Unit economics, modelled conservatively", "Recovery grade, fuel, labour, royalties and equipment, each costed under downside scenarios."],
  ["Licensing verified at source", "Lease and exploration rights confirmed directly with the provincial Mines & Minerals authority."],
  ["Staged deployment", "Capital is released in milestones tied to verified production, never in one lump sum."],
  ["Radical transparency", "Operations are filmed and published publicly, so investors can see the work for themselves."],
];

export const steps = [
  ["Exploration", "Site survey, sampling and assay to establish grade and reserves."],
  ["Licensing", "Exploration licence or mining lease, with royalty, land and environmental compliance."],
  ["Extraction", "Mechanised operation with documented daily throughput and safety protocols."],
  ["Processing", "Recovery and refining with chain-of-custody records from site to scale."],
  ["Distribution", "Sale at market rates. Proceeds go through the partnership account under the agreed ratio."],
];

export const governance: [string, React.ReactNode][] = [
  ["Licensing", <>Mining lease / exploration licence no. <Ph>[number]</Ph>, issued by <Ph>[Provincial Mines &amp; Minerals Dept.]</Ph>. Copies available under NDA.</>],
  ["Corporate entity", <><Ph>[Company name]</Ph>, registered with SECP, registration no. <Ph>[number]</Ph>.</>],
  ["Independent audit", <>Annual financial statements audited by <Ph>[audit firm]</Ph>.</>],
  ["Shariah oversight", <>Structure reviewed by <Ph>[Shariah advisor / board]</Ph>.</>],
  ["Segregated accounts", "Investor capital is held in a dedicated partnership account, separate from operating funds."],
  ["KYC & AML", "Every partner is verified. We decline capital whose source cannot be documented."],
];

export const media = [
  ["YouTube", "Weekly Documentaries", "Long-form films on Pakistan's gold mining sites, operations, licensing and economics.", "Watch the channel →", "https://www.youtube.com/@ninjamolvi"],
  ["TikTok", "Field Briefings", "Short explainers: how licensing works, what a mine needs to recover to make a profit, and more.", "View briefings →", "https://www.tiktok.com/@ninja.molvi"],
  ["Instagram", "On-Site Updates", "Photos and reels from the ground: progress, people and production milestones.", "Follow updates →", "https://www.instagram.com/ninjamolvi"],
];

export const risks = [
  "Capital is at risk. Returns are not guaranteed.",
  "Actual gold recovery may differ from survey estimates.",
  "Gold prices and exchange rates can move sharply.",
  "Changes to licences, royalties or regulations.",
  "Equipment failure, fuel and input-cost inflation.",
  "Weather, flooding and seasonal access limits.",
  "Security and site-access conditions.",
  "Limited liquidity: early exit may not be possible.",
  "Environmental and community obligations.",
  "Past performance does not indicate future results.",
];

export const faqs: [string, React.ReactNode][] = [
  ["Is the return fixed or guaranteed?", "No. Under a profit-and-loss sharing structure, returns depend on actual production and sale prices. Be cautious of any gold-mining scheme that promises fixed monthly returns."],
  ["Can I visit the mining site?", "Yes. Prospective Principal and Strategic Partners can arrange an escorted site visit after initial due diligence, subject to security and seasonal conditions."],
  ["How is my capital protected from misuse?", "Capital is held in a segregated partnership account, released against agreed milestones, and covered by an independent annual audit. Investors receive monthly production and expense reports."],
  ["Can overseas Pakistanis and foreign investors participate?", <>Yes, subject to KYC, source-of-funds verification and applicable Pakistani regulations on inward remittance. <Ph>[Confirm the eligible jurisdictions with your legal counsel.]</Ph></>],
  ["How do I exit?", <>Exit terms, including the lock-in period and any secondary transfer between partners, are set out in the partnership agreement. <Ph>[Describe your exit mechanism.]</Ph></>],
  ["What documents will I receive before investing?", "An investor deck, site geology summary, licence copies (under NDA), financial model, draft partnership agreement and the most recent audited statements."],
];

export const tiers = [
  { eyebrow: "Tier I", title: "Associate Partner", amt: "[Min. amount]", desc: "For individual investors entering the sector.", feat: false,
    items: [<>Pooled participation in <Ph>[block name]</Ph></>, "Monthly production & financial report", "Access to weekly site documentation", <>Profit-share ratio: <Ph>[X : Y]</Ph></>],
    cta: { label: "Start as Associate", href: "#contact", cls: "btn btn-ghost" } },
  { eyebrow: "Tier II", title: "Principal Partner", amt: "[Min. amount]", desc: "For high-net-worth investors and family offices.", feat: true,
    items: ["Allocation to a specific operating site", "Quarterly investor call with management", "Annual escorted site visit", <>Profit-share ratio: <Ph>[X : Y]</Ph></>],
    cta: { label: "Reserve My Allocation →", href: "#contact", cls: "btn btn-gold" } },
  { eyebrow: "Tier III", title: "Strategic Partner", amt: "[By arrangement]", desc: "For institutions and joint-venture capital.", feat: false,
    items: ["Dedicated block or JV structure", "Board / advisory representation", "Custom reporting & audit rights", <>Terms: <Ph>[negotiated]</Ph></>],
    cta: { label: "Book a Private Briefing", href: null, cls: "btn btn-ghost" } },
];
