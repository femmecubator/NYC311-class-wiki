---
source: "RESEARCH: 311 NYC Chatbot by SS"
drive_id: 1sUIkWhJcTlou1YsOMgEulXf6WRRQZM6ekNtj786dIYY
drive_modified: 2026-12-10
tab: "Dialogue Flow & Workflow"
converted: 2026-12-10
status: Staged (unreviewed)
---

> Staged copy of a Google Doc for the Google Docs to Notion migration. Text is as exported from Drive, with export noise cleaned (see `assets/README.md`). Not reviewed by the doc owner.
> Source issues are listed in `docs/research/desk-research.md` (Reviewer assessment); they are not corrected here.

**Dialogue Flow Example**

1.  **Conversation Design/Dialogue Flows**

This section maps how the bot navigates multi-turn conversations from intent recognition through resolution or escalation. Each flow is a state diagram showing decision points, data collection steps, fallback triggers, and escalation paths.

**Example Flow: Report a Pothole (Simple Linear)**

This is a straightforward transactional flow with structured data collection. The user reports an issue, the bot collects location and details, then creates a service request.

| **START: User Intent Detected**  |
| :-: |

**↓**

| **Intent: report_pothole**  |
| :-: |

User: "There's a huge pothole on my street"

**↓**

| **Bot Acknowledges**  |
| :-: |

Bot: "Service request type identified: POTHOLE/STREET DAMAGE. Assigned agency: NYC DOT. To submit your report, I need…"

**↓**

| **Collect Required Data: Location**  |
| :-: |

Bot: "What's the exact address or nearest intersection?"

**↓**

| **\\\<Location provided?\\\>** |
| :-: |

**YES** → Countine | **NO** → Fallback (see §3)

**↓**

| **Validate & Confirm Location**  |
| :-: |

Bot: "So that's the corner of 5th Ave and 23rd St in Manhattan, correct?"

**↓**

| **Collect Optional Details: Size**  |
| :-: |

Bot: "To complete your report, I'll need an email or phone number"

**↓**

| **Collect Contact Info (for SR\\\# updates)** |
| :-: |

Bot: "To complete your report, I'll need an email or phone number"

**↓**

| **\\\<Users provides contact?\\\>** |
| :-: |

**YES** → Submit report | **NO** → Submit anonymously

**↓**

| **Submit to 311 Backend → Generate SR\\\#** |
| :-: |

API Call: POST/311/service-requests {type: pothole, location:{...}, contact:{...}}

**↓**

| **\\\<API call successful?\\\>** |
| :-: |

**YES** → Submit report | **NO** → Submit anonymously

**↓**

| **Confirmation & Next Steps**   |
| :-: |

Bot: "Your pothole report has been submitted! SR\#: SR-123456789 Agency: DOT Expected response: within 30 days. You'll receive updates at [email]"

**↓**

| **END: Offer additional help or close**  |
| :-: |

Bot: "Is there anything else I can help you with today?"

**Escalation Path (Any Point in Flow)**

At any stage, if the user types 'HUMAN', expresses frustration, or the bot's confidence drops below the threshold, the flow diverts to escalation:

| **User: 'I want to speak to a person'** |
| :-: |

↓

| **Escalation Triggered**  |
| :-: |

↓

| **Bot: "Transferring to human agent queue… A summary of our conversation will be shared with the agent."** |
| :-: |

↓

| **Handoff to 311 Call Center (with conversation context)**  |
| :-: |

1.  **Utterance & Intent Library**

This library maps sample user utterances to intents. Critical for NLU training. Each intent should have 15-30 diverse utterances covering different phrasings, formality levels, and misspellings.

**Core Intents**

| **Intent**  | **Sample Utterances**  |
| :-: | :-: |
| report_pothole  | \\\*There’s a huge pothole on my street \\\*I want to report a pothole \\\*Big hole in the road on 5th Ave \\\*The street has a massive hole \\\*Road damage near my house \\\*Report street damage \\\*Pothole at the corner of [location]  |
| report_noise  | \\\*It’s really loud \\\*My neighbor is too noisy \\\*Noise complaint \\\*Construction noise at night \\\*Loud music from upstairs \\\*Dog barking won’t stop \\\*Report loud party  |
| report_no_heat | \\\*No heat in my apartment \\\*It’s freezing in here \\\*My heat is not working \\\*No hot water \\\*Landlord won’t fix the heat \\\*Building has no heat \\\*Cold apartment  |
| check_status | \\\*Check my service request \\\*What's the status of my complaint? \\\*Track my 311 request \\\*Where is my SR number? \\\*Has my pothole been fixed? \\\*Update on my complaint \\\*SR-123456789 status  |
| escalate_human  | \\\*I want to speak to a person \\\*Talk to a human \\\*Get me a real agent \\\*This isn’t helping \\\*I need to talk to someone \\\*Agent \\\*Human \\\*Representative  |
| emergency  | \\\*Fire \\\*Help \\\*Emergency \\\*Someone is hurt \\\*I need police \\\*Ambulance \\\*Danger \\\*Call 911 Any emergency keyword triggers immediate 911 routing  |

1.  **Error Handling & Fallback Strategy**

This section defines how the bot responds to failures: low confidence NLU, misunderstood intents, API errors, and ambiguous input. Voice interfaces have unique constraints — users cannot click to retry, so clarity and auditory cues are critical.

**Low Confidence/Didn't Understand**

Triggered when: NLU confidence \< 60% or no intent matched

| **Bot: Low Confidence Detected**  |
| :-: |

↓

| **Fallback Response** |
| :-: |

Bot: \\ "I didn't quite catch that. Are you trying to: 1) Report an issue 2) Check a service request 3) Get city information 4) Speak to a human agent"

↓

| **\\\<User provides valid response?\\\>** |
| :-: |

**YES** → Route to intent | **NO** (2nd failure) → Escalate to human

**API Failure (Backend Down/Timeout)**

Triggered when: 311 backend API returns 500 error or timeout

| **API Call Fails**  |
| :-: |

↓

| **Error Handling**  |
| :-: |

Bot: "I apologize – I'm experiencing a technical issue and couldn't submit your report. Your information is saved. You can: Call 311 to complete your report. Visit [portal.311.nyc.gov](http://portal.311.nyc.gov). Try again in a few minutes. Would you like me to text you a reminder?"

**Disambiguation (Ambiguous Intent)**

Triggered when: User input could match multiple intents (e.g., 'noise' could be construction, neighbour, vehicle, etc.)

| **Ambiguous Input: 'It's really loud'** |
| :-: |

↓

| **Disambiguation Prompt**  |
| :-: |

Bot: "I can help with noise complaints. To file the right report, can you tell me more? Is it: 1) Construction noise 2) Neighbour/residential noise 3) Commercial (bar, restaurant) 4) Vehicle/car alarm 5) Something else"

**Voice-Specific Constraints**

Voice interfaces cannot display clickable buttons or links. All fallbacks must be auditory and offer numbered choices the user can speak.

  - Always offer numbered options: 'Say 1 for report an issue, 2 for check status'
  - Repeat key information: SR numbers, phone numbers, addresses should be spoken twice
  - Confirm understanding: 'I heard you say [location] – is that correct?'
  - No visual cues: Do not say 'click here' or 'see the link' – provide phone numbers or simple voice commands
  - Timeout handling: If user is silent for 8 seconds, prompt: 'Are you still there? Say repeat to hear this again'

**Escalation Triggers (Summary)**

The bot escalates to a human agent when:

  - User explicitly requests ('HUMAN', 'agent', 'speaker to someone')
  - Low confidence on 2 consecutive turns
  - API failure that blocks task completion
  - User expresses strong frustration or anger (detected via sentiment analysis)
  - Legal/regulatory question beyond bot scope
  - Emergency keyword detected (routes to 911, not agent)

**Template Notes**

This document is structured as a reusable template. To adapt it for another civic service chatbot:

  - Replace 'pothole' with the target issue (e.g., 'missed trash pickup', 'park maintenance')
  - Update intents and utterances to match the new domain
  - Adjust agency names (DOT → relevant department)
  - Modify expected response times based on agency SLAs
  - Review escalation paths → some services may require different human handoff protocols
