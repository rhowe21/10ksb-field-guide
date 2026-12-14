/* ------------------------------------------------------------------
   10KSB Field Guide — module content
   Written from one scholar's class notes (Cohort 28, Spring 2024),
   rewritten as general study material. Not official program material.

   Each module has:
     lessons   the 3–5 things to remember (shown first)
     sections  the detail behind the lessons
     apply     prompts that feed the growth plan (ids are storage keys: don't rename)
     terms     flashcards
     quiz      at least 3 questions, each with a "why" tied to a lesson
   Run `node scripts/check.mjs` after editing. It checks all of the above
   and rebuilds llms.txt.
------------------------------------------------------------------- */

window.GUIDE = {
  modules: [
    {
      id: "orientation",
      num: "00",
      kind: "Kickoff",
      title: "Orientation",
      subtitle: "The growth plan is the whole game",
      color: "#1f4d3a",
      bigIdea: "Your growth plan is the number one deliverable.",
      lessons: [
        "Every module ends with work on your own business. Those pieces add up to one written growth plan and a short pitch of it.",
        "Add to the plan a little every week. Don't cram it at the end.",
        "The plan does three jobs: roadmap (where you're going), guide (how you'll get there) and accountability (whether you did it).",
        "Keep planning as a routine after you graduate. The habit is worth more than the document."
      ],
      sections: [],
      apply: [
        { id: "orient-why", q: "Why are you doing this program? What would make it a success for you?" },
        { id: "orient-routine", q: "When each week will you sit down to work on your growth plan?" }
      ],
      terms: [
        ["Growth plan", "The program's main deliverable: a written plan for the next stage of your business, built one module at a time."]
      ],
      quiz: [
        { q: "What is the number one deliverable of the program?", a: ["A pitch deck", "A loan application", "The growth plan", "A marketing campaign"], c: 2, why: "Everything in the program feeds the written growth plan." },
        { q: "What's the best way to build the growth plan?", a: ["Add to it a little every week", "Write it all in the final week", "Hire a consultant to write it", "Copy a template"], c: 0, why: "Small weekly progress beats cramming, and it builds the planning habit." },
        { q: "Which is NOT one of the three jobs a growth plan does?", a: ["Roadmap", "Guide", "Accountability", "Loan guarantee"], c: 3, why: "The plan is a roadmap, a guide and a source of accountability." }
      ],
      tools: []
    },

    {
      id: "m1",
      num: "01",
      kind: "Module 1",
      title: "You and Your Business",
      subtitle: "Why you exist and where you're headed",
      color: "#2e5e8c",
      bigIdea: "Sometimes the best way to serve your community is to build a business that makes money, then give back to the causes you care about.",
      lessons: [
        "Social value and profit can grow together. Values you state in public attract the customers and employees who share them.",
        "Start with the exit: where do you want to go, how will you get there, and what does arriving look like?",
        "Know exactly what you want to sell, and focus the business on it.",
        "Government contracts are a growth channel. Winning them takes a capability statement, certifications and homework on past bids."
      ],
      sections: [
        { h: "Ways to create social value", points: [
          "Buy from diverse-owned vendors.",
          "Hold regular service days.",
          "Give your expertise to another small business."
        ]},
        { h: "Public-sector contracting playbook", points: [
          "Write a one-page capability statement that shows past performance.",
          "Get certified where you qualify (for example MBE, SBE, HUBZone) and register your commodity codes.",
          "Find opportunities on SAM.gov and on local agencies' procurement pages. Research past federal awards in FPDS.",
          "Read past bids to see budgets. It's the best way to judge pricing.",
          "Know your own costs before you bid.",
          "Go to pre-proposal meetings and meet the buyers. They know each other.",
          "After a loss, ask for a debrief."
        ]}
      ],
      apply: [
        { id: "m1-social", q: "What do you do now for social good, and why? What could you add?" },
        { id: "m1-exit", q: "Exit: where do you want to go, how will you get there, and what does arriving look like?" },
        { id: "m1-opp", q: "Finish the sentence: 'The opportunity to build my future growth is…'" }
      ],
      terms: [
        ["Capability statement", "A one-page summary of what you do, your certifications, codes and past performance, written for buyers."],
        ["SAM.gov", "The U.S. government's system for registering as a vendor and finding contract opportunities."],
        ["FPDS", "The Federal Procurement Data System, a searchable database of past federal contract awards."],
        ["Exit strategy", "Your plan for how you'll eventually leave the business (sell, pass it on, wind it down) and what that looks like."]
      ],
      quiz: [
        { q: "Which three questions frame an exit strategy?", a: ["Who, what, when", "Price, product, place", "Revenue, cost, profit", "Where to go, how to get there, what arrival looks like"], c: 3, why: "Start with the end: destination, route and what arriving looks like." },
        { q: "What's a good way to judge pricing on a public bid?", a: ["Look at past bids and their budgets", "Guess high and negotiate down", "Match the lowest competitor", "Ask the buyer to name a price"], c: 0, why: "Past awards are public, so you can see what buyers have paid." },
        { q: "What belongs on a capability statement?", a: ["Your full financials", "Five years of tax returns", "Past performance, on one page", "Your personal résumé"], c: 2, why: "Buyers want one page: what you do, your certifications and proof you've done it." },
        { q: "You lose a government bid. What should you do next?", a: ["Lower your price next time", "Ask for a debrief", "Stop bidding with that agency", "File a protest"], c: 1, why: "A debrief tells you why you lost, which improves the next bid." }
      ],
      tools: []
    },

    {
      id: "m2",
      num: "02",
      kind: "Module 2",
      title: "Growth & Opportunities",
      subtitle: "Management, Market, Money",
      color: "#b0592a",
      bigIdea: "Creating value is solving problems.",
      lessons: [
        "Three factors make growth possible or block it: Management, Market and Money. The weakest one sets your limit.",
        "An opportunity statement names the growth you'll pursue. Build it from 2–3 trends, the customer problem you solve and the size of the market.",
        "Pressure-test the statement before you commit: ask AI and your team to find the problems with it.",
        "You have blind spots. A shared log of daily friction makes them visible."
      ],
      sections: [
        { h: "The three growth factors", points: [
          "Management: do you have the people, leadership and systems to grow?",
          "Market: is there real, reachable demand for what you sell?",
          "Money: can you fund the growth, and will it pay off?"
        ]},
        { h: "Writing the opportunity statement", points: [
          "Name 2–3 trends that affect your business, such as technology, globalization or how each generation uses media.",
          "State the problem you solve for your customer and how your solution changes things for them.",
          "Size the market with free sources such as SBA data.",
          "Be honest about what you really want to build."
        ]},
        { h: "Pressure-test it with AI", points: [
          "Prompt 1: 'You are a business growth strategist. My opportunity statement is: [statement]. Identify 3 problems with it.'",
          "Prompt 2: 'You are an expert copywriter. Rewrite this statement in 10 words or less.'",
          "Take the results to office hours."
        ]},
        { h: "Find your blind spots", points: [
          "Keep a 'made my day difficult' log: a shared sheet where the team records friction as it happens.",
          "Let your team challenge your assumptions.",
          "Cleaner internal processes make the product and the customer experience better."
        ]}
      ],
      apply: [
        { id: "m2-trends", q: "Which 2–3 trends affect your business most?" },
        { id: "m2-problem", q: "What problem do you solve for your customer, and how does your solution change things for them?" },
        { id: "m2-opp", q: "Draft your opportunity statement (then cut it to 10 words)." }
      ],
      terms: [
        ["Three growth factors", "Management, Market, Money: the three things that make growth possible or block it."],
        ["Opportunity statement", "A short statement of the growth opportunity you will pursue and why it's real."],
        ["Blind spot", "Something hurting your business that you can't see from where you sit. Find them by asking your team and logging friction."]
      ],
      quiz: [
        { q: "What are the three growth factors?", a: ["People, Product, Price", "Sales, Service, Systems", "Management, Market, Money", "Vision, Mission, Values"], c: 2, why: "Growth needs the people and systems, real demand, and the funding." },
        { q: "According to Module 2, creating value means…", a: ["Solving problems", "Raising prices", "Hiring more people", "Going viral"], c: 0, why: "Customers pay for a problem solved." },
        { q: "What goes into an opportunity statement?", a: ["Your org chart and job titles", "Trends, the customer problem you solve and the market size", "Last year's tax return", "A list of competitors' prices"], c: 1, why: "The statement has to show the opportunity is real: a trend, a problem and a market." },
        { q: "What is a 'made my day difficult' log for?", a: ["Tracking employee complaints for HR", "Recording customer refunds", "Logging overtime hours", "Finding blind spots by recording friction as it happens"], c: 3, why: "You can't see every problem from where you sit, so the team records them." }
      ],
      tools: ["growth"]
    },

    {
      id: "fsw",
      num: "02½",
      kind: "Workshop",
      title: "Financial Statements Workshop",
      subtitle: "Financials are the scoreboard. You are the coach.",
      color: "#1f4d3a",
      bigIdea: "If cash is king, cash flow is queen, and you protect the queen at all times.",
      lessons: [
        "Financial statements are lagging metrics: they show what already happened. Compare several periods to find patterns, then forecast from them.",
        "Read the P&L from the top. Revenue is a promise, cost of sales is what delivering it costs, and gross profit is the first money that's yours.",
        "Manage with four numbers: baseline, goal, actual and variance. Every unusual variance needs an explanation and an action.",
        "Know your cash position. $1 in for every $1 out is alive, more is healthy, less is dying. Set a zero point and decide now what you'll do when you hit it.",
        "Price every job to cover its share of overhead, and know your break-even."
      ],
      sections: [
        { h: "The P&L in plain English", points: [
          "Revenue: not your money yet. It's a promise.",
          "COGS / cost of sales: what it costs to deliver that promise. In a services business, it's the labor that delivers the work.",
          "Gross profit: this is your money.",
          "Operating expenses (overhead): the bills you pay no matter what you sell.",
          "Operating income / EBITDA: what you made before interest, taxes and accounting adjustments.",
          "Net profit: what's left."
        ]},
        { h: "Managing by the numbers", points: [
          "% change = (new − old) ÷ old.",
          "Compare costs as a % of sales, not in dollars. A common-size statement divides every line by revenue.",
          "Watch for scope creep and expense creep: insurance, rent, utilities and cleaning costs that rise quietly."
        ]},
        { h: "Cash flow", points: [
          "Healthy is more than 1:1, ideally $2 in for every $1 out.",
          "Get healthier by collecting faster and paying slower.",
          "Call the people who owe you. Check in with clients who are current, too: 'Did we do a good job? You can pay online by card.'",
          "Zero point: the balance you treat as $0. For example, cash on hand minus three payrolls."
        ]},
        { h: "Budgeting and forecasting", points: [
          "Base next year's budget on last year's actuals.",
          "Estimate expenses high and income low.",
          "For every forecast, show how you calculated it and why.",
          "Use a line of credit in cycles: draw it down, pay it back.",
          "Honor the budget you set, even when the item goes on sale."
        ]},
        { h: "Pricing, overhead and break-even", points: [
          "Overhead absorption: build overhead into every price so profit never pays for it.",
          "Example: $500 labor + $500 materials = $1,000 cost; × 1.33 markup = $1,330 price.",
          "In a services business your people's hours are the inventory. Wrap rates help price them.",
          "When a client says the price is too high, the problem is value. Reinforce the value.",
          "Bidding a job holds your margin. Buying a job gives up margin to win it.",
          "Know your break-even monthly, quarterly and annually."
        ]},
        { h: "Seasonality", points: [
          "Put January–December side by side for the last 3–5 years.",
          "Mark each year's lowest month red and highest month green.",
          "Plan cash around the pattern."
        ]}
      ],
      apply: [
        { id: "fsw-pulse", q: "Is your business alive, healthy or dying right now? What's your ratio of cash in to cash out?" },
        { id: "fsw-zero", q: "What is your zero point, and what will you do when you reach it?" },
        { id: "fsw-creep", q: "Where is scope creep or expense creep hiding in your business?" }
      ],
      terms: [
        ["Lagging metric", "A measure of what already happened, such as the income statement, balance sheet or cash flow statement."],
        ["Leading metric", "A forward-looking measure or forecast built from patterns in lagging data."],
        ["Gross profit", "Revenue minus cost of goods or cost of sales. The money that's actually yours."],
        ["EBITDA", "Earnings before interest, taxes, depreciation and amortization. Shows what the operating business earns."],
        ["Common-size statement", "A financial statement with every line shown as a % of revenue."],
        ["Variance", "The difference between the goal and the actual. Every unusual one needs an explanation and an action."],
        ["Zero point", "The cash balance you treat as zero, e.g. cash minus three payrolls."],
        ["Cash vs. accrual", "Cash basis records income when the money arrives. Accrual records it when it's earned (invoiced)."],
        ["Overhead absorption", "Building overhead into each job's price so profit never pays for overhead."],
        ["Break-even", "The point where revenue exactly covers all costs, where you move from red to black."]
      ],
      quiz: [
        { q: "% change is calculated as…", a: ["(old − new) ÷ new", "new ÷ old", "(new − old) ÷ old", "new − old"], c: 2, why: "Divide the change by where you started." },
        { q: "A business bringing in $2 for every $1 going out is…", a: ["Healthy", "Alive", "Dying", "Bankable"], c: 0, why: "1:1 is alive. More than 1:1 is healthy, and 2:1 is the ideal." },
        { q: "The four numbers for managing by the numbers are baseline, goal, actual and…", a: ["Forecast", "Margin", "Budget", "Variance"], c: 3, why: "Variance is the gap between goal and actual. It's what you explain and act on." },
        { q: "A client says your price is too high. The workshop says this is really a…", a: ["Price issue", "Value issue", "Cash issue", "Timing issue"], c: 1, why: "If they saw the value, the price wouldn't be the objection." },
        { q: "When forecasting, you should…", a: ["Estimate income high, expenses low", "Use industry averages only", "Estimate income low, expenses high", "Skip it in year one"], c: 2, why: "Conservative on both sides means surprises are good ones." },
        { q: "What does overhead absorption mean?", a: ["Every price includes its share of overhead", "Overhead is paid from profit", "Cutting overhead to zero", "Charging clients a separate overhead fee"], c: 0, why: "Each job pays for its share of the bills before it counts as profit." }
      ],
      tools: ["pl", "variance", "cash", "zero", "markup", "breakeven", "season"]
    },

    {
      id: "m3",
      num: "03",
      kind: "Module 3",
      title: "Money & Metrics",
      subtitle: "Accounting first, then finance",
      color: "#6b4c9a",
      bigIdea: "Get your accounting right first. Then you can do finance, which is working out what the numbers are telling you.",
      lessons: [
        "Clean books come first. Hire a bookkeeper who knows your industry, then analyze.",
        "Three statements answer three questions: did we make money (income statement), what do we own and owe (balance sheet), and where did the cash go (cash flow).",
        "Growth costs money before it makes money. Expenses can rise faster than revenue, so keep variable expenses in line.",
        "Lenders and owners watch three ratios: leverage, current and quick. Compare yours to industry benchmarks to see where to improve.",
        "When you run scenarios, change one factor at a time. Otherwise you can't tell what caused the result."
      ],
      sections: [
        { h: "The three statements", points: [
          "Income statement (P&L): revenue, costs and profit over a period.",
          "Balance sheet: what you own (assets), what you owe (liabilities) and what's left (equity) at a point in time.",
          "Statement of cash flows: where cash actually came from and went."
        ]},
        { h: "Ratios to know", points: [
          "Leverage = total liabilities ÷ total equity. Aim for under 3.0×.",
          "Current ratio = current assets ÷ current liabilities.",
          "Quick ratio = (current assets − inventory) ÷ current liabilities."
        ]},
        { h: "Projections", points: [
          "Build projections in Excel (the preferred method) or a planning tool like LivePlan.",
          "New companies are expected to run at a loss for a while. It shows up as negative retained earnings."
        ]}
      ],
      apply: [
        { id: "m3-books", q: "How clean and current are your books? Who will keep them that way?" },
        { id: "m3-bench", q: "Pick 2–3 ratios. How do you compare to your industry's benchmarks?" }
      ],
      terms: [
        ["Balance sheet", "A snapshot of assets, liabilities and equity at one point in time. Assets = Liabilities + Equity."],
        ["Leverage ratio", "Total liabilities ÷ total equity. Under 3.0× is the target discussed."],
        ["Current ratio", "Current assets ÷ current liabilities. Can you cover the next 12 months?"],
        ["Quick ratio", "(Current assets − inventory) ÷ current liabilities. A stricter version of the current ratio."],
        ["Retained earnings", "Cumulative profits kept in the business. Negative is normal for young companies."]
      ],
      quiz: [
        { q: "Leverage (liabilities ÷ equity) should generally be under…", a: ["1.0×", "5.0×", "10×", "3.0×"], c: 3, why: "Above 3× you owe much more than you own, which worries lenders." },
        { q: "In scenario planning you should change…", a: ["One factor at a time", "Everything at once", "Only revenue", "Only expenses"], c: 0, why: "Change two things and you can't tell which one moved the result." },
        { q: "The quick ratio leaves out which current asset?", a: ["Cash", "Accounts receivable", "Inventory", "Prepaid expenses"], c: 2, why: "Inventory is the slowest current asset to turn into cash." },
        { q: "Which statement shows what you own and owe at one point in time?", a: ["Income statement", "Balance sheet", "Statement of cash flows", "Budget"], c: 1, why: "The balance sheet is a snapshot: assets = liabilities + equity." }
      ],
      tools: ["ratios"]
    },

    {
      id: "lender",
      num: "03½",
      kind: "Clinic",
      title: "You Are the Lender",
      subtitle: "See your business the way a bank does",
      color: "#8c2e3f",
      bigIdea: "In a service business, your best collateral is your accounts receivable.",
      lessons: [
        "Banks judge every loan on the 5 C's: Character, Capital, Capacity, Collateral and Conditions.",
        "Score yourself the way a lender would, and fix your weakest C before you ask for money.",
        "A service business has little inventory or equipment, so unpaid invoices are its strongest collateral. Clean, current receivables make you more bankable."
      ],
      sections: [
        { h: "The 5 C's of Credit", points: [
          "Character: your track record and credit score. Do you pay what you owe?",
          "Capital: how much of your own money is in the business.",
          "Capacity: can the business's cash flow repay the loan?",
          "Collateral: what secures the loan if things go wrong.",
          "Conditions: the purpose of the loan, the economy and your industry."
        ]}
      ],
      apply: [
        { id: "lender-5c", q: "Score yourself on each of the 5 C's. Which one is weakest, and how will you strengthen it?" }
      ],
      terms: [
        ["5 C's of Credit", "Character, Capital, Capacity, Collateral, Conditions: how lenders evaluate a borrower."],
        ["Capacity", "Whether the business's cash flow can cover the loan payments."],
        ["Accounts receivable (AR)", "Money customers owe you for work you've already invoiced."]
      ],
      quiz: [
        { q: "Which C is most tied to your credit score?", a: ["Capital", "Conditions", "Character", "Collateral"], c: 2, why: "Character is your record of paying what you owe." },
        { q: "For a service business, the best collateral is usually…", a: ["Office furniture", "Accounts receivable", "Inventory", "The owner's car"], c: 1, why: "Invoices customers owe you are the most valuable asset a service firm can pledge." },
        { q: "Capacity asks whether…", a: ["Your cash flow can repay the loan", "You have enough staff", "Your office is big enough", "You've put your own money in"], c: 0, why: "Capacity is about repayment from cash flow. Your own money in the business is Capital." }
      ],
      tools: ["credit"]
    },

    {
      id: "m4",
      num: "04",
      kind: "Module 4",
      title: "You Are the Leader",
      subtitle: "Who you are, where you're going, who's coming",
      color: "#2e5e8c",
      bigIdea: "There is real power in re-recruiting your own team.",
      lessons: [
        "A vision statement is for you and your team. It describes the company five years out as if it has already happened, with numbers, places and people.",
        "A mission statement faces outward: why you exist and who you serve.",
        "Claims like 'most innovative' need proof. Name the awards, clients and milestones that would show the vision came true.",
        "Cut your core values to the few that really drive behavior.",
        "Re-recruit your key people. Take them to lunch and remind them why they chose you."
      ],
      sections: [
        { h: "Five questions behind a vision", points: [
          "What does your company do now, and for whom?",
          "How do you stand out from competitors?",
          "What will the company be in five years? Be specific: size, locations, markets, people, culture.",
          "How will you stand out to talented employees?",
          "How will you get from here to there?"
        ]},
        { h: "Common feedback on vision statements", points: [
          "Is your geography holding you back, or is it a deliberate advantage?",
          "Should you specialize in an industry, a niche or a signature service?",
          "Back subjective words with awards, certifications or metrics, and a PR plan."
        ]},
        { h: "Lead yourself", points: [
          "Write down your roles and strengths.",
          "What have you learned about yourself as a leader?",
          "What metrics would show you're growing as a leader?"
        ]}
      ],
      apply: [
        { id: "m4-five", q: "Five years out: what is your company's size, locations, markets, people and culture?" },
        { id: "m4-vision", q: "Draft your vision statement, written as if it's already true." },
        { id: "m4-rerecruit", q: "Who on your team will you re-recruit this month?" }
      ],
      terms: [
        ["Vision statement", "An internal, specific, future-tense picture of where the company will be."],
        ["Mission statement", "An external statement of why the company exists and who it serves."],
        ["Re-recruiting", "Deliberately re-winning your current team members' commitment, as if hiring them again."]
      ],
      quiz: [
        { q: "A vision statement is mainly for…", a: ["Customers", "Investors only", "Regulators", "You and your team"], c: 3, why: "The vision is internal. The mission is the one that faces outward." },
        { q: "Your vision says 'most innovative.' What does the usual feedback ask for?", a: ["Proof, such as awards or metrics", "A louder adjective", "More adjectives", "A longer statement"], c: 0, why: "Subjective claims need evidence someone could check." },
        { q: "How should a vision statement be written?", a: ["As a list of this year's goals", "In general terms so it never goes out of date", "As if the future has already happened, with specifics", "As a tagline for customers"], c: 2, why: "Specific numbers, places and people make the future concrete enough to rally around." },
        { q: "What does re-recruiting mean?", a: ["Replacing weak performers", "Re-winning the commitment of people already on your team", "Rehiring former employees", "Posting open roles again"], c: 1, why: "Your best people have options. Remind them why they chose you." }
      ],
      tools: []
    },

    {
      id: "m5",
      num: "05",
      kind: "Module 5",
      title: "It's the People",
      subtitle: "Culture, hiring, managing and delegating",
      color: "#b0592a",
      bigIdea: "Culture is defined by the worst behavior the leader is willing to tolerate.",
      lessons: [
        "The organization takes on the personality of whoever is in charge. People do what you do, not what you say.",
        "Hire for fit more than for skill, and treat employees as an investment, not an expense.",
        "You compete for talent on more than salary: purpose, benefits, flexibility and culture.",
        "Delegation has five parts: specific responsibilities, expected results, level of authority, observation and feedback.",
        "About 90% of workplace confusion, conflict and poor performance comes from unclear roles, responsibilities and expected results."
      ],
      sections: [
        { h: "Hiring in a tight market", points: [
          "People want careers with purpose. Say what yours is.",
          "Ask interview questions that bring out a candidate's values.",
          "Decide which roles really need experience and which you could train for.",
          "Look for new platforms and untapped pools of talent.",
          "Check your biases."
        ]},
        { h: "What great managers do (Google's Project Oxygen)", points: [
          "Coach well.",
          "Empower the team instead of micromanaging.",
          "Build an inclusive team environment.",
          "Focus on productivity and results.",
          "Communicate well, and listen.",
          "Support career development and discuss performance.",
          "Have a clear vision and strategy.",
          "Have key technical skills.",
          "Collaborate across the organization.",
          "Make decisions well."
        ]},
        { h: "Feedback for a good employee who could do more", points: [
          "Ask how they like to receive feedback.",
          "Explain errors of omission (not acting) and errors of commission (acting and missing). Encourage them to act.",
          "Tell them you're confident in them and that you need them."
        ]},
        { h: "Recommended reading", points: [
          "Turn the Ship Around by L. David Marquet, on delegation."
        ]}
      ],
      apply: [
        { id: "m5-tolerate", q: "What behavior are you tolerating that's defining your culture?" },
        { id: "m5-offset", q: "What do you offer that offsets salary? How do you communicate it?" },
        { id: "m5-delegate", q: "Pick one thing to delegate. Write out the responsibilities, expected results, level of authority, and how you'll observe and give feedback." }
      ],
      terms: [
        ["Project Oxygen", "Google's research into what makes managers effective. It produced ten behaviors, starting with being a good coach."],
        ["Errors of omission vs. commission", "Omission is failing to act. Commission is acting and getting it wrong. Growth means accepting more of the second."],
        ["Hire for fit", "Weighing values and culture fit above skills that can be taught."]
      ],
      quiz: [
        { q: "Culture is defined by…", a: ["The mission statement", "The worst behavior the leader tolerates", "The office layout", "The benefits package"], c: 1, why: "What you let slide tells the team what's really acceptable." },
        { q: "Which is NOT one of the five parts of delegation?", a: ["Expected results", "Level of authority", "Doing it yourself to be safe", "Feedback as needed"], c: 2, why: "The five parts are responsibilities, results, authority, observation and feedback." },
        { q: "Most workplace confusion and drama comes from…", a: ["Unclear roles, responsibilities and expected results", "Low pay", "Remote work", "Personality clashes"], c: 0, why: "The session put it at about 90%." },
        { q: "What is an error of omission?", a: ["Acting and getting it wrong", "Leaving a step out of a process document", "Forgetting to report a mistake", "Failing to act"], c: 3, why: "Omission is not acting. Commission is acting and missing, and it's the better error to make." }
      ],
      tools: ["delegate"]
    },

    {
      id: "m6",
      num: "06",
      kind: "Module 6",
      title: "Marketing & Selling",
      subtitle: "Map the buyer's journey and own your advantage",
      color: "#6b4c9a",
      bigIdea: "The Rule of 250: everyone knows about 250 people. How do you show up for yours?",
      lessons: [
        "Every person you meet knows about 250 others, so every interaction is a chance for a referral.",
        "Buyers move through five stages: trigger, information search, evaluation, purchase and post-purchase. Write what the customer does and what you do at each one. The gaps show you where to improve.",
        "Build a customer persona: identity, motivations, biggest pains and a day in their life.",
        "Rate yourself honestly on the things you compete on. If you don't know how competitors price, deliver and serve, finding out is your first homework.",
        "If customers think of the founder before the business, you need more touchpoints."
      ],
      sections: [
        { h: "The buyer's journey", points: [
          "Need recognition / trigger: what event makes them start looking?",
          "Information search: where do they look, and who do they ask?",
          "Evaluation: how do they compare options (RFPs, proposals, estimates)?",
          "Purchase: contract, procurement, first payment. How long does it take?",
          "Post-purchase: onboarding and satisfaction check-ins, for example at 90 days."
        ]},
        { h: "The customer persona", points: [
          "Identity (demographics): age, role, title.",
          "Motivations (psychographics): who they report to, what they're measured on, what recognition they want.",
          "Biggest pains: what keeps them stuck or unsure.",
          "A day in their life: work patterns, family, habits."
        ]},
        { h: "Common ways to differentiate", points: [
          "Customer service.",
          "Faster turnaround.",
          "Higher quality."
        ]}
      ],
      apply: [
        { id: "m6-journey", q: "Map the buyer's journey: what the customer does and what you do at each stage. Where's the gap?" },
        { id: "m6-persona", q: "Describe your customer persona: identity, motivations, biggest pains, a day in their life." },
        { id: "m6-adv", q: "What is your real competitive advantage, and how would a customer know it?" }
      ],
      terms: [
        ["Rule of 250", "The idea that everyone knows about 250 people, so each relationship can reach many more."],
        ["Buyer's journey", "Need recognition → information search → evaluation → purchase → post-purchase."],
        ["Customer persona", "A profile of your ideal buyer: identity, motivations, pains and a day in their life."],
        ["Psychographics", "A customer's motivations, values and attitudes, as opposed to demographics."]
      ],
      quiz: [
        { q: "What's the first stage of the buyer's journey?", a: ["Purchase", "Evaluation", "Need recognition / trigger", "Post-purchase"], c: 2, why: "Something has to happen that makes the customer start looking." },
        { q: "Motivations in a persona are…", a: ["Demographics", "Psychographics", "Firmographics", "Geographics"], c: 1, why: "Demographics are who they are. Psychographics are what drives them." },
        { q: "What does the Rule of 250 say?", a: ["You need 250 leads to make a sale", "A post needs 250 views to matter", "Follow up within 250 hours", "Everyone knows about 250 people"], c: 3, why: "Each relationship reaches the 250 people behind it, so every interaction can produce a referral." },
        { q: "Why map both what the customer does and what you do at each stage?", a: ["The gaps show where to improve", "It's required for an RFP", "It replaces a marketing budget", "It sets your prices"], c: 0, why: "A stage where the customer is active and you do nothing is a place you're losing them." }
      ],
      tools: ["journey"]
    },

    {
      id: "legal",
      num: "06½",
      kind: "Clinic",
      title: "Legal Clinic",
      subtitle: "Ask better legal questions, sooner",
      color: "#8c2e3f",
      bigIdea: "There's no such thing as a '1099 employee.' People are either employees or independent contractors.",
      lessons: [
        "Classification depends on the actual working relationship (control, independence, tools, exclusivity), not on what the paperwork calls it.",
        "Your size and where your people work decide which laws apply. If you hire in other states, you follow the laws where each employee works.",
        "A salaried employee isn't automatically exempt from overtime. The duties and pay tests decide.",
        "Protect yourself with a handbook that says who to report problems to, and a structured interview guide you stick to.",
        "The goal is to frame specific questions so you use lawyers efficiently. This is study material, not legal advice, and the session covered Texas."
      ],
      sections: [
        { h: "Federal laws by size", points: [
          "FMLA generally applies at 50+ employees and requires leave for certain medical and family situations.",
          "FLSA sets minimum wage and overtime and covers most businesses (for example, $500k+ in annual sales or engagement in interstate commerce). Violations can bring personal liability.",
          "Texas defaults to at-will employment: either side can end it with or without notice. Other states differ."
        ]},
        { h: "Practical protections", points: [
          "Anti-discrimination laws cover applicants as well as employees.",
          "Hiring paperwork should authorize lawful payroll deductions, including after termination.",
          "Unscripted interview questions can create risk, even well-meant ones.",
          "Consider employment practices liability insurance (EPLI)."
        ]}
      ],
      apply: [
        { id: "legal-class", q: "Review everyone who works with you. Is each person correctly classified as an employee or a contractor?" },
        { id: "legal-handbook", q: "What policies does your handbook need (or do you need one at all)? Who handles reports?" }
      ],
      terms: [
        ["At-will employment", "Either party can end employment at any time, with or without notice or cause, subject to the law."],
        ["FMLA", "Family and Medical Leave Act: job-protected leave. Generally applies to employers with 50+ employees."],
        ["FLSA", "Fair Labor Standards Act: federal minimum wage and overtime rules."],
        ["Exempt vs. non-exempt", "Whether an employee is exempt from overtime. Being salaried alone doesn't make someone exempt."],
        ["EPLI", "Employment practices liability insurance. Covers claims such as discrimination or wrongful termination."]
      ],
      quiz: [
        { q: "A '1099 employee' is…", a: ["A part-time employee", "Not a real category: people are employees or contractors", "An exempt employee", "A seasonal worker"], c: 1, why: "There are two categories and nothing in between." },
        { q: "Is a salaried employee automatically exempt from overtime?", a: ["Yes", "Only in Texas", "Only after a year", "No, the duties and pay tests decide"], c: 3, why: "Salary alone doesn't make someone exempt." },
        { q: "Anti-discrimination laws protect…", a: ["Employees and applicants", "Only current employees", "Only contractors", "Only managers"], c: 0, why: "Coverage starts at the application, which is why interviews need a script." },
        { q: "What decides whether someone is an employee or a contractor?", a: ["What the contract calls them", "Which tax form you send", "The actual working relationship", "How many hours they work"], c: 2, why: "Control, independence, tools and exclusivity matter. The label doesn't." }
      ],
      tools: ["classify"]
    },

    {
      id: "m7",
      num: "07",
      kind: "Module 7",
      title: "Operations & Processes",
      subtitle: "If you have to be there, your company has no value",
      color: "#1f4d3a",
      bigIdea: "Failing on paper is far cheaper than failing in real life. Map the process first.",
      lessons: [
        "Documented processes are what make a company sellable. A mature business should run for 90 days without you.",
        "The most important step is to start. Rank the processes that need fixing, then record people doing the work and turn the recordings into instructions.",
        "Documentation leads to metrics, and metrics lead to accountability. Give each area an owner who reports its numbers every week.",
        "Delegate each task to the lowest-cost person who can do it well.",
        "For each burning problem, name the solution (a tool, a hire, a partner) and the value it creates."
      ],
      sections: [
        { h: "Getting processes documented", points: [
          "Record people doing the work on video, or have them talk it through while you dictate.",
          "Use AI to turn recordings into instructions and suggest best practices.",
          "Build a process map (steps, decisions, hand-offs) and test it on paper first."
        ]},
        { h: "From documentation to accountability", points: [
          "Simplify and combine overlapping work.",
          "Look for workflows you can make consistent and repeatable.",
          "Be specific about deliverables and how you'll measure them.",
          "Make it obvious whether a project is on track or off track."
        ]},
        { h: "Handing off a role", points: [
          "Spell out what the employee gets from it: clarity, empowerment, growth.",
          "Say how you'll transfer it.",
          "Name the metric you'll track."
        ]}
      ],
      apply: [
        { id: "m7-top3", q: "What are the three operational priorities that most drive your growth?" },
        { id: "m7-success", q: "What does operational success look like on a Monday morning?" },
        { id: "m7-90", q: "Could the business run for 90 days without you? What would break first?" }
      ],
      terms: [
        ["Process map", "A diagram of the steps, decisions and hand-offs in a workflow."],
        ["Seat", "A clearly owned area of responsibility, with someone reporting its metrics."],
        ["90-day test", "A mature business can run for 90 days without the owner."],
        ["Least-cost delegation", "Giving a task to the lowest-cost person who can do it well."]
      ],
      quiz: [
        { q: "Why does documentation increase company value?", a: ["It looks professional", "It's legally required", "It makes the company sellable without the founder", "It reduces taxes"], c: 2, why: "A buyer is paying for a business that runs without you." },
        { q: "What's the most important step in documenting processes?", a: ["Getting started", "Buying software", "Hiring a consultant", "Waiting until things slow down"], c: 0, why: "A rough recording today beats a perfect manual never written." },
        { q: "How long should a mature business be able to run without its owner?", a: ["A weekend", "90 days", "Two weeks", "A full year"], c: 1, why: "The 90-day test shows whether the processes or the owner are running the company." },
        { q: "Why map a process on paper before changing it?", a: ["Lenders ask for it", "It's needed for certification", "It replaces training", "Failing on paper is cheaper than failing in real life"], c: 3, why: "You find the broken hand-offs before they cost you a customer." }
      ],
      tools: ["process", "delegate"]
    },

    {
      id: "m8",
      num: "08",
      kind: "Module 8",
      title: "Being Bankable",
      subtitle: "Capital sources, valuation and the exit math",
      color: "#6b4c9a",
      bigIdea: "Buyers value companies on a multiple of EBITDA, so when you sell matters a lot.",
      lessons: [
        "Growth capital comes from more places than your bank: CDFIs, factoring, and the contacts you make through trade associations.",
        "EBITDA shows what the operating company makes, so buyers value a business at EBITDA × a multiple. Small-business multiples of about 3.4–5.5× were cited for 2022.",
        "Timing the sale matters as much as the numbers.",
        "A rule of thumb for sale proceeds is 30/30/30/10: investments, taxes, back into a business, and whatever you like."
      ],
      sections: [
        { h: "Sources of capital", points: [
          "Banks. Ask faculty and peers which ones are friendly to small businesses.",
          "CDFIs (Community Development Financial Institutions). Many specialize by industry or community.",
          "Factoring: selling invoices for cash now, usually for a fee of about 0.5–3%.",
          "Trade associations and groups like ACG (Association for Corporate Growth) for industry data and connections."
        ]},
        { h: "The 30 / 30 / 30 / 10 split", points: [
          "30% into alternative investments (talk with a wealth manager).",
          "30% set aside for taxes.",
          "30% back into the business, or the next one.",
          "10% for whatever you like."
        ]}
      ],
      apply: [
        { id: "m8-capital", q: "Which capital sources fit your growth plan, and how much do you need?" },
        { id: "m8-value", q: "Estimate your EBITDA and a valuation range. What would increase the multiple?" }
      ],
      terms: [
        ["CDFI", "Community Development Financial Institution: a mission-driven lender serving underserved markets."],
        ["Factoring", "Selling receivables to a third party for immediate cash, at a discount."],
        ["EBITDA multiple", "Valuation = EBITDA × a multiple based on industry, size and timing."]
      ],
      quiz: [
        { q: "Why is EBITDA used for valuation?", a: ["It's the largest number on the P&L", "It shows what the operating company makes", "It includes taxes", "Banks require it"], c: 1, why: "It strips out financing and accounting choices so buyers can compare companies." },
        { q: "In the 30/30/30/10 split, one 30% is set aside for…", a: ["Vacation", "Employees", "Marketing", "Taxes"], c: 3, why: "The three 30s are investments, taxes and the next business." },
        { q: "What is factoring?", a: ["Selling your invoices for cash now, for a fee", "A long-term bank loan", "Selling equity to investors", "A government grant"], c: 0, why: "You get paid now instead of in 30–90 days, and give up about 0.5–3%." },
        { q: "A company with $400,000 of EBITDA sells at a 4× multiple. What's the price?", a: ["$400,000", "$1,000,000", "$1,600,000", "$4,000,000"], c: 2, why: "Valuation = EBITDA × multiple: $400,000 × 4." }
      ],
      tools: ["valuation"]
    },

    {
      id: "m9",
      num: "09",
      kind: "Module 9",
      title: "Action for Growth",
      subtitle: "Pitch the plan, build the dashboard, use your network",
      color: "#b0592a",
      bigIdea: "Measure the outputs that matter on a set schedule, and make them visible.",
      lessons: [
        "A dashboard counts outputs on a set schedule, such as estimates sent each month or projects completed each week.",
        "Make the numbers visible so the team competes against the goal, not against each other.",
        "You finish with a written growth plan and a three-slide pitch of it. Get comfortable telling that story to buyers, lenders and partners.",
        "The network outlasts the program: mentors, peer groups, chambers and supplier-diversity councils."
      ],
      sections: [
        { h: "Example dashboard outputs", points: [
          "Estimates sent (monthly).",
          "Projects completed (weekly).",
          "Performance against benchmark (monthly).",
          "Revenue (weekly)."
        ]},
        { h: "Put what you already have to work", points: [
          "Turn content you already have (a podcast, case studies) into searchable assets on your website.",
          "Connect AI to your own proposals, strategies and reports so it can answer and prioritize customer questions."
        ]},
        { h: "Keep building your network", points: [
          "SBA mentorship programs.",
          "Peer groups like EO (Entrepreneurs' Organization) and operating systems like EOS.",
          "Bid platforms for public-sector opportunities.",
          "Local colleges and student hiring platforms (such as Handshake) for interns.",
          "Chambers, industry councils and supplier-diversity groups.",
          "Low-cost financial education such as bootcamps and owner MBA programs."
        ]}
      ],
      apply: [
        { id: "m9-dash", q: "List 3–5 outputs for your dashboard, and how often you'll measure each." },
        { id: "m9-network", q: "Which two network resources will you join in the next 90 days?" },
        { id: "m9-pitch", q: "Your growth plan pitch in three slides: the opportunity, the plan, the ask." }
      ],
      terms: [
        ["Output metric", "A countable result of work (estimates sent, projects completed) tracked on a set schedule."],
        ["EOS", "Entrepreneurial Operating System: a framework of seats, scorecards and weekly meetings."],
        ["Growth plan pitch", "A short (three-slide) presentation of your growth plan."]
      ],
      quiz: [
        { q: "A good dashboard metric is…", a: ["A general sense of how busy you are", "Annual revenue only", "A countable output tracked on a set schedule", "Social media likes"], c: 2, why: "If you can't count it on a schedule, you can't manage it." },
        { q: "Why make the dashboard visible to the team?", a: ["So the team competes against the goal", "So employees compete against each other", "To satisfy lenders", "To replace one-on-one meetings"], c: 0, why: "Shared numbers point everyone at the same target." },
        { q: "How many slides is the growth plan pitch?", a: ["One", "Ten", "Twenty", "Three"], c: 3, why: "Three slides: the opportunity, the plan and the ask." },
        { q: "Which is an output you could put on a dashboard?", a: ["Team morale", "Estimates sent this month", "Brand awareness", "Company culture"], c: 1, why: "Estimates sent is a count the team controls and can track monthly." }
      ],
      tools: ["dashboard"]
    }
  ],

  /* blurb: one line for the tool cards. how: what to enter and what to read. */
  tools: {
    growth:    { title: "Growth Factors Compass",  module: "m2", blurb: "Find which growth factor is holding you back.", how: "Rate Management, Market and Money from 1 to 10. The lowest score is your limit, so fix that one first. Then write your opportunity statement and copy the two prompts to test it." },
    pl:        { title: "P&L Waterfall",           module: "fsw", blurb: "See revenue flow down to net profit.", how: "Enter four numbers from one period's P&L. Read each bar's percentage: that's the line as a share of revenue." },
    variance:  { title: "Variance Coach",          module: "fsw", blurb: "Baseline, goal, actual, variance.", how: "Name one metric, then enter last period, your goal and the actual. If the variance is unusual, write why it happened and what you'll do." },
    cash:      { title: "Cash Pulse",              module: "fsw", blurb: "Alive, healthy or dying?", how: "Enter one month's cash in and cash out. Then move the sliders to see what collecting sooner or paying later does." },
    zero:      { title: "Zero Point Runway",       module: "fsw", blurb: "How many weeks until you hit your floor?", how: "Enter cash in the bank, one payroll, how many payrolls you hold in reserve and your weekly burn. Read the date you'd reach your zero point." },
    markup:    { title: "Overhead-Absorbing Price", module: "fsw", blurb: "Price a job so it covers its share of overhead.", how: "Enter one job's labor and materials and set the markup. Add annual overhead and jobs per year to check the price covers that job's share." },
    breakeven: { title: "Break-Even Chart",        module: "fsw", blurb: "Find where you cross from red to black.", how: "Enter monthly fixed costs, price per unit and variable cost per unit. Read how many units you must sell each month to break even." },
    season:    { title: "Seasonality Heatmap",     module: "fsw", blurb: "Spot your peak and low months.", how: "Paste monthly revenue, one row per year: the year, then January to December. Red is each year's lowest month and green its highest." },
    ratios:    { title: "Balance Sheet Scale",     module: "m3", blurb: "Leverage, current and quick ratios.", how: "Enter your balance sheet lines. Read the three ratios and compare them with your industry's benchmarks." },
    credit:    { title: "5 C's Lender Lens",       module: "lender", blurb: "Rate yourself the way a lender would.", how: "Rate yourself from 1 to 10 on each C. The shortest spoke on the chart is what to fix before you ask for a loan." },
    delegate:  { title: "Delegation Builder",      module: "m5", blurb: "Write a complete hand-off in five parts.", how: "Fill in the five parts for one task, then copy the brief and give it to the person taking it on." },
    journey:   { title: "Buyer's Journey Mapper",  module: "m6", blurb: "Five stages, with your gaps flagged.", how: "Pick a stage, write what the customer does and what you do, and flag any stage where you do nothing. Repeat for all five." },
    classify:  { title: "Worker Classification Check", module: "legal", blurb: "Employee or contractor? A self-check.", how: "Answer yes or no for one worker. Take the result to your lawyer or accountant. It's a self-check, not a ruling." },
    process:   { title: "Need → Solution → Value", module: "m7", blurb: "Turn operational problems into owned fixes.", how: "Put one problem on each row, then the solution, who owns it and the value it creates." },
    valuation: { title: "EBITDA Valuation & 30/30/30/10", module: "m8", blurb: "Estimate a sale price and how you'd split it.", how: "Enter annual EBITDA and choose a multiple. Read the estimated price and the 30/30/30/10 split." },
    dashboard: { title: "Output Dashboard Designer", module: "m9", blurb: "Design a weekly scorecard.", how: "Add 3–5 outputs your team can count, how often you'll count each, and a target. The scorecard updates as you type." }
  }
};
