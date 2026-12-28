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
  ]
 }
};
