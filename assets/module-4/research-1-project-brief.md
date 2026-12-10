---
source: "RESEARCH: 311 NYC Chatbot by SS"
drive_id: 1sUIkWhJcTlou1YsOMgEulXf6WRRQZM6ekNtj786dIYY
drive_modified: 2026-12-10
tab: "Project Brief"
converted: 2026-12-10
status: Staged (unreviewed)
---

> Staged copy of a Google Doc for the Google Docs to Notion migration. Text is as exported from Drive, with export noise cleaned (see `assets/README.md`). Not reviewed by the doc owner.
> Source issues are listed in `docs/research/desk-research.md` (Reviewer assessment); they are not corrected here.

**NYC 311: AI Chatbot Project**

**Project Brief**

**Executive Summary**

NYC's previous MyCity chatbot ($600K, 2023-26) was shut down after providing illegal advice to small business owners. This brief outlines how to build a trustworthy, legally compliant 311 chatbot that genuinely serves residents while avoiding the fatal flaws that doomed its predecessor.

1.  **THE PROBLEM & OPPORTUNITY**

1.  **Why 311 Needs AI**

  - Call volume overload created long wait times for millions of residents annually
  - Limited overnight staffing reduces accessibility for non-traditional work schedules
  - Language barriers persist despite 200+ languages spoken across NYC
  - High operational costs strain the city budget while demand continues to grow

1.  **What the Chatbot Offers**

  - Incident Reporting: Potholes, noise, sanitation, housing violations with photos and GPS

  - Information & Guidance: City services, regulations, schedules, tenant/business rights
  - Request Tracking: Real-time status updates on existing service requests
  - Crisis Support: Empathetic routing to the homeless services, domestic violence help, and mental health resources

1.  **Success Targets**

30% call center reduction ⋅ \<3 min completion time ⋅ 85%+ satisfaction ⋅ 200+ languages ⋅ 24/7 availability

1.  **WHY THE PREVIOUS CHATBOT FAILED**

**Fatal Flaw: Illegal Advice**

1.  **The MyCity chatbot gave advice that violated NYC law:**

  - Told employers they could take workers' tips (illegal wage theft)
  - Said businesses could operate cashless (banned by 2020 NYC law)
  - Could recite laws correctly but consistently misinterpreted their meaning

1.  **Root Cause**

  - No verification system to check responses against authoritative legal sources
  - Inadequate testing — no adversarial probing or legal expert review before launch
  - No governance framework — unclear who was accountable for harmful advice
  - Limited scope with poor integration into city systems
  - No continuous monitoring to catch errors after deployment

1.   **HOW TO BUILD IT RIGHT**

1.  **Technical Architecture**

| **Component**  | **Implementation**  |
| :-: | :-: |
| RAG System  | Retrieval-Augmented Generation pulls from a verified knowledge base of NYC laws/policies before responding. Auto-updates when laws change.  |
| Verification | Confidence scoring on all responses. Low scores trigger disclaimers or human review. Contradiction detection flags responses that conflict with known laws.  |
| Templates | Pre-validated response templates for legal queries (reviewed by city attorneys) and service requests (standardized data collection).  |
| Integration | Direct API connections to 311 baskend, departmental databases (DOT, DSNY, HPD), and NYC Open Data for real-time accuracy.  |

1.  **Governance & Accountability**

  - AI Ethics Board: City attorneys, subject experts, tech specialists, community representatives
  - Continuous Monitoring: Daily automated review, weekly human audits, monthly legal compliance checks
  - Clear Escalation: Always offer a human agent option; auto-escalate emergencies and complex cases
  - Quarterly Public Reporting: Transparent disclosure of performance metrics and errors

1.  **User Experience Safeguards**

  - Clear AI disclosure and limitations (not a substitute for legal advice)
  - Source citations for all factual claims (link to specific law or policy)
  - Visible confidence indicators when the system is uncertain
  - Empathetic tone calibration based on context (crisis vs. transaction vs. information)
  - Prominent 'Report an Error' button with a feedback loop to improve responses

1.  **Testing & Deployment Strategy**
    1.  ****Pre-Launch:** Adversarial testing to probe for bad advice ⋅ Legal expert review ⋅  User testing with diverse communities**
    2.  ****Phased Rollout:** (1) Internal beta with city employees → (2) Limited public beta (1000 volunteers) → (3) Geographic expansion with monitoring → (4) Full citywide launch only after proven accuracy**

1.  **TIMELINE & SUCCESS METRICS (based on ideal situation and can differ)**

1.  **16-Month Implementation Plan**
    1.  ****Month 1-3:** Planning & requirements**
    2.  ****Months 4-6:** Development & knowledge base**
    3.  ****Months 7-8:** Testing & legal review**
    4.  ****Month 9:** Internal beta**
    5.  ****Months 10-11:** Public data**
    6.  ****Month 12:** Evaluation & refinement**
    7.  ****Months 13-15:** Phased rollout**
    8.  ****Month 16+:** Full launch & continuous improvement**
2.  **Non-Negotiable Success Criteria**

  - 99.9%+ accuracy for legal/regulatory responses (verified through audits)
  - Zero instances of advice that violates NYC law
  - 85%+ user satisfaction rating
  - 30% reduction in call center volume
  - Average completion time under 3 minutes

**Conclusion**  **

**

The MyCity failure proved that deploying AI without rigorous safeguards can cause real harm and erode public trust.

However, the vision remains valid: a properly built chatbot can improve service delivery, increase accessibility, and reduce costs. Success requires prioritizing accuracy over speed, transparency over convenience, and accountability over automation. By implementing comprehensive verification systems, strong governance, and phased testing, NYC can build a chatbot that residents actually trust – turning a $600K failure into a genuine public service improvement.

*The question is not whether AI can help – it's whether we will build it responsibly.*

**References:**

<https://civictechie.github.io/nyc-311-chat-assistant.html>

<https://portal.311.nyc.gov/>

<https://futurism.com/artificial-intelligence/ai-chatbot-mamdani>

<https://mycity.nyc.gov/s/?language=en_US&LanguageCode=en_US>
