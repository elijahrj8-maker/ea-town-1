// Made by studio/build_site.py from studio/clients.py. Mock clients for the Client desk, and the review questions behind them (right answer first).
window.CLIENTS = {
 "list": [
  {
   "id": "mowing",
   "who": "jax",
   "happy": "joy",
   "name": "Jax's lawn jobs",
   "kind": "Working for yourself",
   "start": "working-for-yourself",
   "says": "I mow lawns, and it's all mine. No boss, no workers! A school paid me, too, and it sent me a form. The other customers didn't send anything. What do I file?",
   "facts": [
    "Jax owns the business alone and has no workers.",
    "He uses the cash method, and he's single.",
    "He bought his own health insurance. He couldn't get a plan through a job."
   ],
   "form": "Schedule C",
   "url": "https://www.irs.gov/forms-pubs/about-schedule-c-form-1040",
   "total": "Profit",
   "sum": 7000,
   "off": "None of these lines",
   "forms": [
    {
     "name": "Schedule C",
     "what": "One-owner business",
     "need": 1,
     "why": "Jax owns the business alone, so its sales and costs go here.",
     "key": "working-for-yourself:c0"
    },
    {
     "name": "Schedule SE",
     "what": "Self-employment tax",
     "need": 1,
     "why": "He made more than $400 working for himself.",
     "key": "working-for-yourself:c1"
    },
    {
     "name": "Form 8995",
     "what": "The 20% deduction",
     "need": 1,
     "why": "His business made a profit, so he can take the QBI deduction.",
     "key": "the-qbi-deduction:c0"
    },
    {
     "name": "Form 941",
     "what": "Payroll return",
     "need": 0,
     "why": "He has no workers, so there's no payroll to report.",
     "key": "working-for-yourself:c2"
    },
    {
     "name": "Schedule E",
     "what": "Rent and more",
     "need": 0,
     "why": "That's for rent. Mowing lawns is a business.",
     "key": "rental-losses:c0"
    },
    {
     "name": "Form 4797",
     "what": "Sale of business property",
     "need": 0,
     "why": "He didn't sell his mower or anything else he uses.",
     "key": "selling-business-property:c0"
    }
   ],
   "lines": [
    {
     "label": "Sales",
     "sign": 1
    },
    {
     "label": "Gas and supplies",
     "sign": -1
    },
    {
     "label": "Repairs",
     "sign": -1
    },
    {
     "label": "Business insurance",
     "sign": -1
    },
    {
     "label": "Ads",
     "sign": -1
    }
   ],
   "papers": [
    {
     "text": "Lawns paid through an app, no form came",
     "n": 6000,
     "line": 0,
     "why": "Income counts, even when no form comes.",
     "key": "side-money:c0"
    },
    {
     "text": "Lawns paid in cash",
     "n": 1500,
     "line": 0,
     "why": "Cash counts just like any other money.",
     "key": "side-money:c0"
    },
    {
     "text": "The school's payments, on a Form 1099-NEC",
     "n": 2500,
     "line": 0,
     "why": "It's pay for his work, so it's part of his sales.",
     "key": "side-money:c2"
    },
    {
     "text": "Gas and trash bags",
     "n": 1200,
     "line": 1,
     "why": "He uses them up doing the job.",
     "key": null
    },
    {
     "text": "Fixing the mower",
     "n": 800,
     "line": 2,
     "why": "Repairs have their own line.",
     "key": null
    },
    {
     "text": "Insurance for the business",
     "n": 700,
     "line": 3,
     "why": "This one covers the business, so it goes here.",
     "key": null
    },
    {
     "text": "Flyers",
     "n": 300,
     "line": 4,
     "why": "Flyers bring in customers, so they're ads.",
     "key": null
    },
    {
     "text": "Jax's own health insurance",
     "n": 1800,
     "line": 5,
     "why": "It comes off his income on Form 1040, not here.",
     "key": "working-for-yourself:c3"
    },
    {
     "text": "Tax he sent the IRS during the year",
     "n": 500,
     "line": 5,
     "why": "It counts toward his tax bill. It isn't a business cost.",
     "key": null
    }
   ],
   "ask": "When do I have to send this? I didn't ask for more time.",
   "draft": {
    "lines": [
     {
      "label": "Sales",
      "text": "$10,000",
      "file": "The app paid $6,000, cash was $1,500, and the school paid $2,500.",
      "rule": "All pay for work counts, with or without a form."
     },
     {
      "label": "Self-employment tax",
      "text": "$989",
      "file": "His profit is $7,000.",
      "rule": "Take 92.35% of the profit, then 15.3% of that."
     },
     {
      "label": "Taken off his income for that tax",
      "text": "$989, all of it",
      "file": "His self-employment tax is $989.",
      "rule": "Half of the self-employment tax comes off your income."
     },
     {
      "label": "Health insurance",
      "text": "$1,800, off his income",
      "file": "He paid $1,800 for his own plan. He couldn't get one through a job.",
      "rule": "Self-employed people can take it off their income, up to their profit."
     },
     {
      "label": "The 20% deduction",
      "text": "Taken, on Form 8995",
      "file": "His business made a profit, and his income is low.",
      "rule": "Most small business owners can deduct up to 20% of their profit."
     }
    ],
    "repair": [
     "$495, half of it",
     "$0, none of it",
     "$7,000, his whole profit"
    ],
    "bad": 2,
    "why": "Half of $989 is $495. He still owes the whole tax, but he pays income tax on a little less.",
    "key": "working-for-yourself:c4"
   },
   "due": "who-must-file:c0",
   "twist": {
    "title": "A text from Kai",
    "who": "kai",
    "says": "I can cut your hair, and you can mow my lawn! Each one's worth $100. No money changes hands, so there's nothing to report. Want to start in January?",
    "q": "What should Jax know about that trade?",
    "picks": [
     "Each of them has $100 of income",
     "Nobody has income without cash",
     "Only Kai has income"
    ],
    "why": "Trading work is called bartering. It counts at what it's worth, for both sides.",
    "key": "side-money:c1"
   },
   "flow": {
    "carry": "Jax's lawn money",
    "n": 2500,
    "end": "One lawn business touched four forms, and it all landed on his Form 1040.",
    "first": "Form 1099-NEC",
    "last": "Form 1040",
    "hops": [
     {
      "q": "The school's form says $2,500. Where does Jax report it, with the rest of his sales?",
      "a": "Schedule C",
      "wrong": [
       "Schedule E",
       "Schedule B"
      ],
      "why": "All of his sales go there. After costs, he made $7,000.",
      "key": "working-for-yourself:c0",
      "n": 7000
     },
     {
      "q": "The profit is $7,000. Which form figures his Social Security and Medicare tax?",
      "a": "Schedule SE",
      "wrong": [
       "Form 941",
       "Form W-2"
      ],
      "why": "He works for himself, so he uses Schedule SE.",
      "key": "working-for-yourself:c1",
      "n": 7000
     },
     {
      "q": "Take off half of that tax, and $6,505 is left. Which form figures his 20% deduction?",
      "a": "Form 8995",
      "wrong": [
       "Form 4562",
       "Form 8582"
      ],
      "why": "His income is low, so he can use the short form.",
      "key": "the-qbi-deduction:c0",
      "n": 6505
     }
    ]
   }
  },
  {
   "id": "cottage",
   "who": "teacher",
   "happy": "joy",
   "name": "The teacher's cottage",
   "kind": "Renting out a house",
   "start": "rental-losses",
   "says": "I rent out a little cottage, and I approve the renters myself. I also put in a new stove this year. My renter just paid January's rent early! What goes where?",
   "facts": [
    "The cottage was rented all year, at a fair price.",
    "The teacher's pay from the school is $60,000.",
    "The cottage cost $110,000, plus $27,500 for the land."
   ],
   "form": "Schedule E",
   "url": "https://www.irs.gov/forms-pubs/about-schedule-e-form-1040",
   "total": "Rental profit",
   "sum": 2000,
   "off": "None of these lines",
   "forms": [
    {
     "name": "Schedule E",
     "what": "Rent and more",
     "need": 1,
     "why": "Rent from a house goes here, and so do its costs.",
     "key": "rental-losses:c0"
    },
    {
     "name": "Form 4562",
     "what": "Write-offs",
     "need": 1,
     "why": "The new stove was put to use this year, so this form is needed.",
     "key": "rental-losses:c1"
    },
    {
     "name": "Schedule C",
     "what": "One-owner business",
     "need": 0,
     "why": "It's regular rent, with no hotel-like services.",
     "key": "rental-losses:c0"
    },
    {
     "name": "Schedule SE",
     "what": "Self-employment tax",
     "need": 0,
     "why": "Regular rent from a house isn't hit with this tax.",
     "key": "rental-losses:c3"
    },
    {
     "name": "Form 8582",
     "what": "Stuck losses",
     "need": 0,
     "why": "The cottage made money, so there's no loss to track.",
     "key": "rental-losses:c2"
    },
    {
     "name": "Form 4797",
     "what": "Sale of business property",
     "need": 0,
     "why": "The cottage wasn't sold.",
     "key": "selling-business-property:c0"
    }
   ],
   "lines": [
    {
     "label": "Rent",
     "sign": 1
    },
    {
     "label": "Repairs",
     "sign": -1
    },
    {
     "label": "Property tax and insurance",
     "sign": -1
    },
    {
     "label": "Loan interest",
     "sign": -1
    },
    {
     "label": "Write-offs",
     "sign": -1
    }
   ],
   "papers": [
    {
     "text": "Rent for January to December 2026",
     "n": 14400,
     "line": 0,
     "why": "Rent is income.",
     "key": null
    },
    {
     "text": "January 2027 rent, paid in December 2026",
     "n": 1200,
     "line": 0,
     "why": "Rent paid early counts when you get it.",
     "key": "rental-losses:c4"
    },
    {
     "text": "Security deposit that goes back to the renter",
     "n": 1000,
     "line": 5,
     "why": "It isn't income, because the plan is to give it back.",
     "key": "rental-losses:c5"
    },
    {
     "text": "Fixing a leak",
     "n": 600,
     "line": 1,
     "why": "It keeps the cottage working, so it's a repair.",
     "key": null
    },
    {
     "text": "Property tax",
     "n": 2000,
     "line": 2,
     "why": "Property tax on a rental is a rental cost.",
     "key": null
    },
    {
     "text": "Insurance on the cottage",
     "n": 1000,
     "line": 2,
     "why": "It protects the rental, so it's a cost.",
     "key": null
    },
    {
     "text": "Interest on the cottage's loan",
     "n": 5000,
     "line": 3,
     "why": "Interest is the cost of borrowing.",
     "key": "rental-losses:c6"
    },
    {
     "text": "Paying down the same loan",
     "n": 3000,
     "line": 5,
     "why": "Giving back borrowed money isn't a cost.",
     "key": "rental-losses:c6"
    },
    {
     "text": "This year's part of the cottage's cost",
     "n": 4000,
     "line": 4,
     "why": "The house is written off a little each year.",
     "key": "rental-losses:c7"
    },
    {
     "text": "New stove, all written off this year",
     "n": 1000,
     "line": 4,
     "why": "It's a write-off, too. It came from Form 4562.",
     "key": "rental-losses:c1"
    }
   ],
   "ask": "When is my return due? I didn't ask for more time.",
   "draft": {
    "lines": [
     {
      "label": "Rent",
      "text": "$15,600",
      "file": "Twelve months of rent came to $14,400. The renter also paid $1,200 early.",
      "rule": "Rent counts in the year you get it."
     },
     {
      "label": "Security deposit",
      "text": "$0 of income",
      "file": "The teacher is holding $1,000 and plans to give it back.",
      "rule": "A deposit you plan to return isn't income."
     },
     {
      "label": "Loan",
      "text": "$5,000 of interest",
      "file": "The payments were $5,000 of interest and $3,000 toward the loan itself.",
      "rule": "Only the interest is a cost."
     },
     {
      "label": "Yearly write-off for the cottage",
      "text": "$5,000",
      "file": "The cottage cost $110,000, and the land cost $27,500.",
      "rule": "Divide the cost of the house by 27.5 years. Land is never written off."
     },
     {
      "label": "Self-employment tax",
      "text": "$0",
      "file": "It's a regular house rental, with no hotel-like services.",
      "rule": "Regular rent from a house isn't hit with this tax."
     }
    ],
    "repair": [
     "$4,000",
     "$1,000",
     "$110,000"
    ],
    "bad": 3,
    "why": "Someone counted the land. $110,000 divided by 27.5 is $4,000.",
    "key": "rental-losses:c7"
   },
   "due": "who-must-file:c0",
   "twist": {
    "title": "A worry about next year",
    "who": "teacher",
    "says": "Next year I'm fixing up the whole place, so it might lose $10,000. I'll still make $60,000 at school, and I'll still run the rental. Is that loss wasted?",
    "q": "What do you say?",
    "picks": [
     "It could all come off the school pay",
     "It's stuck until the cottage is sold",
     "Only $3,000 of it could count"
    ],
    "why": "If you help run a rental and your income is $100,000 or less, up to $25,000 of rental loss can count.",
    "key": "rental-losses:c8"
   },
   "flow": {
    "carry": "The cottage's money",
    "n": 1000,
    "end": "The stove lowered the rental profit, and then the profit joined the school pay on Form 1040.",
    "first": "Form 4562",
    "last": "Form 1040",
    "hops": [
     {
      "q": "Form 4562 shows the $1,000 stove. Which form takes that write-off?",
      "a": "Schedule E",
      "wrong": [
       "Schedule C",
       "Schedule D"
      ],
      "why": "It's a cost of the rental. After every cost, the profit is $2,000.",
      "key": "rental-losses:c0",
      "n": 2000
     },
     {
      "q": "The school pay joins it on Form 1040. Which form shows that $60,000?",
      "a": "Form W-2",
      "wrong": [
       "Form 1099-NEC",
       "Schedule SE"
      ],
      "why": "A teacher is an employee, so the school sends a W-2.",
      "key": "when-pay-counts:c0",
      "n": 60000
     }
    ]
   }
  },
  {
   "id": "card",
   "who": "nora",
   "happy": "joy",
   "name": "Nora's canceled card",
   "kind": "A debt that disappeared",
   "start": "canceled-debt",
   "says": "My card company forgave $8,000 that I owed. Then it sent me a form that says it's income! But I was broke. I owed more than I owned. Does that help?",
   "facts": [
    "She used the card for clothes and food.",
    "The $8,000 was canceled in 2026. She didn't go bankrupt.",
    "The lists show what she owed and owned right before that."
   ],
   "form": "Form 982",
   "url": "https://www.irs.gov/forms-pubs/about-form-982",
   "total": "How far short she was",
   "sum": 5000,
   "off": "None of these lines",
   "forms": [
    {
     "name": "Form 982",
     "what": "Canceled debt left out",
     "need": 1,
     "why": "She was broke right before, so part of the debt isn't taxed.",
     "key": "canceled-debt:c0"
    },
    {
     "name": "Form 1040",
     "what": "Her tax return",
     "need": 1,
     "why": "The part that is taxed ends up here.",
     "key": "canceled-debt:c1"
    },
    {
     "name": "Schedule C",
     "what": "One-owner business",
     "need": 0,
     "why": "She used the card for herself. It wasn't a business debt.",
     "key": "working-for-yourself:c0"
    },
    {
     "name": "Schedule D",
     "what": "Gains and losses",
     "need": 0,
     "why": "She didn't sell any investments.",
     "key": "selling-investments:c0"
    },
    {
     "name": "Form 1099-NEC",
     "what": "Pay for work",
     "need": 0,
     "why": "The canceled debt isn't pay for work.",
     "key": "side-money:c2"
    }
   ],
   "lines": [
    {
     "label": "Loans she owed",
     "sign": 1
    },
    {
     "label": "Card debt she owed",
     "sign": 1
    },
    {
     "label": "Things she owned",
     "sign": -1
    },
    {
     "label": "Money in her accounts",
     "sign": -1
    }
   ],
   "papers": [
    {
     "text": "Student loans",
     "n": 20000,
     "line": 0,
     "why": "Every debt she owed counts.",
     "key": null
    },
    {
     "text": "Car loan",
     "n": 3000,
     "line": 0,
     "why": "Every debt she owed counts.",
     "key": null
    },
    {
     "text": "The card, before the company forgave any of it",
     "n": 12000,
     "line": 1,
     "why": "She still owed all of it right before the deal.",
     "key": null
    },
    {
     "text": "Her car, at what it was worth",
     "n": 9000,
     "line": 2,
     "why": "Use what it was worth, not what she paid.",
     "key": null
    },
    {
     "text": "Her furniture, at what it was worth",
     "n": 2000,
     "line": 2,
     "why": "Everything she owned counts.",
     "key": null
    },
    {
     "text": "Her savings account",
     "n": 4000,
     "line": 3,
     "why": "It's money she had.",
     "key": null
    },
    {
     "text": "Her retirement account",
     "n": 15000,
     "line": 3,
     "why": "It counts, even though lenders usually can't take it.",
     "key": "canceled-debt:c2"
    },
    {
     "text": "The pay she expects next year",
     "n": 28000,
     "line": 4,
     "why": "She didn't have it yet, so it isn't something she owned.",
     "key": "canceled-debt:c3"
    },
    {
     "text": "Money she could still borrow on another card",
     "n": 5000,
     "line": 4,
     "why": "She hasn't borrowed it, so she doesn't owe it or own it.",
     "key": null
    }
   ],
   "ask": "When do I have to send this? I didn't ask for more time.",
   "draft": {
    "lines": [
     {
      "label": "Canceled debt",
      "text": "$8,000",
      "file": "She owed $12,000 on the card, paid $4,000, and the rest was forgiven.",
      "rule": "Canceled debt starts out as income."
     },
     {
      "label": "How far short she was",
      "text": "$20,000",
      "file": "She owed $35,000. She owned $30,000, and $15,000 of that was her retirement account.",
      "rule": "Take what she owed, less everything she owned. Retirement accounts count."
     },
     {
      "label": "Form that leaves some out",
      "text": "Form 982, with her return",
      "file": "She owed more than she owned right before the debt was canceled.",
      "rule": "Use Form 982 to leave out canceled debt."
     },
     {
      "label": "Nora's pay",
      "text": "From her W-2",
      "file": "Nora works at a store, and it sent her a W-2.",
      "rule": "Pay goes on Form 1040 with her other income."
     }
    ],
    "repair": [
     "$5,000",
     "$35,000",
     "$0"
    ],
    "bad": 1,
    "why": "Someone left out her retirement account. $35,000 less $30,000 is $5,000, so that's the most she can leave out.",
    "key": "canceled-debt:c2"
   },
   "due": "who-must-file:c0",
   "twist": {
    "title": "A call from Remy",
    "who": "remy",
    "says": "A lender took my truck. I was personally on the hook for $10,000, but the truck was only worth $7,000. They forgave the rest, so I'm all done. Right?",
    "q": "What do you tell Remy?",
    "picks": [
     "The $3,000 they forgave can be income",
     "It's all over, with nothing to report",
     "The whole $10,000 is canceled debt"
    ],
    "why": "The truck covered $7,000. The other $3,000 is canceled debt, so it's income unless he can leave it out.",
    "key": "canceled-debt:c4"
   },
   "flow": {
    "carry": "The forgiven card debt",
    "n": 5000,
    "end": "She pays tax on $3,000 instead of $8,000, because she filed one extra form.",
    "first": "Form 982",
    "last": null,
    "hops": [
     {
      "q": "Form 982 leaves out $5,000. The other $3,000 is income. Where does it end up?",
      "a": "Form 1040",
      "wrong": [
       "Schedule C",
       "Schedule D"
      ],
      "why": "It joins her pay and is taxed at her regular rates.",
      "key": "canceled-debt:c1",
      "n": 3000
     }
    ]
   }
  },
  {
   "id": "stocks",
   "who": "milo",
   "happy": "joy",
   "name": "Milo's two envelopes",
   "kind": "Selling a gift and an inheritance",
   "start": "gift-or-inheritance",
   "says": "I sold the stock Grandma gave me and the stock Uncle Otto left me. I sold a crypto coin, too, and I got some dividends. What do I owe tax on?",
   "facts": [
    "This folder is only about his investments.",
    "Grandma owned her shares for years, and they had gone up.",
    "Milo bought the coin in March and sold it in June."
   ],
   "form": "Schedule D",
   "url": "https://www.irs.gov/forms-pubs/about-schedule-d-form-1040",
   "total": "Total gain",
   "sum": 9400,
   "off": "None of these lines",
   "forms": [
    {
     "name": "Schedule D",
     "what": "Gains and losses",
     "need": 1,
     "why": "It adds up his sales. Most of them are listed on Form 8949 first.",
     "key": "selling-investments:c0"
    },
    {
     "name": "Schedule B",
     "what": "Interest and dividends",
     "need": 1,
     "why": "He got more than $1,500 of dividends.",
     "key": "interest-and-dividends:c0"
    },
    {
     "name": "Form 4797",
     "what": "Sale of business property",
     "need": 0,
     "why": "He sold investments, not things used in a business.",
     "key": "selling-business-property:c0"
    },
    {
     "name": "Schedule E",
     "what": "Rent and more",
     "need": 0,
     "why": "He doesn't rent out a house.",
     "key": "rental-losses:c0"
    },
    {
     "name": "Form 982",
     "what": "Canceled debt left out",
     "need": 0,
     "why": "Nobody canceled a debt.",
     "key": "canceled-debt:c0"
    }
   ],
   "lines": [
    {
     "label": "Sold: owned a year or less",
     "sign": 1
    },
    {
     "label": "Basis: owned a year or less",
     "sign": -1
    },
    {
     "label": "Sold: long-term",
     "sign": 1
    },
    {
     "label": "Basis: long-term",
     "sign": -1
    }
   ],
   "papers": [
    {
     "text": "Sold Grandma's gift shares",
     "n": 11000,
     "line": 2,
     "why": "Grandma's years count as his, so it's long-term.",
     "key": "gift-or-inheritance:c0"
    },
    {
     "text": "What Grandma paid for them",
     "n": 2000,
     "line": 3,
     "why": "A gift that went up keeps the giver's basis.",
     "key": "gift-or-inheritance:c0"
    },
    {
     "text": "What they were worth the day she gave them",
     "n": 10000,
     "line": 4,
     "why": "That's the trap. For a gift that went up, use what she paid.",
     "key": "gift-or-inheritance:c0"
    },
    {
     "text": "Sold Uncle Otto's shares",
     "n": 11000,
     "line": 2,
     "why": "Inherited stock is always long-term.",
     "key": "gift-or-inheritance:c1"
    },
    {
     "text": "What they were worth the day he died",
     "n": 10000,
     "line": 3,
     "why": "For an inheritance, that value is usually the basis.",
     "key": "gift-or-inheritance:c1"
    },
    {
     "text": "Sold the crypto coin",
     "n": 900,
     "line": 0,
     "why": "He owned it from March to June.",
     "key": "selling-investments:c1"
    },
    {
     "text": "What he paid for the coin",
     "n": 1500,
     "line": 1,
     "why": "It's what he paid, so it's the coin's basis.",
     "key": "selling-investments:c1"
    },
    {
     "text": "Dividends from the shares",
     "n": 1800,
     "line": 4,
     "why": "Dividends go on Schedule B.",
     "key": "interest-and-dividends:c0"
    },
    {
     "text": "Birthday cash from Grandma",
     "n": 200,
     "line": 4,
     "why": "A gift isn't income to the person who gets it.",
     "key": "gift-or-inheritance:c2"
    }
   ],
   "ask": "When do I have to send this? I didn't ask for more time.",
   "draft": {
    "lines": [
     {
      "label": "Grandma's shares: basis",
      "text": "$10,000",
      "file": "Grandma paid $2,000. The shares were worth $10,000 the day she gave them to Milo.",
      "rule": "A gift that went up in value keeps the giver's basis."
     },
     {
      "label": "Uncle Otto's shares: basis",
      "text": "$10,000",
      "file": "Otto paid $2,000. The shares were worth $10,000 the day he died.",
      "rule": "An inheritance usually starts at its value on the day the person died."
     },
     {
      "label": "Uncle Otto's shares: how long",
      "text": "Long-term",
      "file": "Milo sold them a few weeks after he got them.",
      "rule": "Inherited property is always long-term."
     },
     {
      "label": "The crypto coin",
      "text": "$600 short-term loss",
      "file": "Bought in March for $1,500. Sold in June for $900.",
      "rule": "One year or less is short-term."
     },
     {
      "label": "Dividends",
      "text": "$1,800, on Schedule B",
      "file": "The company paid him $1,800 of dividends.",
      "rule": "Schedule B is needed above $1,500."
     }
    ],
    "repair": [
     "$2,000",
     "$11,000",
     "$0"
    ],
    "bad": 0,
    "why": "Milo takes over what Grandma paid, $2,000. So his gain on her shares is $9,000.",
    "key": "gift-or-inheritance:c0"
   },
   "due": "who-must-file:c0",
   "twist": {
    "title": "A call from Grandma",
    "who": "grandma",
    "says": "Honey, I've got more stock for you! I paid $8,000 for it, and now it's worth $5,000. Should I just give it to you?",
    "q": "What's the smart move?",
    "picks": [
     "Sell it, then give Milo the cash",
     "Give Milo the stock right away",
     "Leave Milo the stock in the will"
    ],
    "why": "If she sells it, the $3,000 loss is hers to use. If she gives it away or leaves it in a will, the loss can disappear.",
    "key": "gift-or-inheritance:c3"
   },
   "flow": {
    "carry": "Milo's investment money",
    "n": 1800,
    "end": "Dividends and sales take different roads, but both end on Form 1040.",
    "first": "Form 1099-DIV",
    "last": "Form 1040",
    "hops": [
     {
      "q": "The company's form says $1,800 of dividends. Which form does Milo list them on?",
      "a": "Schedule B",
      "wrong": [
       "Schedule E",
       "Form 4562"
      ],
      "why": "Dividends over $1,500 are listed there.",
      "key": "interest-and-dividends:c0",
      "n": 1800
     },
     {
      "q": "His stock and coin sales made $9,400. Which form carries that?",
      "a": "Schedule D",
      "wrong": [
       "Form 4797",
       "Schedule C"
      ],
      "why": "It brings together his short-term and long-term sales.",
      "key": "selling-investments:c0",
      "n": 9400
     }
    ]
   }
  },
  {
   "id": "gym",
   "who": "mayor",
   "happy": "joy",
   "name": "The Mayor's machines",
   "kind": "Selling and swapping property",
   "start": "selling-business-property",
   "says": "I sold the machines from my old gym! I also swapped a building I rent out for another one, and they threw in some cash. How much of it is taxed?",
   "facts": [
    "The Mayor owned all of it for more than a year, in the Mayor's own name.",
    "The gym building's sale has its own folder, with Form 6252.",
    "The Mayor's gain on the swap was $90,000."
   ],
   "form": "Form 4797",
   "url": "https://www.irs.gov/forms-pubs/about-form-4797",
   "total": "Gain on the machines",
   "sum": 14000,
   "off": "None of these lines",
   "forms": [
    {
     "name": "Form 4797",
     "what": "Sale of business property",
     "need": 1,
     "why": "The machines were used in a business.",
     "key": "selling-business-property:c0"
    },
    {
     "name": "Form 8824",
     "what": "Like-kind swaps",
     "need": 1,
     "why": "One rental building was swapped for another.",
     "key": "selling-business-property:c1"
    },
    {
     "name": "Schedule D",
     "what": "Gains and losses",
     "need": 1,
     "why": "The taxed part of the swap is a long-term gain, and it ends up here.",
     "key": "selling-business-property:c5"
    },
    {
     "name": "Schedule E",
     "what": "Rent and more",
     "need": 0,
     "why": "That's for rent and its costs. This folder is about sales.",
     "key": "rental-losses:c0"
    },
    {
     "name": "Form 982",
     "what": "Canceled debt left out",
     "need": 0,
     "why": "Nobody canceled a debt.",
     "key": "canceled-debt:c0"
    },
    {
     "name": "Form 1099-NEC",
     "what": "Pay for work",
     "need": 0,
     "why": "The money came from selling things, not from working.",
     "key": "side-money:c2"
    }
   ],
   "lines": [
    {
     "label": "Sale price",
     "sign": 1
    },
    {
     "label": "What the machines cost",
     "sign": -1
    },
    {
     "label": "Already written off",
     "sign": 1
    }
   ],
   "papers": [
    {
     "text": "Price for the treadmills",
     "n": 15000,
     "line": 0,
     "why": "It's what the buyer agreed to pay.",
     "key": null
    },
    {
     "text": "Price for the weights",
     "n": 9000,
     "line": 0,
     "why": "It's what the buyer agreed to pay.",
     "key": null
    },
    {
     "text": "What the treadmills cost",
     "n": 18000,
     "line": 1,
     "why": "It's what the Mayor paid for them.",
     "key": "selling-business-property:c2"
    },
    {
     "text": "What the weights cost",
     "n": 12000,
     "line": 1,
     "why": "It's what the Mayor paid for them.",
     "key": "selling-business-property:c2"
    },
    {
     "text": "Write-offs taken on the treadmills",
     "n": 12000,
     "line": 2,
     "why": "Past write-offs make the gain bigger.",
     "key": "selling-business-property:c2"
    },
    {
     "text": "Write-offs taken on the weights",
     "n": 8000,
     "line": 2,
     "why": "Past write-offs make the gain bigger.",
     "key": "selling-business-property:c2"
    },
    {
     "text": "Cash from the building swap",
     "n": 20000,
     "line": 3,
     "why": "The swap starts on Form 8824, not with the machines.",
     "key": "selling-business-property:c1"
    },
    {
     "text": "Loss on a golf cart used only for fun",
     "n": 500,
     "line": 3,
     "why": "A loss on something you own for fun doesn't count.",
     "key": "selling-business-property:c6"
    }
   ],
   "ask": "I sent Form 4868 on time, so I got more time. When is my return due now?",
   "draft": {
    "lines": [
     {
      "label": "Gain on the machines",
      "text": "$14,000, regular income",
      "file": "They cost $30,000, and $20,000 was written off. They sold for $24,000.",
      "rule": "Gain on machines is regular income, up to what was written off."
     },
     {
      "label": "Golf cart",
      "text": "$0 deducted",
      "file": "The Mayor used it only for fun and sold it at a $500 loss.",
      "rule": "A loss on something you own for fun doesn't count."
     },
     {
      "label": "Swap deadlines",
      "text": "Both met",
      "file": "The new building was named on day 30, and the Mayor got it on day 150.",
      "rule": "Name the new property in 45 days, and get it within 180."
     },
     {
      "label": "Building swap: taxed now",
      "text": "$0",
      "file": "The gain was $90,000. The Mayor got another building and $20,000 in cash.",
      "rule": "Cash you get in a swap is taxed, up to your gain."
     }
    ],
    "repair": [
     "$20,000",
     "$90,000",
     "$110,000"
    ],
    "bad": 3,
    "why": "The $20,000 of cash is taxed now. The other $70,000 of gain waits.",
    "key": "selling-business-property:c4"
   },
   "due": "who-must-file:c1",
   "twist": {
    "title": "A thought from the Mayor",
    "who": "mayor",
    "says": "The buyer won't pay me for the machines until next year. So I won't pay any tax on them until next year, either. Clever, yes?",
    "q": "When is the $14,000 taxed?",
    "picks": [
     "This year, all of it",
     "Next year, all of it",
     "Half this year, half next year"
    ],
    "why": "The whole gain came from write-offs. That's recapture, and it's taxed in the year of the sale.",
    "key": "selling-business-property:c3"
   },
   "flow": {
    "carry": "Cash from the swap",
    "n": 20000,
    "end": "The cash was taxed now. The rest of the gain waits inside the new building.",
    "first": "Form 8824",
    "last": "Form 1040",
    "hops": [
     {
      "q": "Form 8824 says $20,000 of the swap is taxed now. It was a rental building. Which form takes it?",
      "a": "Form 4797",
      "wrong": [
       "Schedule B",
       "Form 982"
      ],
      "why": "Gains on business and rental property go there.",
      "key": "selling-business-property:c0",
      "n": 20000
     },
     {
      "q": "It's a long-term gain, and there are no losses like it. Where does the $20,000 go next?",
      "a": "Schedule D",
      "wrong": [
       "Schedule C",
       "Schedule SE"
      ],
      "why": "It's treated like a long-term capital gain.",
      "key": "selling-business-property:c5",
      "n": 20000
     }
    ]
   }
  },
  {
   "id": "receipts",
   "who": "red",
   "happy": "talk",
   "name": "Red's shoebox of receipts",
   "kind": "Standard or itemized",
   "start": "standard-or-itemized",
   "says": "I spent a week in the hospital this year. I kept every receipt, too! Can all of this beat the standard deduction?",
   "facts": [
    "Red is single and works for a law firm. His income is $100,000.",
    "His home loan was only used to buy his house.",
    "The standard deduction for him is $16,100."
   ],
   "form": "Schedule A",
   "url": "https://www.irs.gov/forms-pubs/about-schedule-a-form-1040",
   "total": "Itemized deductions",
   "sum": 21000,
   "off": "None of these lines",
   "forms": [
    {
     "name": "Schedule A",
     "what": "Itemized deductions",
     "need": 1,
     "why": "His deductions add up to more than the standard one.",
     "key": "standard-or-itemized:c0"
    },
    {
     "name": "Form 8283",
     "what": "Gifts of property",
     "need": 1,
     "why": "He gave away furniture worth more than $500.",
     "key": "giving-to-charity:c0"
    },
    {
     "name": "Schedule C",
     "what": "One-owner business",
     "need": 0,
     "why": "He works for a law firm. He doesn't own a business.",
     "key": "working-for-yourself:c0"
    },
    {
     "name": "Form 709",
     "what": "Gift tax return",
     "need": 0,
     "why": "The money for his friend was far below $19,000.",
     "key": "gift-tax:c0"
    },
    {
     "name": "Schedule E",
     "what": "Rent and more",
     "need": 0,
     "why": "He lives in his house. He doesn't rent it out.",
     "key": "rental-losses:c0"
    },
    {
     "name": "Form 8863",
     "what": "College credits",
     "need": 0,
     "why": "Nobody in this folder is paying for college.",
     "key": "paying-for-college:c0"
    }
   ],
   "lines": [
    {
     "label": "Medical bills",
     "sign": 1
    },
    {
     "label": "State and local tax",
     "sign": 1
    },
    {
     "label": "Home loan interest",
     "sign": 1
    },
    {
     "label": "Gifts to charity",
     "sign": 1
    },
    {
     "label": "Parts that don't count",
     "sign": -1
    }
   ],
   "papers": [
    {
     "text": "Hospital bills, after insurance paid its part",
     "n": 9500,
     "line": 0,
     "why": "Only the part he paid himself goes here.",
     "key": "standard-or-itemized:c1"
    },
    {
     "text": "7.5% of his income, for the medical bills",
     "n": 7500,
     "line": 4,
     "why": "Medical bills only count above 7.5% of income.",
     "key": "standard-or-itemized:c1"
    },
    {
     "text": "State income tax",
     "n": 6000,
     "line": 1,
     "why": "State income tax goes here.",
     "key": null
    },
    {
     "text": "Property tax on his house",
     "n": 4000,
     "line": 1,
     "why": "It shares a line with state income tax. The two are far below the $40,400 cap.",
     "key": null
    },
    {
     "text": "Interest on his home loan",
     "n": 8000,
     "line": 2,
     "why": "He used the loan to buy the house, so the interest counts.",
     "key": "standard-or-itemized:c4"
    },
    {
     "text": "Cash to a food bank, with a letter",
     "n": 800,
     "line": 3,
     "why": "A food bank is a charity, and he has the letter.",
     "key": null
    },
    {
     "text": "Furniture in good shape for a charity, with a receipt",
     "n": 700,
     "line": 3,
     "why": "It counts at what it's worth now. Form 8283 lists it.",
     "key": "giving-to-charity:c0"
    },
    {
     "text": "0.5% of his income, for the gifts",
     "n": 500,
     "line": 4,
     "why": "From 2026, only gifts above 0.5% of income count.",
     "key": null
    },
    {
     "text": "Gym membership",
     "n": 600,
     "line": 5,
     "why": "He joined to stay in shape, so it isn't medical care.",
     "key": "standard-or-itemized:c2"
    },
    {
     "text": "New suit for work",
     "n": 900,
     "line": 5,
     "why": "Clothes you can wear anywhere aren't deductible.",
     "key": null
    },
    {
     "text": "Money for a friend who lost his job",
     "n": 300,
     "line": 5,
     "why": "A gift to a person isn't a gift to a charity.",
     "key": "giving-to-charity:c1"
    }
   ],
   "ask": "When do I have to send this? I didn't ask for more time.",
   "draft": {
    "lines": [
     {
      "label": "Medical bills",
      "text": "$9,500",
      "file": "His bills were $9,500 after insurance. His income is $100,000.",
      "rule": "Only the part above 7.5% of your income counts."
     },
     {
      "label": "State and local tax",
      "text": "$10,000",
      "file": "He paid $6,000 of state income tax and $4,000 of property tax.",
      "rule": "For 2026, you can deduct up to $40,400 for most people."
     },
     {
      "label": "Home loan interest",
      "text": "$8,000",
      "file": "The loan bought his house. The lender's form says $8,000.",
      "rule": "Interest counts when the loan bought, built or improved your home."
     },
     {
      "label": "Gifts to charity",
      "text": "$1,000",
      "file": "He gave $1,500 in all. His income is $100,000.",
      "rule": "From 2026, only gifts above 0.5% of your income count."
     },
     {
      "label": "New suit",
      "text": "$0",
      "file": "It's a regular suit that he could wear anywhere.",
      "rule": "Regular clothes aren't deductible, even if you wear them to work."
     }
    ],
    "repair": [
     "$2,000",
     "$7,500",
     "$0"
    ],
    "bad": 0,
    "why": "7.5% of $100,000 is $7,500. Only the $2,000 above that counts.",
    "key": "standard-or-itemized:c1"
   },
   "due": "who-must-file:c0",
   "twist": {
    "title": "A letter from the state",
    "who": "red",
    "says": "My state just sent me $900 back from last year's tax. I took the standard deduction last year. Do I have to pay tax on this refund?",
    "q": "What do you tell Red?",
    "picks": [
     "No, none of it is income",
     "Yes, all $900 is income",
     "Yes, half of it is income"
    ],
    "why": "He took the standard deduction last year, so he never deducted that tax. The refund just gives him his own money back.",
    "key": "standard-or-itemized:c3"
   },
   "flow": {
    "carry": "Red's home loan interest",
    "n": 8000,
    "end": "He deducts $21,000 instead of $16,100. The receipts were worth keeping this year.",
    "first": "Form 1098",
    "last": null,
    "hops": [
     {
      "q": "The lender's form says $8,000 of interest. Which form does Red list it on?",
      "a": "Schedule A",
      "wrong": [
       "Schedule B",
       "Schedule E"
      ],
      "why": "With his other deductions, it adds up to $21,000.",
      "key": "standard-or-itemized:c0",
      "n": 21000
     },
     {
      "q": "Schedule A says $21,000. Where does it lower his income?",
      "a": "Form 1040",
      "wrong": [
       "Form 8283",
       "Schedule 3"
      ],
      "why": "It takes the place of the $16,100 standard deduction.",
      "key": "standard-or-itemized:c5",
      "n": 21000
     }
    ]
   }
  },
  {
   "id": "college",
   "who": "mia",
   "happy": "joy",
   "name": "Mia's tuition bill",
   "kind": "Paying for college",
   "start": "paying-for-college",
   "says": "I paid for college with a scholarship, a 529 plan and a loan. How much of the bill can I still use for a credit? I don't want to count anything twice!",
   "facts": [
    "Mia is in her second year, full-time, and she's working on a degree.",
    "Nobody claims her as a dependent. Her income is $40,000.",
    "She took the credit last year for her first year."
   ],
   "form": "Form 8863",
   "url": "https://www.irs.gov/forms-pubs/about-form-8863",
   "total": "Costs left for the credit",
   "sum": 4000,
   "off": "None of these lines",
   "forms": [
    {
     "name": "Form 8863",
     "what": "College credits",
     "need": 1,
     "why": "It figures the American opportunity credit.",
     "key": "paying-for-college:c0"
    },
    {
     "name": "Form 1098-T",
     "what": "The school's tuition form",
     "need": 1,
     "why": "The school sends it. It shows the tuition it was paid.",
     "key": "paying-for-college:c1"
    },
    {
     "name": "Form 1099-Q",
     "what": "Money from a 529 plan",
     "need": 1,
     "why": "Her 529 plan sends it. It shows the $9,300 that came out.",
     "key": "paying-for-college:c8"
    },
    {
     "name": "Form 2441",
     "what": "Day care credit",
     "need": 0,
     "why": "This folder is about college, not day care.",
     "key": "credits-for-families:c0"
    },
    {
     "name": "Form 1098",
     "what": "Home loan interest",
     "need": 0,
     "why": "That one is for a home loan. The school's form is Form 1098-T.",
     "key": "paying-for-college:c1"
    },
    {
     "name": "Form 5329",
     "what": "Extra tax on accounts",
     "need": 0,
     "why": "All of her 529 money paid for college, so there's no extra tax.",
     "key": "retirement-income:c0"
    }
   ],
   "lines": [
    {
     "label": "Tuition and fees",
     "sign": 1
    },
    {
     "label": "Books for class",
     "sign": 1
    },
    {
     "label": "Paid by the scholarship",
     "sign": -1
    },
    {
     "label": "Paid by the 529 plan",
     "sign": -1
    }
   ],
   "papers": [
    {
     "text": "Tuition",
     "n": 9000,
     "line": 0,
     "why": "Tuition counts, no matter who paid it. Tax-free money comes off next.",
     "key": "paying-for-college:c1"
    },
    {
     "text": "Fees that every student has to pay",
     "n": 500,
     "line": 0,
     "why": "Required fees count just like tuition.",
     "key": null
    },
    {
     "text": "Books she needs for class",
     "n": 800,
     "line": 1,
     "why": "For this credit, books count even from another store.",
     "key": null
    },
    {
     "text": "Tax-free scholarship for tuition",
     "n": 3000,
     "line": 2,
     "why": "Tuition paid with tax-free money can't count.",
     "key": "paying-for-college:c2"
    },
    {
     "text": "529 money that went to tuition",
     "n": 3300,
     "line": 3,
     "why": "One bill can't get two tax breaks.",
     "key": null
    },
    {
     "text": "529 money that went to room and meals",
     "n": 6000,
     "line": 4,
     "why": "It's a fine use of 529 money, but it doesn't touch the credit.",
     "key": "paying-for-college:c3"
    },
    {
     "text": "Student loan that paid some of the tuition",
     "n": 2000,
     "line": 4,
     "why": "She'll pay it back, so it's like her own money. Don't take it off.",
     "key": "paying-for-college:c4"
    },
    {
     "text": "Bus pass",
     "n": 400,
     "line": 4,
     "why": "Getting to school doesn't count for a credit.",
     "key": null
    }
   ],
   "ask": "When do I have to send this? I didn't ask for more time.",
   "draft": {
    "lines": [
     {
      "label": "Tuition paid by the 529",
      "text": "Not counted",
      "file": "The 529 plan paid $3,300 of the tuition.",
      "rule": "The same bill can't be used for a 529 and a credit."
     },
     {
      "label": "Tuition paid by the loan",
      "text": "Counted",
      "file": "She borrowed $2,000 for tuition.",
      "rule": "Borrowed money counts as money you paid."
     },
     {
      "label": "American opportunity credit",
      "text": "$4,000",
      "file": "She has $4,000 of costs left for the credit.",
      "rule": "It's all of the first $2,000, and 25% of the next $2,000."
     },
     {
      "label": "529 money for room and meals",
      "text": "Not taxed",
      "file": "It paid $6,000 for room and meals. She's a full-time student.",
      "rule": "Room and meals are fine for 529 money if you're at least a half-time student."
     }
    ],
    "repair": [
     "$2,500",
     "$2,000",
     "$1,000"
    ],
    "bad": 2,
    "why": "All of the first $2,000, plus 25% of the next $2,000, is $2,500.",
    "key": "paying-for-college:c5"
   },
   "due": "who-must-file:c0",
   "twist": {
    "title": "A call from Zoe",
    "who": "zoe",
    "says": "I finished college years ago, but I'm taking one class for my job. Can I get the same credit as Mia?",
    "q": "What do you tell Zoe?",
    "picks": [
     "Not that one, but maybe lifetime learning",
     "Yes, the same one, up to $2,500",
     "No, one class never counts"
    ],
    "why": "Mia's credit is only for the first four years of college. The lifetime learning credit works for one class.",
    "key": "paying-for-college:c6"
   },
   "flow": {
    "carry": "Mia's college money",
    "n": 9500,
    "end": "One tuition bill turned into $2,500 of credit, and nothing was counted twice.",
    "first": "Form 1098-T",
    "last": "Form 1040",
    "hops": [
     {
      "q": "The school's form shows $9,500 of tuition and fees. Which form figures the credit?",
      "a": "Form 8863",
      "wrong": [
       "Form 2441",
       "Schedule A"
      ],
      "why": "After books and tax-free money, $4,000 is left. The credit is $2,500.",
      "key": "paying-for-college:c0",
      "n": 2500
     },
     {
      "q": "Part of it can be refunded, so $1,000 goes straight to Form 1040. Where does the other $1,500 stop first?",
      "a": "Schedule 3",
      "wrong": [
       "Schedule 1",
       "Schedule 2"
      ],
      "why": "That part can only lower her tax, so it joins the other credits.",
      "key": "paying-for-college:c7",
      "n": 1500
     }
    ]
   }
  },
  {
   "id": "daycare",
   "who": "dad",
   "happy": "joy",
   "name": "Dad's day care bills",
   "kind": "Credits for a child",
   "start": "credits-for-families",
   "says": "Tess turned 13 on July 1! I paid for care all year so I could work, and she went to camp. My job's care plan paid some of it back. What counts?",
   "facts": [
    "Tess lives with Dad, and he's head of household.",
    "Dad's income is $100,000.",
    "The care plan's money was tax-free."
   ],
   "form": "Form 2441",
   "url": "https://www.irs.gov/forms-pubs/about-form-2441",
   "total": "Costs that count",
   "sum": 2000,
   "off": "None of these lines",
   "forms": [
    {
     "name": "Form 2441",
     "what": "Day care credit",
     "need": 1,
     "why": "He paid for care so he could work, before Tess turned 13.",
     "key": "credits-for-families:c0"
    },
    {
     "name": "Schedule 8812",
     "what": "Child tax credit",
     "need": 1,
     "why": "Tess is under 17, so he can take the child tax credit.",
     "key": "credits-for-families:c1"
    },
    {
     "name": "Form 8863",
     "what": "College credits",
     "need": 0,
     "why": "Tess isn't in college.",
     "key": "paying-for-college:c0"
    },
    {
     "name": "Schedule A",
     "what": "Itemized deductions",
     "need": 0,
     "why": "Day care is a credit. It isn't an itemized deduction.",
     "key": "standard-or-itemized:c0"
    },
    {
     "name": "Form 8962",
     "what": "Health insurance credit",
     "need": 0,
     "why": "This folder isn't about health insurance.",
     "key": "health-insurance-and-other-credits:c0"
    }
   ],
   "lines": [
    {
     "label": "Sitters and after-school care",
     "sign": 1
    },
    {
     "label": "Day camps",
     "sign": 1
    },
    {
     "label": "Paid back by his job's plan",
     "sign": -1
    }
   ],
   "papers": [
    {
     "text": "After-school care, January to May",
     "n": 1800,
     "line": 0,
     "why": "She was 12, and it let him work.",
     "key": "credits-for-families:c2"
    },
    {
     "text": "A sitter on workdays in June",
     "n": 700,
     "line": 0,
     "why": "She was still 12, and it let him work.",
     "key": "credits-for-families:c2"
    },
    {
     "text": "Soccer day camp in June",
     "n": 500,
     "line": 1,
     "why": "A day camp counts, even if it's all about soccer.",
     "key": "credits-for-families:c3"
    },
    {
     "text": "Tax-free money from the care plan",
     "n": 1000,
     "line": 2,
     "why": "He can't count money that he got back tax-free.",
     "key": "credits-for-families:c4"
    },
    {
     "text": "After-school care, September to December",
     "n": 1200,
     "line": 3,
     "why": "She was already 13.",
     "key": "credits-for-families:c2"
    },
    {
     "text": "A week of overnight camp in June",
     "n": 900,
     "line": 3,
     "why": "Overnight camp never counts.",
     "key": "credits-for-families:c3"
    },
    {
     "text": "A sitter for a night at the movies",
     "n": 100,
     "line": 3,
     "why": "He wasn't working, so it doesn't count.",
     "key": "credits-for-families:c3"
    },
    {
     "text": "Math tutor",
     "n": 300,
     "line": 3,
     "why": "Tutoring is for learning. It isn't care.",
     "key": "credits-for-families:c3"
    }
   ],
   "ask": "I sent Form 4868 on time, so I got more time. When is my return due now?",
   "draft": {
    "lines": [
     {
      "label": "Child tax credit",
      "text": "$2,200",
      "file": "Tess is 13, and she lives with Dad.",
      "rule": "For 2026, it's $2,200 for each child who's under 17 at the end of the year."
     },
     {
      "label": "Care costs that count",
      "text": "$3,200",
      "file": "He paid $3,000 before July 1 and $1,200 after. The plan paid back $1,000.",
      "rule": "Count care before the 13th birthday, less what a tax-free plan paid."
     },
     {
      "label": "Care credit rate",
      "text": "22%",
      "file": "His income is $100,000.",
      "rule": "It's 35% up to $75,000. It loses a point for each $2,000 above that, or part of it."
     },
     {
      "label": "Overnight camp",
      "text": "$0",
      "file": "Tess spent a week at overnight camp for $900.",
      "rule": "Overnight camp never counts."
     }
    ],
    "repair": [
     "$2,000",
     "$4,200",
     "$3,000"
    ],
    "bad": 1,
    "why": "The fall bills came after her birthday. $3,000 less $1,000 is $2,000.",
    "key": "credits-for-families:c4"
   },
   "due": "who-must-file:c1",
   "twist": {
    "title": "A plan for next year",
    "who": "dad",
    "says": "My job will let me put $2,000 of next year's pay in its care plan, tax-free. I'll use it for Tess's after-school care!",
    "q": "What do you tell Dad?",
    "picks": [
     "It won't work, because Tess is too old",
     "Great, all $2,000 is tax-free",
     "Half of it can be tax-free"
    ],
    "why": "The plan uses the same age limit as the credit. Tess is healthy, and she's over 12, so her care doesn't count.",
    "key": "credits-for-families:c5"
   },
   "flow": {
    "carry": "Dad's care costs",
    "n": 2000,
    "end": "Two credits, $440 and $2,200, took two roads to the same Form 1040.",
    "first": "Form 2441",
    "last": "Form 1040",
    "hops": [
     {
      "q": "22% of $2,000 is $440. Which form takes that credit next?",
      "a": "Schedule 3",
      "wrong": [
       "Schedule 1",
       "Schedule C"
      ],
      "why": "Schedule 3 collects many of the credits.",
      "key": "credits-for-families:c6",
      "n": 440
     },
     {
      "q": "His other credit joins it on Form 1040. Which form figures the $2,200 child tax credit?",
      "a": "Schedule 8812",
      "wrong": [
       "Form 8863",
       "Form 8606"
      ],
      "why": "It has its own form, and it goes straight to Form 1040.",
      "key": "credits-for-families:c1",
      "n": 2200
     }
    ]
   }
  },
  {
   "id": "retired",
   "who": "grandma",
   "happy": "joy",
   "name": "Grandma's retirement mail",
   "kind": "Required withdrawals",
   "start": "retirement-income",
   "says": "I turned 75, and I have two regular IRAs and a Roth. I took some money out last year, but I think I got the required amount wrong. Oh dear!",
   "facts": [
    "It's January 2027. This folder is about 2026.",
    "Grandma never put money in her IRAs that she'd already paid tax on.",
    "Her IRA sent the charity's money straight to the food bank."
   ],
   "form": "Form 5329",
   "url": "https://www.irs.gov/forms-pubs/about-form-5329",
   "total": "Still short for 2026",
   "sum": 4000,
   "off": "None of these lines",
   "forms": [
    {
     "name": "Form 5329",
     "what": "Extra tax on accounts",
     "need": 1,
     "why": "She didn't take out enough, and this form reports that.",
     "key": "retirement-income:c0"
    },
    {
     "name": "Form 1099-R",
     "what": "Money from retirement",
     "need": 1,
     "why": "Her IRA sends it to show what came out.",
     "key": "retirement-income:c1"
    },
    {
     "name": "Form 8606",
     "what": "IRA money already taxed",
     "need": 0,
     "why": "She never put in money that was already taxed.",
     "key": "retirement-income:c2"
    },
    {
     "name": "Schedule SE",
     "what": "Self-employment tax",
     "need": 0,
     "why": "IRA money isn't pay for work.",
     "key": "working-for-yourself:c1"
    },
    {
     "name": "Form 709",
     "what": "Gift tax return",
     "need": 0,
     "why": "Money for a charity isn't a reason to file it here.",
     "key": "gift-tax:c0"
    }
   ],
   "lines": [
    {
     "label": "Required for 2026",
     "sign": 1
    },
    {
     "label": "Paid to Grandma in 2026",
     "sign": -1
    },
    {
     "label": "Sent straight to charity in 2026",
     "sign": -1
    }
   ],
   "papers": [
    {
     "text": "Required amount from her bigger IRA",
     "n": 4000,
     "line": 0,
     "why": "Figure each regular IRA, and then add them up.",
     "key": "retirement-income:c4"
    },
    {
     "text": "Required amount from her smaller IRA",
     "n": 2000,
     "line": 0,
     "why": "Figure each regular IRA, and then add them up.",
     "key": "retirement-income:c4"
    },
    {
     "text": "Cash from her bigger IRA in July",
     "n": 1200,
     "line": 1,
     "why": "It came out in 2026, so it counts.",
     "key": null
    },
    {
     "text": "Food bank gift, straight from her bigger IRA",
     "n": 800,
     "line": 2,
     "why": "It counts toward the required amount, and it isn't income.",
     "key": "retirement-income:c5"
    },
    {
     "text": "Cash from her own Roth IRA",
     "n": 2500,
     "line": 3,
     "why": "A Roth can't cover what a regular IRA requires.",
     "key": "retirement-income:c3"
    },
    {
     "text": "Her pension from the library",
     "n": 9000,
     "line": 3,
     "why": "A pension can't cover what an IRA requires.",
     "key": null
    },
    {
     "text": "Social Security",
     "n": 20000,
     "line": 3,
     "why": "It doesn't come from an IRA, so it can't count here.",
     "key": null
    }
   ],
   "ask": "When is my 2026 return due? I didn't ask for more time.",
   "draft": {
    "lines": [
     {
      "label": "Still short for 2026",
      "text": "$4,000",
      "file": "She had to take out $6,000. $1,200 went to her, and $800 went to the food bank.",
      "rule": "Withdrawals from regular IRAs count. So do gifts sent straight to charity."
     },
     {
      "label": "Penalty if she fixes it in time",
      "text": "$400",
      "file": "She was $4,000 short, and she'll take it out this week.",
      "rule": "It's 25%, or 10% if you fix it in time. The IRS can also drop it."
     },
     {
      "label": "Roth IRA",
      "text": "Doesn't help",
      "file": "She took $2,500 from her own Roth IRA.",
      "rule": "Your own Roth has no required withdrawals."
     },
     {
      "label": "Food bank gift",
      "text": "$800 of income",
      "file": "She's 75, and her IRA sent $800 straight to the food bank.",
      "rule": "From age 70 and a half, a gift straight from an IRA to charity isn't income."
     }
    ],
    "repair": [
     "$0 of income",
     "$400 of income",
     "$200 of income"
    ],
    "bad": 3,
    "why": "The $800 went straight to the food bank, so none of it is income.",
    "key": "retirement-income:c5"
   },
   "due": "who-must-file:c0",
   "twist": {
    "title": "Grandma is worried",
    "who": "grandma",
    "says": "I was sick in December, so I forgot the rest. I can take out the $4,000 today. Is it too late to fix this?",
    "q": "What do you tell Grandma?",
    "picks": [
     "Take it out, and ask the IRS to drop the penalty",
     "It's too late, and she owes 25%",
     "Skip it, and take double next year"
    ],
    "why": "The IRS can drop the penalty for a good reason, like being sick, if she fixes it. She asks on Form 5329.",
    "key": "retirement-income:c6"
   },
   "flow": {
    "carry": "The money Grandma missed",
    "n": 4000,
    "end": "If the IRS drops the penalty, that $400 goes away. The late money is income in 2027.",
    "first": "Form 5329",
    "last": "Form 1040",
    "hops": [
     {
      "q": "Say the IRS doesn't drop it. 10% of $4,000 is $400. Which form takes that extra tax next?",
      "a": "Schedule 2",
      "wrong": [
       "Schedule 1",
       "Schedule 3"
      ],
      "why": "Schedule 2 collects extra taxes.",
      "key": "retirement-income:c7",
      "n": 400
     },
     {
      "q": "$2,000 came out of her bigger IRA in 2026. Which form tells the IRS about it?",
      "a": "Form 1099-R",
      "wrong": [
       "Form 1098",
       "Form W-2"
      ],
      "why": "Both Grandma and the IRS get a copy.",
      "key": "retirement-income:c1",
      "n": 2000
     }
    ]
   }
  },
  {
   "id": "insurance",
   "who": "remy",
   "happy": "joy",
   "name": "Remy's insurance help",
   "kind": "Health insurance credit",
   "start": "health-insurance-and-other-credits",
   "says": "The Marketplace helped pay for my health insurance. I told them I'd make $30,000, but then I got a second job. Am I in trouble?",
   "facts": [
    "Remy is single and lives alone.",
    "He has the plan the credit is based on. It costs $7,200 a year.",
    "Both jobs treat him as an employee."
   ],
   "form": "Form 8962",
   "url": "https://www.irs.gov/forms-pubs/about-form-8962",
   "total": "Household income",
   "sum": 40000,
   "off": "None of these lines",
   "forms": [
    {
     "name": "Form 8962",
     "what": "Health insurance credit",
     "need": 1,
     "why": "It compares the help he got with the help he should've had.",
     "key": "health-insurance-and-other-credits:c0"
    },
    {
     "name": "Form 1095-A",
     "what": "The Marketplace's form",
     "need": 1,
     "why": "It shows what was paid for his insurance each month.",
     "key": "health-insurance-and-other-credits:c1"
    },
    {
     "name": "Schedule SE",
     "what": "Self-employment tax",
     "need": 0,
     "why": "Both jobs treat him as an employee.",
     "key": "working-for-yourself:c1"
    },
    {
     "name": "Form 5329",
     "what": "Extra tax on accounts",
     "need": 0,
     "why": "He didn't touch a retirement account.",
     "key": "retirement-income:c0"
    },
    {
     "name": "Schedule 8812",
     "what": "Child tax credit",
     "need": 0,
     "why": "He lives alone and has no children.",
     "key": "credits-for-families:c1"
    }
   ],
   "lines": [
    {
     "label": "Pay",
     "sign": 1
    },
    {
     "label": "Interest",
     "sign": 1
    },
    {
     "label": "Taken off his income",
     "sign": -1
    }
   ],
   "papers": [
    {
     "text": "Pay from his first job",
     "n": 30600,
     "line": 0,
     "why": "Pay is part of his income.",
     "key": null
    },
    {
     "text": "Pay from his second job",
     "n": 8400,
     "line": 0,
     "why": "This is the income he didn't expect.",
     "key": null
    },
    {
     "text": "Interest from his bank",
     "n": 400,
     "line": 1,
     "why": "Regular interest is part of his income.",
     "key": null
    },
    {
     "text": "Tax-free interest from a city bond",
     "n": 1600,
     "line": 1,
     "why": "It isn't taxed, but it still counts for this credit.",
     "key": "health-insurance-and-other-credits:c2"
    },
    {
     "text": "Student loan interest he paid",
     "n": 1000,
     "line": 2,
     "why": "It comes off his income first, so it helps here, too.",
     "key": "health-insurance-and-other-credits:c3"
    },
    {
     "text": "Birthday money from his mom",
     "n": 500,
     "line": 3,
     "why": "A gift isn't income.",
     "key": null
    },
    {
     "text": "Help the Marketplace paid early",
     "n": 5349,
     "line": 3,
     "why": "It isn't income. He settles it up later on this form.",
     "key": "health-insurance-and-other-credits:c4"
    },
    {
     "text": "What his plan costs for the year",
     "n": 7200,
     "line": 3,
     "why": "It's used later on the form, but it isn't income.",
     "key": null
    }
   ],
   "ask": "When do I have to send this? I didn't ask for more time.",
   "draft": {
    "lines": [
     {
      "label": "Household income",
      "text": "$40,000",
      "file": "Pay was $39,000, and interest was $2,000. He took $1,000 off.",
      "rule": "Tax-free interest counts, too."
     },
     {
      "label": "His credit for the year",
      "text": "$3,764",
      "file": "The plan costs $7,200. At his income, his own share is $3,436.",
      "rule": "The credit is the plan's cost, less your own share."
     },
     {
      "label": "Help paid early",
      "text": "$5,349",
      "file": "The Marketplace's form says $5,349.",
      "rule": "The amount comes from Form 1095-A."
     },
     {
      "label": "To pay back",
      "text": "$0",
      "file": "$5,349 was paid early. His credit for the year is $3,764.",
      "rule": "Starting in 2026, you pay back all of the extra. There's no cap."
     }
    ],
    "repair": [
     "$1,585",
     "$3,764",
     "$5,349"
    ],
    "bad": 3,
    "why": "$5,349 less $3,764 is $1,585. He has to pay back all of the extra.",
    "key": "health-insurance-and-other-credits:c4"
   },
   "due": "who-must-file:c0",
   "twist": {
    "title": "Remy has a question",
    "who": "remy",
    "says": "Whoa. What if I'd made $64,000 this year? Four times the poverty line is $62,600 for me.",
    "q": "What would happen to the $5,349?",
    "picks": [
     "He'd pay back all of it",
     "He'd pay back half of it",
     "He'd get to keep it"
    ],
    "why": "Above four times the poverty line, there's no credit for 2026. So all of the early help gets paid back.",
    "key": "health-insurance-and-other-credits:c5"
   },
   "flow": {
    "carry": "Remy's early help",
    "n": 5349,
    "end": "Next time, he'll tell the Marketplace about a new job right away.",
    "first": "Form 1095-A",
    "last": "Form 1040",
    "hops": [
     {
      "q": "The Marketplace's form says $5,349 was paid early. Which form compares it with his real credit?",
      "a": "Form 8962",
      "wrong": [
       "Form 8863",
       "Schedule A"
      ],
      "why": "His real credit is $3,764, so $1,585 was too much.",
      "key": "health-insurance-and-other-credits:c0",
      "n": 1585
     },
     {
      "q": "He owes $1,585 back. Which form carries it to his return?",
      "a": "Schedule 2",
      "wrong": [
       "Schedule 1",
       "Schedule 3"
      ],
      "why": "It gets added to his tax, so it goes on Schedule 2.",
      "key": "health-insurance-and-other-credits:c6",
      "n": 1585
     }
    ]
   }
  },
  {
   "id": "paris",
   "who": "zoe",
   "happy": "joy",
   "name": "Zoe's year in Paris",
   "kind": "Earning money abroad",
   "start": "earning-money-abroad",
   "says": "I worked in Paris all year, except for one week in New York! France already taxed my pay. Do I have to pay the U.S., too?",
   "facts": [
    "Zoe is a U.S. citizen, and she spent 358 days abroad in 2026.",
    "She works for a French company as an employee.",
    "She keeps her foreign bank accounts in a different folder."
   ],
   "form": "Form 2555",
   "url": "https://www.irs.gov/forms-pubs/about-form-2555",
   "total": "Pay earned abroad",
   "sum": 100000,
   "off": "None of these lines",
   "forms": [
    {
     "name": "Form 2555",
     "what": "Leaves out foreign pay",
     "need": 1,
     "why": "She lived and worked abroad long enough to leave her pay out.",
     "key": "earning-money-abroad:c0"
    },
    {
     "name": "Schedule 1",
     "what": "Other income and minuses",
     "need": 1,
     "why": "It carries the left-out amount to her return.",
     "key": "earning-money-abroad:c2"
    },
    {
     "name": "Form 1116",
     "what": "Credit for foreign tax",
     "need": 0,
     "why": "Her foreign pay is all left out, so she can't use that tax for a credit, too.",
     "key": "earning-money-abroad:c1"
    },
    {
     "name": "Schedule SE",
     "what": "Self-employment tax",
     "need": 0,
     "why": "She's an employee, so she doesn't work for herself.",
     "key": "working-for-yourself:c1"
    },
    {
     "name": "Form 1099-NEC",
     "what": "Pay for work",
     "need": 0,
     "why": "She's an employee of a French company.",
     "key": "side-money:c2"
    }
   ],
   "lines": [
    {
     "label": "Pay and bonus",
     "sign": 1
    },
    {
     "label": "Housing her job paid for",
     "sign": 1
    },
    {
     "label": "Pay for work in the U.S.",
     "sign": -1
    }
   ],
   "papers": [
    {
     "text": "Pay for the whole year",
     "n": 86000,
     "line": 0,
     "why": "Start with all of it. The New York week comes off next.",
     "key": null
    },
    {
     "text": "Bonus for her work in Paris",
     "n": 5000,
     "line": 0,
     "why": "It's pay for work abroad.",
     "key": null
    },
    {
     "text": "Rent her job paid for her Paris apartment",
     "n": 11000,
     "line": 1,
     "why": "It's a part of her pay, even though it isn't cash.",
     "key": null
    },
    {
     "text": "The part of her pay for the New York week",
     "n": 2000,
     "line": 2,
     "why": "She did that work in the U.S., so it can't be left out.",
     "key": "earning-money-abroad:c3"
    },
    {
     "text": "Interest from her bank in Ohio",
     "n": 600,
     "line": 3,
     "why": "Interest isn't pay for work.",
     "key": "earning-money-abroad:c4"
    },
    {
     "text": "Dividends from a French company",
     "n": 300,
     "line": 3,
     "why": "Dividends aren't pay for work, even from France.",
     "key": "earning-money-abroad:c4"
    },
    {
     "text": "Tax she paid to France on her pay",
     "n": 25000,
     "line": 3,
     "why": "It's a tax, not pay. It can't be used for a credit here, either.",
     "key": "earning-money-abroad:c5"
    }
   ],
   "ask": "I live and work in Paris, and I didn't ask for more time. When is my return due?",
   "draft": {
    "lines": [
     {
      "label": "Days abroad",
      "text": "358, enough",
      "file": "She was in New York for one week.",
      "rule": "One way to pass is 330 full days abroad in 12 months in a row."
     },
     {
      "label": "Pay left out",
      "text": "$100,000",
      "file": "She earned $102,000, and $2,000 of it was for work in New York.",
      "rule": "For 2026, you can leave out up to $132,900 of pay you earned abroad."
     },
     {
      "label": "Credit for French tax on that pay",
      "text": "$13,000",
      "file": "All of her foreign pay was already left out of income.",
      "rule": "You can't take a credit for tax on pay that you left out."
     },
     {
      "label": "Interest from Ohio",
      "text": "$600, taxed",
      "file": "Her bank in Ohio paid her $600.",
      "rule": "Only pay for work can be left out."
     }
    ],
    "repair": [
     "$0",
     "$25,000",
     "$2,000"
    ],
    "bad": 2,
    "why": "She left out all of that pay, so its French tax can't give her a credit, too.",
    "key": "earning-money-abroad:c5"
   },
   "due": "who-must-file:c2",
   "twist": {
    "title": "What about the other way?",
    "who": "zoe",
    "says": "Say I don't leave my pay out. The U.S. tax on it would be about $13,000, and I paid France $25,000. What would the credit do?",
    "q": "What would the foreign tax credit do?",
    "picks": [
     "Wipe out the U.S. tax on that pay",
     "Give her the whole $25,000 back",
     "Nothing, so she'd pay both taxes"
    ],
    "why": "The credit can cover all of the U.S. tax on that pay, but it can't go above it. She has to pick one way for the same pay.",
    "key": "earning-money-abroad:c6"
   },
   "flow": {
    "carry": "Zoe's Paris pay",
    "n": 100000,
    "end": "Her Paris pay went on the return, and then it came right back off. She still had to file.",
    "first": "Form 2555",
    "last": null,
    "hops": [
     {
      "q": "Form 2555 says to leave out $100,000. Which form takes that minus next?",
      "a": "Schedule 1",
      "wrong": [
       "Schedule 2",
       "Schedule B"
      ],
      "why": "It goes there as a minus, next to other kinds of income.",
      "key": "earning-money-abroad:c2",
      "n": 100000
     },
     {
      "q": "Of her pay, only the New York week is still taxed. Where does it all come together?",
      "a": "Form 1040",
      "wrong": [
       "Form 1116",
       "Schedule 3"
      ],
      "why": "Her whole pay is listed there, and the $100,000 comes off.",
      "key": "earning-money-abroad:c0",
      "n": 2000
     }
    ]
   }
  },
  {
   "id": "gifts",
   "who": "principal",
   "happy": "nod",
   "name": "The principal's big gifts",
   "kind": "Gift tax",
   "start": "gift-tax",
   "says": "I had a good year, so I helped my family. I gave away cash and a car, and I paid a tuition bill. I lent some money, too. Do I owe a gift tax?",
   "facts": [
    "The principal gave it alone. The couple isn't splitting gifts.",
    "The principal's spouse is a U.S. citizen.",
    "These are the principal's first big gifts."
   ],
   "form": "Form 709",
   "url": "https://www.irs.gov/forms-pubs/about-form-709",
   "total": "Taxable gifts",
   "sum": 27000,
   "off": "None of these lines",
   "forms": [
    {
     "name": "Form 709",
     "what": "Gift tax return",
     "need": 1,
     "why": "Two of the gifts were above $19,000.",
     "key": "gift-tax:c0"
    },
    {
     "name": "Schedule B",
     "what": "Interest and dividends",
     "need": 1,
     "why": "The loan paid more than $1,500 of interest.",
     "key": "gift-tax:c1"
    },
    {
     "name": "Form 8283",
     "what": "Gifts of property",
     "need": 0,
     "why": "That's for gifts to charity. The car went to a nephew.",
     "key": "giving-to-charity:c0"
    },
    {
     "name": "Form 8863",
     "what": "College credits",
     "need": 0,
     "why": "The niece isn't the principal's dependent.",
     "key": "paying-for-college:c0"
    },
    {
     "name": "Form 1098-T",
     "what": "The school's tuition form",
     "need": 0,
     "why": "The school sends that to the student.",
     "key": "paying-for-college:c1"
    }
   ],
   "lines": [
    {
     "label": "Gifts of cash",
     "sign": 1
    },
    {
     "label": "Gifts of property",
     "sign": 1
    },
    {
     "label": "The yearly amount",
     "sign": -1
    }
   ],
   "papers": [
    {
     "text": "Cash to a niece",
     "n": 40000,
     "line": 0,
     "why": "It's a gift of cash, and it's above $19,000.",
     "key": "gift-tax:c3"
    },
    {
     "text": "A car for a nephew, at what it was worth",
     "n": 25000,
     "line": 1,
     "why": "Property counts at what it's worth on the day of the gift.",
     "key": null
    },
    {
     "text": "The yearly amount for the niece",
     "n": 19000,
     "line": 2,
     "why": "You get $19,000 for each person in 2026.",
     "key": "gift-tax:c3"
    },
    {
     "text": "The yearly amount for the nephew",
     "n": 19000,
     "line": 2,
     "why": "You get $19,000 for each person in 2026.",
     "key": "gift-tax:c3"
    },
    {
     "text": "The niece's tuition, paid straight to her college",
     "n": 12000,
     "line": 3,
     "why": "Tuition paid straight to a school isn't counted as a gift.",
     "key": "gift-tax:c2"
    },
    {
     "text": "A necklace for the principal's spouse",
     "n": 30000,
     "line": 3,
     "why": "Gifts to a spouse who's a U.S. citizen have no limit.",
     "key": "gift-tax:c4"
    },
    {
     "text": "A loan to a brother, who's paying it back",
     "n": 35000,
     "line": 3,
     "why": "A real loan isn't a gift.",
     "key": "gift-tax:c5"
    },
    {
     "text": "Interest the brother paid on the loan",
     "n": 1800,
     "line": 3,
     "why": "It's income, so it goes on Schedule B.",
     "key": "gift-tax:c1"
    }
   ],
   "ask": "I sent Form 4868 for my income tax, so I got more time. When is my gift tax return due now?",
   "draft": {
    "lines": [
     {
      "label": "Taxable gifts",
      "text": "$27,000",
      "file": "The niece got $40,000, and the nephew got a $25,000 car.",
      "rule": "Take $19,000 off for each person in 2026."
     },
     {
      "label": "Gift tax to pay now",
      "text": "$10,800",
      "file": "The taxable gifts are $27,000. They're the first big ones.",
      "rule": "No tax is due until you've used up your lifetime amount, $15,000,000."
     },
     {
      "label": "Tuition",
      "text": "$0",
      "file": "The principal paid $12,000 straight to the college.",
      "rule": "Tuition paid straight to a school doesn't count as a gift."
     },
     {
      "label": "Income for the niece",
      "text": "$0",
      "file": "She got $40,000 in cash.",
      "rule": "The person who gets a gift doesn't owe income tax on it."
     },
     {
      "label": "Who files the gift tax return",
      "text": "The principal",
      "file": "The principal gave the money and the car.",
      "rule": "The person who gives files Form 709."
     }
    ],
    "repair": [
     "$0",
     "$27,000",
     "$5,400"
    ],
    "bad": 1,
    "why": "The $27,000 only uses up a little of the $15,000,000. No tax is due now.",
    "key": "gift-tax:c7"
   },
   "due": "gift-tax:c8",
   "twist": {
    "title": "An idea from the spouse",
    "who": "principal",
    "says": "My spouse says we could split the gifts, so each of us gave half. How much would be above the yearly amounts then?",
    "q": "Split $40,000 and $25,000. What's left?",
    "picks": [
     "$2,000, with $1,000 for each of them",
     "$27,000, the same as before",
     "$13,500 for each of them"
    ],
    "why": "Each one gave the niece $20,000. That's $1,000 over. Half of the car is $12,500, so nothing is over.",
    "key": "gift-tax:c6"
   },
   "flow": {
    "carry": "The niece's gift",
    "n": 40000,
    "end": "The gift itself never went on an income tax return. Only the money it earned did.",
    "first": "Form 709",
    "last": null,
    "hops": [
     {
      "q": "The niece buys stock with the $40,000, and it pays her $1,900 of dividends. Which form lists those?",
      "a": "Schedule B",
      "wrong": [
       "Form 709",
       "Schedule A"
      ],
      "why": "Dividends above $1,500 are listed there.",
      "key": "interest-and-dividends:c0",
      "n": 1900
     },
     {
      "q": "Now she does her own tax return. Where do the dividends end up?",
      "a": "Form 1040",
      "wrong": [
       "Form 8283",
       "Form 5329"
      ],
      "why": "The $1,900 of dividends is income. The $40,000 gift isn't.",
      "key": "gift-tax:c9",
      "n": 1900
     }
    ]
   }
  }
 ],
 "forms": [
  {
   "name": "Form W-2",
   "title": "Wage and Tax Statement",
   "who": "An employer, one for each worker",
   "when": "To the worker by January 31",
   "put": "The year's pay, and the tax held back",
   "next": "You put it on Form 1040",
   "url": "https://www.irs.gov/forms-pubs/about-form-w-2",
   "pages": [
    "form-w-2"
   ],
   "note": "2027 version, the worker's copy"
  },
  {
   "name": "Form 1099-NEC",
   "title": "Nonemployee Compensation",
   "who": "A business that paid $2,000 or more in 2026 to a worker who isn't an employee",
   "when": "To the worker by January 31",
   "put": "What the worker was paid",
   "next": "The worker reports it, usually on Schedule C",
   "url": "https://www.irs.gov/forms-pubs/about-form-1099-nec",
   "pages": [
    "form-1099-nec"
   ],
   "note": "December 2026 version, the contractor's copy"
  },
  {
   "name": "Form 1099-DIV",
   "title": "Dividends and Distributions",
   "who": "A company or fund that paid you dividends",
   "when": "To you by January 31",
   "put": "The dividends it paid you",
   "next": "You list them on Schedule B or Form 1040",
   "url": "https://www.irs.gov/forms-pubs/about-form-1099-div",
   "pages": [
    "form-1099-div"
   ],
   "note": "January 2024 version, the owner's copy"
  },
  {
   "name": "Schedule B",
   "title": "Interest and Ordinary Dividends",
   "who": "A person with more than $1,500 of interest or dividends",
   "when": "April 15, with Form 1040",
   "put": "Each bank and company that paid you",
   "next": "The totals go to Form 1040",
   "url": "https://www.irs.gov/forms-pubs/about-schedule-b-form-1040",
   "pages": [
    "schedule-b"
   ],
   "note": "2026 version"
  },
  {
   "name": "Schedule C",
   "title": "Profit or Loss From Business",
   "who": "A person who owns a business alone",
   "when": "April 15, with Form 1040",
   "put": "Sales and business costs",
   "next": "The profit goes to Form 1040 and Schedule SE",
   "url": "https://www.irs.gov/forms-pubs/about-schedule-c-form-1040",
   "pages": [
    "schedule-c"
   ],
   "note": "2026 version"
  },
  {
   "name": "Schedule SE",
   "title": "Self-Employment Tax",
   "who": "A person who works for themselves and nets $400 or more",
   "when": "April 15, with Form 1040",
   "put": "Profit from work",
   "next": "The tax is added on Form 1040, and half comes off income",
   "url": "https://www.irs.gov/forms-pubs/about-schedule-se-form-1040",
   "pages": [
    "schedule-se"
   ],
   "note": "2026 version, page 1"
  },
  {
   "name": "Form 941",
   "title": "Employer's Quarterly Tax Return",
   "who": "A business with employees",
   "when": "Every three months, by the end of the next month",
   "put": "Pay, tax held back, and Social Security and Medicare",
   "next": "The year's totals should match the W-2s",
   "url": "https://www.irs.gov/forms-pubs/about-form-941",
   "pages": [
    "form-941"
   ],
   "note": "March 2026 version, page 1"
  },
  {
   "name": "Form 8995",
   "title": "Qualified Business Income Deduction",
   "who": "A business owner whose income isn't too high",
   "when": "April 15, with Form 1040",
   "put": "Business profit, after a few deductions",
   "next": "Up to 20% comes off on Form 1040",
   "url": "https://www.irs.gov/forms-pubs/about-form-8995",
   "pages": [
    "form-8995"
   ],
   "note": "2025 version. The 2026 one wasn't out yet"
  },
  {
   "name": "Schedule E",
   "title": "Supplemental Income and Loss",
   "who": "A person with rent, royalties, or a share of a business",
   "when": "April 15, with Form 1040",
   "put": "Rent, and what the rental cost",
   "next": "The total goes to Form 1040",
   "url": "https://www.irs.gov/forms-pubs/about-schedule-e-form-1040",
   "pages": [
    "schedule-e",
    "schedule-e-2"
   ],
   "note": "2026 version. K-1 profit goes on page 2, in Part II"
  },
  {
   "name": "Form 4562",
   "title": "Depreciation and Amortization",
   "who": "A person who starts using business or rental property this year",
   "when": "With the return",
   "put": "What was bought, when, and how it's written off",
   "next": "The write-off goes to Schedule C or Schedule E",
   "url": "https://www.irs.gov/forms-pubs/about-form-4562",
   "pages": [
    "form-4562",
    "form-4562-2"
   ],
   "note": "2025 version. The 2026 one wasn't out yet"
  },
  {
   "name": "Form 8582",
   "title": "Passive Activity Loss Limitations",
   "who": "A person with rental or other passive losses they may not be able to use",
   "when": "April 15, with Form 1040",
   "put": "Passive income, and passive losses",
   "next": "It shows which losses count now and which ones wait",
   "url": "https://www.irs.gov/forms-pubs/about-form-8582",
   "pages": [
    "form-8582"
   ],
   "note": "2026 version, page 1"
  },
  {
   "name": "Schedule D",
   "title": "Capital Gains and Losses",
   "who": "A person who sold investments",
   "when": "April 15, with Form 1040",
   "put": "Gains and losses, usually from Form 8949",
   "next": "The gain or loss goes to Form 1040",
   "url": "https://www.irs.gov/forms-pubs/about-schedule-d-form-1040",
   "pages": [
    "schedule-d"
   ],
   "note": "2026 version, page 1"
  },
  {
   "name": "Form 4797",
   "title": "Sales of Business Property",
   "who": "A person who sold things used in a business or rental",
   "when": "With the return",
   "put": "Price, cost and past write-offs",
   "next": "Regular income goes to Form 1040, and long-term gain to Schedule D",
   "url": "https://www.irs.gov/forms-pubs/about-form-4797",
   "pages": [
    "form-4797"
   ],
   "note": "2025 version, page 1. The 2026 one wasn't out yet"
  },
  {
   "name": "Form 8824",
   "title": "Like-Kind Exchanges",
   "who": "A person who swapped business or rental real estate",
   "when": "With the return for the year of the swap",
   "put": "What was given up, what came back, and any cash",
   "next": "The taxed part goes to Form 4797 or Schedule D",
   "url": "https://www.irs.gov/forms-pubs/about-form-8824",
   "pages": [
    "form-8824"
   ],
   "note": "2026 version, page 1"
  },
  {
   "name": "Form 982",
   "title": "Reduction of Tax Attributes",
   "who": "A person who's leaving canceled debt out of income",
   "when": "With the return",
   "put": "Why the debt isn't taxed, and how much",
   "next": "Whatever is left is income on Form 1040",
   "url": "https://www.irs.gov/forms-pubs/about-form-982",
   "pages": [
    "form-982"
   ],
   "note": "March 2018 version, still in use"
  },
  {
   "name": "Form 1040",
   "title": "Individual Income Tax Return",
   "who": "Almost every person with enough income",
   "when": "April 15",
   "put": "Everything from the other forms",
   "next": "This is where it all lands",
   "url": "https://www.irs.gov/forms-pubs/about-form-1040",
   "pages": [
    "form-1040"
   ],
   "note": "2026 version, page 1"
  },
  {
   "name": "Schedule A",
   "title": "Itemized Deductions",
   "who": "A person whose deductions beat the standard deduction",
   "when": "April 15, with Form 1040",
   "put": "Medical bills, state tax, home loan interest and gifts",
   "next": "The total goes to Form 1040",
   "url": "https://www.irs.gov/forms-pubs/about-schedule-a-form-1040",
   "pages": [
    "schedule-a"
   ],
   "note": "2025 version. The 2026 one wasn't out yet, so its $40,000 cap is the old one"
  },
  {
   "name": "Schedule 1",
   "title": "Additional Income and Adjustments",
   "who": "A person with other kinds of income, or adjustments to income",
   "when": "April 15, with Form 1040",
   "put": "Things like business income, and student loan interest",
   "next": "The totals go to Form 1040",
   "url": "https://www.irs.gov/forms-pubs/about-form-1040",
   "pages": [
    "schedule-1",
    "schedule-1-2"
   ],
   "note": "2026 version. Adjustments are on page 2"
  },
  {
   "name": "Schedule 2",
   "title": "Additional Taxes",
   "who": "A person who owes more than regular income tax",
   "when": "April 15, with Form 1040",
   "put": "Things like self-employment tax, or insurance help to pay back",
   "next": "The totals go to Form 1040",
   "url": "https://www.irs.gov/forms-pubs/about-form-1040",
   "pages": [
    "schedule-2"
   ],
   "note": "2026 version, page 1"
  },
  {
   "name": "Schedule 3",
   "title": "Additional Credits and Payments",
   "who": "A person with certain credits or extra payments",
   "when": "April 15, with Form 1040",
   "put": "Things like the care credit and college credits",
   "next": "The totals go to Form 1040",
   "url": "https://www.irs.gov/forms-pubs/about-form-1040",
   "pages": [
    "schedule-3"
   ],
   "note": "2026 version"
  },
  {
   "name": "Schedule 8812",
   "title": "Credits for Qualifying Children and Other Dependents",
   "who": "A person with a child or another dependent",
   "when": "April 15, with Form 1040",
   "put": "Each child under 17, other dependents, and income",
   "next": "The credit goes to Form 1040",
   "url": "https://www.irs.gov/forms-pubs/about-schedule-8812-form-1040",
   "pages": [
    "schedule-8812"
   ],
   "note": "2026 version, page 1"
  },
  {
   "name": "Form 1098",
   "title": "Mortgage Interest Statement",
   "who": "A lender that got $600 or more of home loan interest",
   "when": "To the owner by January 31",
   "put": "The interest the owner paid",
   "next": "The owner may list it on Schedule A",
   "url": "https://www.irs.gov/forms-pubs/about-form-1098",
   "pages": [
    "form-1098"
   ],
   "note": "April 2025 version, the owner's copy"
  },
  {
   "name": "Form 1098-T",
   "title": "Tuition Statement",
   "who": "A college, for each student",
   "when": "To the student by January 31",
   "put": "Tuition the school was paid, and scholarships",
   "next": "It helps fill in Form 8863",
   "url": "https://www.irs.gov/forms-pubs/about-form-1098-t",
   "pages": [
    "form-1098-t"
   ],
   "note": "2026 version, the student's copy"
  },
  {
   "name": "Form 1099-Q",
   "title": "Payments From Qualified Education Programs",
   "who": "A 529 plan that paid out money",
   "when": "To the person who got it by January 31",
   "put": "How much came out, and how much of that is growth",
   "next": "It isn't taxed if it all paid for school costs that count",
   "url": "https://www.irs.gov/forms-pubs/about-form-1099-q",
   "pages": [
    "form-1099-q"
   ],
   "note": "April 2025 version, the owner's copy"
  },
  {
   "name": "Form 1099-R",
   "title": "Distributions From Pensions, IRAs and More",
   "who": "An IRA or a pension that paid out $10 or more",
   "when": "To you by January 31",
   "put": "What came out, and any tax held back",
   "next": "It goes on Form 1040",
   "url": "https://www.irs.gov/forms-pubs/about-form-1099-r",
   "pages": [
    "form-1099-r"
   ],
   "note": "2026 version, the owner's copy"
  },
  {
   "name": "Form 1095-A",
   "title": "Health Insurance Marketplace Statement",
   "who": "The Marketplace, for each person who bought a plan there",
   "when": "To you by January 31",
   "put": "What the plan cost, and the help that was paid early",
   "next": "You need it for Form 8962",
   "url": "https://www.irs.gov/forms-pubs/about-form-1095-a",
   "pages": [
    "form-1095-a"
   ],
   "note": "2026 version"
  },
  {
   "name": "Form 8962",
   "title": "Premium Tax Credit",
   "who": "A person who got help paying for a Marketplace plan",
   "when": "April 15, with Form 1040",
   "put": "Income, the plan's cost, and the help paid early",
   "next": "Extra help goes to Schedule 2, and more credit goes to Schedule 3",
   "url": "https://www.irs.gov/forms-pubs/about-form-8962",
   "pages": [
    "form-8962"
   ],
   "note": "2026 version, page 1"
  },
  {
   "name": "Form 2441",
   "title": "Child and Dependent Care Expenses",
   "who": "A person who paid for care so they could work",
   "when": "April 15, with Form 1040",
   "put": "Who gave the care, and what it cost",
   "next": "The credit goes to Schedule 3",
   "url": "https://www.irs.gov/forms-pubs/about-form-2441",
   "pages": [
    "form-2441"
   ],
   "note": "2026 version, page 1"
  },
  {
   "name": "Form 8863",
   "title": "Education Credits",
   "who": "A person who paid for college",
   "when": "April 15, with Form 1040",
   "put": "Costs that count for each student",
   "next": "Part goes to Form 1040, and part goes to Schedule 3",
   "url": "https://www.irs.gov/forms-pubs/about-form-8863",
   "pages": [
    "form-8863"
   ],
   "note": "2026 version, page 1"
  },
  {
   "name": "Form 5329",
   "title": "Additional Taxes on Retirement Accounts",
   "who": "A person who took money too early, took too little, or put in too much",
   "when": "April 15, with Form 1040",
   "put": "What went wrong, and how much",
   "next": "The extra tax goes to Schedule 2",
   "url": "https://www.irs.gov/forms-pubs/about-form-5329",
   "pages": [
    "form-5329",
    "form-5329-2"
   ],
   "note": "2026 version. Required withdrawals are on page 3"
  },
  {
   "name": "Form 8606",
   "title": "Nondeductible IRAs",
   "who": "A person who put money in an IRA after paying tax on it",
   "when": "April 15, with Form 1040",
   "put": "Money that was already taxed, and what came out",
   "next": "The taxable part goes to Form 1040",
   "url": "https://www.irs.gov/forms-pubs/about-form-8606",
   "pages": [
    "form-8606"
   ],
   "note": "2026 version, page 1"
  },
  {
   "name": "Form 2555",
   "title": "Foreign Earned Income",
   "who": "A person who lives and works abroad",
   "when": "June 15 if you live abroad, with Form 1040",
   "put": "Days abroad, and pay for work there",
   "next": "The pay you leave out goes to Schedule 1",
   "url": "https://www.irs.gov/forms-pubs/about-form-2555",
   "pages": [
    "form-2555",
    "form-2555-2"
   ],
   "note": "2026 version, pages 1 and 3"
  },
  {
   "name": "Form 1116",
   "title": "Foreign Tax Credit",
   "who": "A person who paid income tax to another country",
   "when": "With Form 1040",
   "put": "Foreign income, and the tax paid on it",
   "next": "The credit goes to Schedule 3",
   "url": "https://www.irs.gov/forms-pubs/about-form-1116",
   "pages": [
    "form-1116"
   ],
   "note": "2026 version, page 1"
  },
  {
   "name": "Form 8283",
   "title": "Noncash Charitable Contributions",
   "who": "A person who gave a charity more than $500 of property",
   "when": "April 15, with Form 1040",
   "put": "What was given, and what it's worth",
   "next": "The gift is deducted on Schedule A",
   "url": "https://www.irs.gov/forms-pubs/about-form-8283",
   "pages": [
    "form-8283"
   ],
   "note": "December 2025 version, page 1"
  },
  {
   "name": "Form 709",
   "title": "Gift Tax Return",
   "who": "A person who gave someone more than $19,000 in 2026",
   "when": "April 15",
   "put": "Each gift, and who got it",
   "next": "It uses up the lifetime amount before any tax is due",
   "url": "https://www.irs.gov/forms-pubs/about-form-709",
   "pages": [
    "form-709",
    "form-709-2"
   ],
   "note": "2026 version, pages 1 and 3"
  }
 ],
 "questions": {
  "working-for-yourself": [
   {
    "q": "Which form shows the sales and costs of a business you own alone?",
    "a": [
     "Schedule C",
     "Schedule E",
     "Schedule B",
     "Form 4797"
    ],
    "c": 0,
    "why": "Schedule C is for a business with one owner."
   },
   {
    "q": "Which form figures Social Security and Medicare tax for someone who works for themselves?",
    "a": [
     "Schedule SE",
     "Schedule E",
     "Form 941",
     "Schedule D"
    ],
    "c": 0,
    "why": "It figures self-employment tax, starting from the profit."
   },
   {
    "q": "Which form does a business with employees usually file every three months?",
    "a": [
     "Form 941",
     "Schedule SE",
     "Schedule C",
     "Form 8995"
    ],
    "c": 0,
    "why": "Form 941 reports the workers' pay and payroll tax."
   },
   {
    "q": "Rosa works for herself and buys her own health insurance. Where does she usually deduct it?",
    "a": [
     "Off her income, on Form 1040",
     "On Schedule C, with her business costs",
     "On Schedule SE, to lower that tax",
     "Nowhere, because it's personal"
    ],
    "c": 0,
    "why": "It's an adjustment to income. It isn't a cost of the business."
   },
   {
    "q": "Rae owes $3,000 of self-employment tax. How much of it comes off her income?",
    "a": [
     "$1,500",
     "$3,000",
     "$0",
     "$459"
    ],
    "c": 0,
    "why": "Half of the tax is an adjustment to income."
   }
  ],
  "the-qbi-deduction": [
   {
    "q": "A one-owner business makes a small profit, and the owner's income is low. Which form figures the 20% deduction?",
    "a": [
     "Form 8995",
     "Form 8582",
     "Form 4797",
     "Form 982"
    ],
    "c": 0,
    "why": "Form 8995 is the short form for the QBI deduction."
   }
  ],
  "side-money": [
   {
    "q": "A customer pays you $600 in cash for work, and no form comes. How much is income?",
    "a": [
     "$600",
     "$0",
     "$300",
     "$200"
    ],
    "c": 0,
    "why": "Income counts even when nobody sends a form."
   },
   {
    "q": "A plumber and a painter trade jobs worth $500 each. How much income does each one have?",
    "a": [
     "$500",
     "$0",
     "$250",
     "$1,000"
    ],
    "c": 0,
    "why": "A trade counts at its fair market value, for both sides."
   },
   {
    "q": "A school pays you $2,500 in 2026 for work, and you aren't its employee. Which form should it send you?",
    "a": [
     "Form 1099-NEC",
     "Form W-2",
     "Form 1099-DIV",
     "Form 982"
    ],
    "c": 0,
    "why": "Form 1099-NEC shows pay to someone who isn't an employee."
   }
  ],
  "who-must-file": [
   {
    "q": "You didn't ask for more time. When is your 2026 Form 1040 due?",
    "a": [
     "April 15, 2027",
     "March 15, 2027",
     "January 31, 2027",
     "October 15, 2027"
    ],
    "c": 0,
    "why": "Most people's returns are due April 15 of the next year."
   },
   {
    "q": "You send Form 4868 on time for your 2026 return. When is the return due now?",
    "a": [
     "October 15, 2027",
     "April 15, 2027",
     "June 15, 2027",
     "December 31, 2027"
    ],
    "c": 0,
    "why": "You get six more months to file, but no more time to pay."
   },
   {
    "q": "You live and work in Spain, and you didn't ask for more time. When is your 2026 return due?",
    "a": [
     "June 15, 2027",
     "April 15, 2027",
     "October 15, 2027",
     "December 15, 2027"
    ],
    "c": 0,
    "why": "People living and working abroad get two extra months. Interest still starts April 15."
   }
  ],
  "rental-losses": [
   {
    "q": "Which form shows the rent you collect on a house, and its costs?",
    "a": [
     "Schedule E",
     "Schedule C",
     "Schedule B",
     "Schedule SE"
    ],
    "c": 0,
    "why": "Rent from a house usually goes on Schedule E."
   },
   {
    "q": "You buy a new stove for your rental house and write it off this year. Which form shows that?",
    "a": [
     "Form 4562",
     "Form 8582",
     "Form 4797",
     "Schedule SE"
    ],
    "c": 0,
    "why": "Form 4562 is for depreciation, and for things you start using this year."
   },
   {
    "q": "Which form keeps track of rental losses you can't use yet?",
    "a": [
     "Form 8582",
     "Form 8995",
     "Form 4562",
     "Form 1099-NEC"
    ],
    "c": 0,
    "why": "Form 8582 is for passive losses, like most rental losses."
   },
   {
    "q": "You rent out a house for the whole year and don't offer hotel-like services. Do you owe self-employment tax on the profit?",
    "a": [
     "No",
     "Yes, on all of it",
     "Yes, on half of it",
     "Only above $400"
    ],
    "c": 0,
    "why": "Regular rent from a house isn't self-employment income."
   },
   {
    "q": "In December 2026, a renter pays you January's rent early. When is it income?",
    "a": [
     "2026",
     "2027",
     "Half in each year",
     "When the lease ends"
    ],
    "c": 0,
    "why": "Rent counts when you get it, even if it's paid in advance."
   },
   {
    "q": "You take a $900 security deposit and plan to give it back. How much is income now?",
    "a": [
     "$0",
     "$900",
     "$450",
     "$300"
    ],
    "c": 0,
    "why": "It isn't yours to keep, so it isn't income."
   },
   {
    "q": "You pay $9,000 on your rental's loan. $6,000 is interest, and $3,000 pays down the loan. How much is a rental cost?",
    "a": [
     "$6,000",
     "$9,000",
     "$3,000",
     "$0"
    ],
    "c": 0,
    "why": "Interest is a cost. Paying back what you borrowed isn't."
   },
   {
    "q": "A rental house costs $220,000, and $55,000 of that is for the land. How much do you write off in a full year?",
    "a": [
     "$6,000",
     "$8,000",
     "$2,000",
     "$165,000"
    ],
    "c": 0,
    "why": "Take out the land, then divide $165,000 by 27.5 years."
   },
   {
    "q": "Ana makes $70,000 at her job and helps run her rental. It loses $9,000. How much of the loss can she use against her pay?",
    "a": [
     "$9,000",
     "$0",
     "$4,500",
     "$3,000"
    ],
    "c": 0,
    "why": "Her income is under $100,000, so she can use up to $25,000 of loss."
   }
  ],
  "when-pay-counts": [
   {
    "q": "Which form shows a worker's pay for the year, and the tax held back?",
    "a": [
     "Form W-2",
     "Form 1099-NEC",
     "Schedule C",
     "Form 941"
    ],
    "c": 0,
    "why": "Your employer sends you a W-2 after the year ends."
   }
  ],
  "canceled-debt": [
   {
    "q": "Which form shows canceled debt you're leaving out of income?",
    "a": [
     "Form 982",
     "Form 8582",
     "Form 4797",
     "Schedule B"
    ],
    "c": 0,
    "why": "It goes with your return, and it says why the debt isn't taxed."
   },
   {
    "q": "A card company cancels $2,000 you owed for clothes and food, and no exception fits. Where does the $2,000 end up?",
    "a": [
     "On your Form 1040, as income",
     "On Schedule C, as sales",
     "On Schedule D, as a gain",
     "Nowhere, because it isn't cash"
    ],
    "c": 0,
    "why": "Canceled personal debt is usually income."
   },
   {
    "q": "Just before a lender canceled a debt, Pam owed $30,000. She had a $10,000 car and $12,000 in a retirement account. By how much was she insolvent?",
    "a": [
     "$8,000",
     "$20,000",
     "$18,000",
     "$30,000"
    ],
    "c": 0,
    "why": "Everything you own counts, even a retirement account."
   },
   {
    "q": "You're checking whether you were insolvent. Does the pay you expect to earn next year count as something you own?",
    "a": [
     "No",
     "Yes, all of it",
     "Yes, half of it",
     "Only if you're married"
    ],
    "c": 0,
    "why": "You count what you owned right before the debt was canceled."
   },
   {
    "q": "A lender takes Al's van. He was personally on the hook for $9,000, the van was worth $5,000, and the rest was forgiven. How much is canceled debt?",
    "a": [
     "$4,000",
     "$9,000",
     "$5,000",
     "$0"
    ],
    "c": 0,
    "why": "The forgiven part above the van's value counts as canceled debt."
   }
  ],
  "selling-investments": [
   {
    "q": "Which form brings together your gains and losses from selling stock?",
    "a": [
     "Schedule D",
     "Schedule B",
     "Schedule E",
     "Form 4562"
    ],
    "c": 0,
    "why": "Most sales are listed on Form 8949 first. The totals go on Schedule D."
   },
   {
    "q": "You buy a crypto coin in March and sell it in June for less than you paid. What kind of loss is it?",
    "a": [
     "Short-term",
     "Long-term",
     "Business",
     "It can't count"
    ],
    "c": 0,
    "why": "You held it one year or less, so it's short-term."
   }
  ],
  "interest-and-dividends": [
   {
    "q": "You got $1,900 of dividends this year. Which form lists them?",
    "a": [
     "Schedule B",
     "Schedule D",
     "Schedule E",
     "Form 4797"
    ],
    "c": 0,
    "why": "You need Schedule B when dividends or interest are more than $1,500."
   }
  ],
  "gift-or-inheritance": [
   {
    "q": "Grandpa paid $1,000 for stock. He gives it to you when it's worth $6,000, and you sell it for $7,000. What's your gain?",
    "a": [
     "$6,000",
     "$1,000",
     "$5,000",
     "$7,000"
    ],
    "c": 0,
    "why": "A gift that went up in value keeps the giver's basis, $1,000."
   },
   {
    "q": "Your aunt paid $1,000 for stock. It's worth $6,000 the day she dies. You inherit it and sell it for $7,000. What's your gain?",
    "a": [
     "$1,000",
     "$6,000",
     "$7,000",
     "$0"
    ],
    "c": 0,
    "why": "Your basis is usually the value on the day she died."
   },
   {
    "q": "Your grandmother gives you $5,000 in cash. How much of it is income to you?",
    "a": [
     "$0",
     "$5,000",
     "$2,500",
     "$500"
    ],
    "c": 0,
    "why": "A gift isn't income to the person who gets it."
   },
   {
    "q": "Your uncle's stock cost him $9,000 and is worth $4,000. He wants to help you with the money. What saves the loss?",
    "a": [
     "He sells it, then gives you the cash",
     "He gives you the stock",
     "He leaves you the stock in his will",
     "He gives you half of the stock"
    ],
    "c": 0,
    "why": "If he sells, the loss is his to use. If he gives it away, part of it can disappear."
   }
  ],
  "selling-business-property": [
   {
    "q": "You sell machines you used in your business. Which form reports the sale?",
    "a": [
     "Form 4797",
     "Schedule B",
     "Form 4562",
     "Schedule E"
    ],
    "c": 0,
    "why": "Form 4797 is for selling property used in a business."
   },
   {
    "q": "You swap one rental building for another. Which form reports the swap?",
    "a": [
     "Form 8824",
     "Form 982",
     "Form 8582",
     "Form 1099-NEC"
    ],
    "c": 0,
    "why": "Form 8824 is for like-kind exchanges."
   },
   {
    "q": "You bought a machine for $10,000, wrote off $8,000 and sold it for $6,000. How much is your gain?",
    "a": [
     "$4,000",
     "$6,000",
     "$0",
     "$8,000"
    ],
    "c": 0,
    "why": "Your basis is $2,000, so $6,000 less $2,000 is $4,000."
   },
   {
    "q": "You sell a machine at a gain that comes from write-offs. The buyer pays you next year. When is that gain taxed?",
    "a": [
     "In the year of the sale",
     "Next year, with the payment",
     "Half in each year",
     "Never"
    ],
    "c": 0,
    "why": "Recapture is taxed right away, even if you're paid later."
   },
   {
    "q": "You swap land for other land and get $10,000 in cash, too. Your gain is $50,000. How much is taxed now?",
    "a": [
     "$10,000",
     "$50,000",
     "$0",
     "$40,000"
    ],
    "c": 0,
    "why": "Cash you get in a swap is taxed, up to your gain."
   },
   {
    "q": "Form 4797 shows a long-term gain on a building, and you have no such losses. Where does the gain go next?",
    "a": [
     "Schedule D",
     "Schedule SE",
     "Schedule C",
     "Schedule B"
    ],
    "c": 0,
    "why": "It's usually treated like a long-term capital gain."
   },
   {
    "q": "You sell a boat you only used for fun, and you lose $500. How much can you deduct?",
    "a": [
     "$0",
     "$500",
     "$250",
     "$450"
    ],
    "c": 0,
    "why": "A loss on something you own for fun isn't deductible."
   }
  ],
  "standard-or-itemized": [
   {
    "q": "Which form lists the deductions you use instead of the standard deduction?",
    "a": [
     "Schedule A",
     "Schedule B",
     "Schedule 1",
     "Form 8863"
    ],
    "c": 0,
    "why": "Schedule A is for itemized deductions."
   },
   {
    "q": "Your income is $80,000, and your medical bills are $9,000 after insurance. How much counts on Schedule A?",
    "a": [
     "$3,000",
     "$9,000",
     "$6,000",
     "$0"
    ],
    "c": 0,
    "why": "Only the part above 7.5% of income counts. That's $9,000 less $6,000."
   },
   {
    "q": "You join a gym to stay in shape. No doctor told you to. How much is a medical cost?",
    "a": [
     "$0",
     "All of it",
     "Half of it",
     "7.5% of it"
    ],
    "c": 0,
    "why": "Staying healthy in general isn't medical care for a certain illness."
   },
   {
    "q": "You took the standard deduction last year. This year, your state sends you a $700 tax refund. How much is income?",
    "a": [
     "$0",
     "$700",
     "$350",
     "$70"
    ],
    "c": 0,
    "why": "A state refund is income only if deducting that tax helped you."
   },
   {
    "q": "Which form shows the interest you paid on your home loan?",
    "a": [
     "Form 1098",
     "Form 1098-T",
     "Form 1099-R",
     "Schedule B"
    ],
    "c": 0,
    "why": "The lender sends it to you after the year ends."
   },
   {
    "q": "You're single, and your itemized deductions add up to $19,000 in 2026. The standard deduction is $16,100. Which one do you usually use?",
    "a": [
     "The $19,000",
     "The $16,100",
     "Both, for $35,100",
     "The $2,900 difference"
    ],
    "c": 0,
    "why": "You use one or the other, and the bigger one usually saves more."
   }
  ],
  "giving-to-charity": [
   {
    "q": "You itemize and give a charity clothes and furniture worth $900. Which form goes with your return, too?",
    "a": [
     "Form 8283",
     "Form 709",
     "Form 1098",
     "Form 4797"
    ],
    "c": 0,
    "why": "It's needed when gifts of property come to more than $500."
   },
   {
    "q": "You give $500 to a neighbor whose house burned down. How much can you deduct as a gift to charity?",
    "a": [
     "$0",
     "$500",
     "$250",
     "$450"
    ],
    "c": 0,
    "why": "A gift to a person isn't a gift to a charity."
   }
  ],
  "paying-for-college": [
   {
    "q": "Which form figures the two college credits?",
    "a": [
     "Form 8863",
     "Form 2441",
     "Form 1098-T",
     "Schedule 8812"
    ],
    "c": 0,
    "why": "Form 8863 is for the American opportunity and lifetime learning credits."
   },
   {
    "q": "Which form does a college send to show the tuition it was paid?",
    "a": [
     "Form 1098-T",
     "Form 1098",
     "Form 1099-Q",
     "Form W-2"
    ],
    "c": 0,
    "why": "The T stands for tuition."
   },
   {
    "q": "Tuition is $7,000, and a tax-free scholarship pays $4,000 of it. How much tuition can count for a college credit?",
    "a": [
     "$3,000",
     "$7,000",
     "$4,000",
     "$11,000"
    ],
    "c": 0,
    "why": "Tuition paid with tax-free money doesn't count."
   },
   {
    "q": "Which cost never counts for a college credit?",
    "a": [
     "Room and meals",
     "Tuition",
     "Required fees",
     "Books you need for class"
    ],
    "c": 0,
    "why": "A 529 plan can pay for room and meals, but a credit can't use them."
   },
   {
    "q": "Ty pays $2,000 of tuition with a student loan. Can that $2,000 count for a college credit?",
    "a": [
     "Yes, it counts as money he paid",
     "No, a loan is tax-free money",
     "Only after he pays it back",
     "Only half of it"
    ],
    "c": 0,
    "why": "He has to pay the loan back, so the cost is really his."
   },
   {
    "q": "You have $3,000 of costs that count for the American opportunity credit. How much is the credit?",
    "a": [
     "$2,250",
     "$3,000",
     "$2,500",
     "$750"
    ],
    "c": 0,
    "why": "It's all of the first $2,000, and 25% of the next $1,000."
   },
   {
    "q": "Bo already has a college degree. He takes one class for his job. Which credit might he get?",
    "a": [
     "The lifetime learning credit",
     "The American opportunity credit",
     "Both of them",
     "Neither one"
    ],
    "c": 0,
    "why": "It has no limit on years, and one class is enough."
   },
   {
    "q": "Part of a college credit can only lower your tax, down to zero. Which form carries that part to Form 1040?",
    "a": [
     "Schedule 3",
     "Schedule 1",
     "Schedule 2",
     "Schedule A"
    ],
    "c": 0,
    "why": "Schedule 3 collects credits and extra payments."
   },
   {
    "q": "Which form shows the money that came out of a 529 plan?",
    "a": [
     "Form 1099-Q",
     "Form 1098-T",
     "Form 1099-R",
     "Form 1098"
    ],
    "c": 0,
    "why": "Compare it with the school costs that the plan is allowed to pay."
   }
  ],
  "credits-for-families": [
   {
    "q": "Which form figures the credit for day care costs?",
    "a": [
     "Form 2441",
     "Form 8863",
     "Schedule 8812",
     "Form 8606"
    ],
    "c": 0,
    "why": "Form 2441 is for child and dependent care."
   },
   {
    "q": "Which form figures the child tax credit?",
    "a": [
     "Schedule 8812",
     "Form 2441",
     "Form 8863",
     "Schedule A"
    ],
    "c": 0,
    "why": "Schedule 8812 also covers the $500 credit for other dependents."
   },
   {
    "q": "A healthy child turns 13 on May 1. Which care costs count for the care credit?",
    "a": [
     "Only care before May 1",
     "Care for the whole year",
     "No care that year",
     "Only care after May 1"
    ],
    "c": 0,
    "why": "Care counts until the 13th birthday."
   },
   {
    "q": "Which one can count for the care credit?",
    "a": [
     "A day camp while you work",
     "An overnight camp",
     "A math tutor",
     "A sitter for a night out"
    ],
    "c": 0,
    "why": "Care has to let you work. Overnight camp never counts."
   },
   {
    "q": "You spend $3,000 on care for one child. Your job's tax-free plan pays you back $1,000. How much can count for the credit?",
    "a": [
     "$2,000",
     "$3,000",
     "$1,000",
     "$4,000"
    ],
    "c": 0,
    "why": "Money you got back tax-free can't count twice."
   },
   {
    "q": "Your job's tax-free care plan covers child care. Your healthy child turned 13 last year. How much can the plan pay for this year's care?",
    "a": [
     "$0",
     "$3,000",
     "$7,500",
     "$500"
    ],
    "c": 0,
    "why": "The plan uses the same age limit as the credit."
   },
   {
    "q": "The care credit is on Form 2441. Which form does it go to next?",
    "a": [
     "Schedule 3",
     "Schedule 1",
     "Schedule 2",
     "Schedule C"
    ],
    "c": 0,
    "why": "Schedule 3 collects many of the credits."
   }
  ],
  "retirement-income": [
   {
    "q": "You didn't take out all of your required withdrawal. Which form reports it?",
    "a": [
     "Form 5329",
     "Form 8606",
     "Form 1099-R",
     "Form 709"
    ],
    "c": 0,
    "why": "Form 5329 is for extra taxes on retirement accounts."
   },
   {
    "q": "Which form shows the money that came out of an IRA or a pension?",
    "a": [
     "Form 1099-R",
     "Form 1099-Q",
     "Form 1099-DIV",
     "Form 1098"
    ],
    "c": 0,
    "why": "The R stands for retirement."
   },
   {
    "q": "Which form keeps track of money you put in a regular IRA after paying tax on it?",
    "a": [
     "Form 8606",
     "Form 5329",
     "Form 2441",
     "Form 8962"
    ],
    "c": 0,
    "why": "It keeps you from being taxed on the same money twice."
   },
   {
    "q": "Ann is 76. She takes $3,000 from her own Roth IRA. How much does that count toward her regular IRA's required withdrawal?",
    "a": [
     "$0",
     "$3,000",
     "$1,500",
     "$750"
    ],
    "c": 0,
    "why": "Your own Roth IRA has no required withdrawals, so it can't cover another IRA's."
   },
   {
    "q": "Sam's two regular IRAs require $2,000 and $3,000. He takes all $5,000 from one of them. Is that enough?",
    "a": [
     "Yes, IRAs can be added together",
     "No, each IRA must pay its own part",
     "Only if he's under 75",
     "Only if the money goes to charity"
    ],
    "c": 0,
    "why": "You figure each one, but you can take the total from any of your regular IRAs."
   },
   {
    "q": "Eve is 74. Her IRA sends $5,000 straight to a charity, and she meets the rules. How much of it is income?",
    "a": [
     "$0",
     "$5,000",
     "$2,500",
     "$1,250"
    ],
    "c": 0,
    "why": "It isn't income, and it counts toward her required withdrawal."
   },
   {
    "q": "You missed a required withdrawal because you were sick. What can you do?",
    "a": [
     "Take it out and ask the IRS to drop the penalty",
     "Nothing, the penalty is final",
     "Put more money in the IRA",
     "Wait until next year to take it out"
    ],
    "c": 0,
    "why": "The IRS can drop it for a good reason, if you're fixing the mistake."
   },
   {
    "q": "Extra tax on a retirement account goes from Form 5329 to which form next?",
    "a": [
     "Schedule 2",
     "Schedule 1",
     "Schedule 3",
     "Schedule D"
    ],
    "c": 0,
    "why": "Schedule 2 collects extra taxes."
   }
  ],
  "health-insurance-and-other-credits": [
   {
    "q": "Which form compares the insurance help you got with the help you should've had?",
    "a": [
     "Form 8962",
     "Form 1095-A",
     "Form 8863",
     "Schedule 3"
    ],
    "c": 0,
    "why": "Form 8962 figures the premium tax credit."
   },
   {
    "q": "Which form shows what the Marketplace paid toward your health insurance?",
    "a": [
     "Form 1095-A",
     "Form 1098",
     "Form 1099-R",
     "Form 8962"
    ],
    "c": 0,
    "why": "You need it to fill in Form 8962."
   },
   {
    "q": "You earned $30,000 and got $2,000 of tax-free bond interest. What's your household income for the premium tax credit?",
    "a": [
     "$32,000",
     "$30,000",
     "$28,000",
     "$2,000"
    ],
    "c": 0,
    "why": "Tax-free interest is added back for this credit."
   },
   {
    "q": "You take $800 of student loan interest off your income. What does it do to your household income for the premium tax credit?",
    "a": [
     "Lowers it by $800",
     "Raises it by $800",
     "Nothing at all",
     "Lowers it by $80"
    ],
    "c": 0,
    "why": "The number starts with your adjusted gross income, so adjustments bring it down."
   },
   {
    "q": "In 2026, $4,000 of your insurance was paid early. Your real credit is $3,000. How much do you pay back?",
    "a": [
     "$1,000",
     "$0",
     "$3,000",
     "$4,000"
    ],
    "c": 0,
    "why": "Starting in 2026, you pay back all of the extra."
   },
   {
    "q": "Your 2026 income ends up just above four times the poverty line. How much premium tax credit do you get?",
    "a": [
     "None",
     "All of it",
     "Half of it",
     "10% of it"
    ],
    "c": 0,
    "why": "Above that line there's no credit, so all the early help gets paid back."
   },
   {
    "q": "You have to pay back some insurance help. Which form carries that from Form 8962 to Form 1040?",
    "a": [
     "Schedule 2",
     "Schedule 1",
     "Schedule 3",
     "Schedule A"
    ],
    "c": 0,
    "why": "It's added to your tax, and Schedule 2 handles that."
   }
  ],
  "earning-money-abroad": [
   {
    "q": "Which form leaves pay you earned abroad out of income?",
    "a": [
     "Form 2555",
     "Form 1116",
     "Form 8962",
     "Form 709"
    ],
    "c": 0,
    "why": "Form 2555 is for the foreign earned income exclusion."
   },
   {
    "q": "Which form figures a credit for income tax you paid to another country?",
    "a": [
     "Form 1116",
     "Form 2555",
     "Form 5329",
     "Schedule 8812"
    ],
    "c": 0,
    "why": "Form 1116 is for the foreign tax credit."
   },
   {
    "q": "Form 2555 says how much pay to leave out. Which form takes that amount next?",
    "a": [
     "Schedule 1",
     "Schedule 2",
     "Schedule 3",
     "Schedule B"
    ],
    "c": 0,
    "why": "It goes on Schedule 1 as a minus, which brings your income down."
   },
   {
    "q": "Lee lives in Rome but works two weeks in Texas. Can the pay for those two weeks be left out as foreign pay?",
    "a": [
     "No, the work was in the U.S.",
     "Yes, because he lives in Rome",
     "Yes, if it's under $5,000",
     "Only half of it"
    ],
    "c": 0,
    "why": "What matters is where you do the work."
   },
   {
    "q": "Which one can the foreign earned income exclusion leave out?",
    "a": [
     "Pay for work in Spain",
     "Interest from a bank in Spain",
     "Dividends from a company in Spain",
     "Rent from a house you own in Spain"
    ],
    "c": 0,
    "why": "It's only for pay from work."
   },
   {
    "q": "You leave all of your foreign pay out of income. How much credit can you take for the foreign tax on that same pay?",
    "a": [
     "$0",
     "All of the tax",
     "Half of the tax",
     "Up to $2,500"
    ],
    "c": 0,
    "why": "You can't use both breaks on the same pay."
   },
   {
    "q": "You paid $12,000 to France. The U.S. tax on that same income is $9,000. How much is this year's foreign tax credit?",
    "a": [
     "$9,000",
     "$12,000",
     "$3,000",
     "$21,000"
    ],
    "c": 0,
    "why": "The credit can't be more than the U.S. tax on that income."
   }
  ],
  "gift-tax": [
   {
    "q": "Which form reports big gifts to other people?",
    "a": [
     "Form 709",
     "Form 8283",
     "Form 1099-Q",
     "Form 1098"
    ],
    "c": 0,
    "why": "The person who gives files Form 709."
   },
   {
    "q": "You lend your brother money, and he pays you $1,700 of interest. Which form lists it?",
    "a": [
     "Schedule B",
     "Form 709",
     "Schedule A",
     "Form 1098"
    ],
    "c": 0,
    "why": "A loan isn't a gift, but the interest is income. Above $1,500, it goes on Schedule B."
   },
   {
    "q": "You pay $30,000 of your niece's tuition straight to her college. How much is a gift you report?",
    "a": [
     "$0",
     "$30,000",
     "$11,000",
     "$19,000"
    ],
    "c": 0,
    "why": "Tuition paid straight to the school isn't counted as a gift."
   },
   {
    "q": "In 2026, you give a friend $50,000. You aren't splitting the gift. How much is above the yearly amount?",
    "a": [
     "$31,000",
     "$50,000",
     "$12,000",
     "$0"
    ],
    "c": 0,
    "why": "Take $19,000 off for each person you give to."
   },
   {
    "q": "You give your spouse a $60,000 car. Your spouse is a U.S. citizen. How much of it is a taxable gift?",
    "a": [
     "$0",
     "$60,000",
     "$41,000",
     "$22,000"
    ],
    "c": 0,
    "why": "There's no limit on gifts to a spouse who's a U.S. citizen."
   },
   {
    "q": "You lend a cousin $20,000 at a fair rate, and the cousin is paying it back. How much is a gift?",
    "a": [
     "$0",
     "$20,000",
     "$1,000",
     "$10,000"
    ],
    "c": 0,
    "why": "A real loan gets paid back, so it isn't a gift."
   },
   {
    "q": "A married couple splits a $36,000 gift to one friend. How much is above the yearly amounts in 2026?",
    "a": [
     "$0",
     "$17,000",
     "$36,000",
     "$18,000"
    ],
    "c": 0,
    "why": "Each one gave $18,000, and that's under $19,000."
   },
   {
    "q": "You make a taxable gift of $50,000, and it's your first big one. How much gift tax do you usually pay now?",
    "a": [
     "$0",
     "$20,000",
     "$9,000",
     "$50,000"
    ],
    "c": 0,
    "why": "It uses up a little of your $15,000,000 lifetime amount first."
   },
   {
    "q": "You sent Form 4868 on time for your income tax. When is your 2026 gift tax return due now?",
    "a": [
     "October 15, 2027",
     "April 15, 2027",
     "June 15, 2027",
     "December 31, 2027"
    ],
    "c": 0,
    "why": "More time for your income tax return gives your gift tax return more time, too."
   },
   {
    "q": "Your aunt gives you $40,000 in cash. How much of it is income to you?",
    "a": [
     "$0",
     "$40,000",
     "$21,000",
     "$19,000"
    ],
    "c": 0,
    "why": "The person who gets a gift doesn't owe income tax on it."
   }
  ]
 }
};
