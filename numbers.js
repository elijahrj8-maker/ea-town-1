// Made by studio/build_site.py from studio/number_cards.py. The right answer is listed first here; the drill shuffles the choices.
window.NUMBER_GROUPS = ["Filing and dependents", "Income and sales", "Retirement and work", "Deductions", "Credits", "Extra taxes and payments", "Homes, old returns, gifts and estates"];
window.NUMBERS = {
 "who-must-file": [
  {
   "q": "At what 2026 gross income must a single person under 65 file?",
   "a": [
    "$16,100",
    "$13,500",
    "$24,150",
    "$32,200"
   ],
   "c": 0,
   "why": "It's the same number as the single standard deduction.",
   "g": 0,
   "p": 0
  },
  {
   "q": "At what 2026 gross income must a joint couple under 65 file?",
   "a": [
    "$32,200",
    "$16,100",
    "$24,150",
    "$40,400"
   ],
   "c": 0,
   "why": "It's twice the single amount.",
   "g": 0,
   "p": 1
  },
  {
   "q": "At what 2026 gross income must someone file if they're married filing separately?",
   "a": [
    "$5",
    "$400",
    "$1,350",
    "$16,100"
   ],
   "c": 0,
   "why": "Nearly everyone with that status has to file.",
   "g": 0,
   "p": 2
  },
  {
   "q": "How much net self-employment income means you have to file?",
   "a": [
    "$400",
    "$600",
    "$1,000",
    "$2,000"
   ],
   "c": 0,
   "why": "It counts even if your total income is low.",
   "g": 0,
   "p": 3
  },
  {
   "q": "To what date does Form 4868 move the 2026 filing deadline?",
   "a": [
    "October 15, 2027",
    "June 15, 2027",
    "August 15, 2027",
    "December 31, 2027"
   ],
   "c": 0,
   "why": "The tax is still due on April 15.",
   "g": 0,
   "p": 4
  },
  {
   "q": "What is the usual late filing penalty for each month?",
   "a": [
    "5% of the unpaid tax",
    "0.5% of the unpaid tax",
    "10% of the unpaid tax",
    "25% of the unpaid tax"
   ],
   "c": 0,
   "why": "It stops at 25%.",
   "g": 0,
   "p": 5
  }
 ],
 "filing-status": [
  {
   "q": "For how many years after the year of death can someone be a qualifying surviving spouse?",
   "a": [
    "Two years",
    "One year",
    "Three years",
    "Five years"
   ],
   "c": 0,
   "why": "A dependent child has to live with you all year, and you can't have remarried.",
   "g": 0,
   "p": 6
  }
 ],
 "dependents": [
  {
   "q": "Under what age can a full-time student be a qualifying child?",
   "a": [
    "24",
    "19",
    "21",
    "26"
   ],
   "c": 0,
   "why": "A child who isn't a student has to be under 19.",
   "g": 0,
   "p": 7
  },
  {
   "q": "What must a qualifying relative's 2026 gross income be less than?",
   "a": [
    "$5,300",
    "$2,700",
    "$8,300",
    "$16,100"
   ],
   "c": 0,
   "why": "You also have to give over half of their support.",
   "g": 0,
   "p": 8
  }
 ],
 "resident-or-nonresident": [
  {
   "q": "How many days this year does the substantial presence test need at the least?",
   "a": [
    "31 days",
    "60 days",
    "121 days",
    "183 days"
   ],
   "c": 0,
   "why": "The weighted count over three years also has to reach 183.",
   "g": 0,
   "p": 9
  }
 ],
 "kiddie-tax": [
  {
   "q": "Above what 2026 unearned income does a child pay the parent's rate?",
   "a": [
    "$2,700",
    "$1,350",
    "$5,300",
    "$13,500"
   ],
   "c": 0,
   "why": "The first $1,350 is tax-free, and the next $1,350 is taxed at the child's rate.",
   "g": 0,
   "p": 10
  }
 ],
 "side-money": [
  {
   "q": "Above what amounts does a payment app send Form 1099-K for 2026?",
   "a": [
    "$20,000 and 200 sales",
    "$600 and 1 sale",
    "$5,000 and 100 sales",
    "$2,000 and 200 sales"
   ],
   "c": 0,
   "why": "You report the income with or without the form.",
   "g": 1,
   "p": 11
  },
  {
   "q": "At what amount does a business send Form 1099-NEC for 2026?",
   "a": [
    "$2,000",
    "$400",
    "$600",
    "$5,000"
   ],
   "c": 0,
   "why": "You report the income either way.",
   "g": 1,
   "p": 12
  }
 ],
 "canceled-debt": [
  {
   "q": "At what amount must a lender send Form 1099-C?",
   "a": [
    "$600",
    "$400",
    "$2,000",
    "$5,000"
   ],
   "c": 0,
   "why": "Canceled debt is usually income even without the form.",
   "g": 1,
   "p": 13
  }
 ],
 "rental-losses": [
  {
   "q": "How much rental loss can an active owner take against other income?",
   "a": [
    "$25,000",
    "$3,000",
    "$10,000",
    "$50,000"
   ],
   "c": 0,
   "why": "It starts to shrink at $100,000 of income and is gone at $150,000.",
   "g": 1,
   "p": 14
  },
  {
   "q": "Over how many years is a rented home depreciated?",
   "a": [
    "27.5 years",
    "15 years",
    "30 years",
    "39 years"
   ],
   "c": 0,
   "why": "That covers the building. Land isn't depreciated.",
   "g": 1,
   "p": 15
  },
  {
   "q": "Rent out your own home for fewer than how many days, and the rent isn't reported?",
   "a": [
    "15 days",
    "10 days",
    "30 days",
    "60 days"
   ],
   "c": 0,
   "why": "You can't deduct rental costs, either.",
   "g": 1,
   "p": 16
  }
 ],
 "selling-investments": [
  {
   "q": "How much net capital loss can come off other income in a year?",
   "a": [
    "$3,000",
    "$1,000",
    "$5,000",
    "$10,000"
   ],
   "c": 0,
   "why": "It's $1,500 if you're married filing separately.",
   "g": 1,
   "p": 17
  },
  {
   "q": "How many days before or after a losing sale count for a wash sale?",
   "a": [
    "30 days",
    "10 days",
    "45 days",
    "60 days"
   ],
   "c": 0,
   "why": "Buying in that window puts off the loss.",
   "g": 1,
   "p": 18
  }
 ],
 "selling-business-property": [
  {
   "q": "How long do you have to name the new property in a like-kind exchange?",
   "a": [
    "45 days",
    "30 days",
    "60 days",
    "180 days"
   ],
   "c": 0,
   "why": "Naming it is the first deadline. Getting it is the second.",
   "g": 1,
   "p": 19
  },
  {
   "q": "How long do you have to get the new property in a like-kind exchange?",
   "a": [
    "180 days",
    "45 days",
    "90 days",
    "365 days"
   ],
   "c": 0,
   "why": "It works only for business or investment real estate.",
   "g": 1,
   "p": 20
  }
 ],
 "early-retirement-money": [
  {
   "q": "Before what age does an IRA withdrawal usually cost an extra 10%?",
   "a": [
    "59 and a half",
    "55",
    "62",
    "65"
   ],
   "c": 0,
   "why": "The regular income tax is due, too.",
   "g": 2,
   "p": 21
  },
  {
   "q": "How long do you have to finish a rollover?",
   "a": [
    "60 days",
    "30 days",
    "90 days",
    "180 days"
   ],
   "c": 0,
   "why": "You can do only one IRA-to-IRA rollover in 12 months.",
   "g": 2,
   "p": 22
  },
  {
   "q": "How much does a plan at work usually hold back when it pays you directly?",
   "a": [
    "20%",
    "10%",
    "15%",
    "30%"
   ],
   "c": 0,
   "why": "A direct rollover avoids it.",
   "g": 2,
   "p": 23
  },
  {
   "q": "What does an extra IRA contribution cost each year until you fix it?",
   "a": [
    "6%",
    "2%",
    "10%",
    "25%"
   ],
   "c": 0,
   "why": "Take the extra out to stop it.",
   "g": 2,
   "p": 24
  }
 ],
 "retirement-income": [
  {
   "q": "For what age do required withdrawals start?",
   "a": [
    "73",
    "65",
    "70 and a half",
    "75"
   ],
   "c": 0,
   "why": "The first one can wait until April 1 of the next year.",
   "g": 2,
   "p": 25
  },
  {
   "q": "What does a missed required withdrawal cost if you don't fix it in time?",
   "a": [
    "25%",
    "6%",
    "10%",
    "50%"
   ],
   "c": 0,
   "why": "It drops to 10% if you fix it in time.",
   "g": 2,
   "p": 26
  },
  {
   "q": "What is the most of your Social Security that can be taxed?",
   "a": [
    "85%",
    "50%",
    "75%",
    "100%"
   ],
   "c": 0,
   "why": "It depends on your other income.",
   "g": 2,
   "p": 27
  },
  {
   "q": "From what age can an IRA pay a charity directly?",
   "a": [
    "70 and a half",
    "59 and a half",
    "65",
    "73"
   ],
   "c": 0,
   "why": "The 2026 limit is $111,000.",
   "g": 2,
   "p": 28
  }
 ],
 "working-for-yourself": [
  {
   "q": "What is the self-employment tax rate?",
   "a": [
    "15.3%",
    "7.65%",
    "12.4%",
    "20%"
   ],
   "c": 0,
   "why": "It applies to 92.35% of your net profit.",
   "g": 2,
   "p": 29
  },
  {
   "q": "At what 2026 earnings does Social Security tax stop?",
   "a": [
    "$184,500",
    "$132,900",
    "$200,000",
    "$250,000"
   ],
   "c": 0,
   "why": "Medicare tax has no limit.",
   "g": 2,
   "p": 30
  },
  {
   "q": "What is the most student loan interest you can deduct?",
   "a": [
    "$2,500",
    "$1,000",
    "$3,000",
    "$4,400"
   ],
   "c": 0,
   "why": "It fades as your income goes up.",
   "g": 2,
   "p": 31
  }
 ],
 "standard-or-itemized": [
  {
   "q": "What is the 2026 standard deduction for a single person?",
   "a": [
    "$16,100",
    "$12,400",
    "$24,150",
    "$32,200"
   ],
   "c": 0,
   "why": "Married filing separately gets the same amount.",
   "g": 3,
   "p": 32
  },
  {
   "q": "What is the 2026 standard deduction for head of household?",
   "a": [
    "$24,150",
    "$16,100",
    "$26,200",
    "$32,200"
   ],
   "c": 0,
   "why": "It's more from age 65 or if you're blind.",
   "g": 3,
   "p": 33
  },
  {
   "q": "What is the 2026 standard deduction on a joint return?",
   "a": [
    "$32,200",
    "$16,100",
    "$24,150",
    "$40,400"
   ],
   "c": 0,
   "why": "It's twice the single amount.",
   "g": 3,
   "p": 34
  },
  {
   "q": "Above what part of adjusted gross income do medical costs count?",
   "a": [
    "7.5%",
    "0.5%",
    "2%",
    "10%"
   ],
   "c": 0,
   "why": "Only what insurance didn't pay counts.",
   "g": 3,
   "p": 35
  },
  {
   "q": "What is the 2026 cap on state and local taxes?",
   "a": [
    "$40,400",
    "$10,000",
    "$20,200",
    "$32,200"
   ],
   "c": 0,
   "why": "It shrinks above $505,000 of income, but not below $10,000.",
   "g": 3,
   "p": 36
  }
 ],
 "interest-you-can-deduct": [
  {
   "q": "On how much home debt can you deduct the interest today?",
   "a": [
    "$750,000",
    "$375,000",
    "$500,000",
    "$1.5 million"
   ],
   "c": 0,
   "why": "Older loans can have a higher limit.",
   "g": 3,
   "p": 37
  }
 ],
 "giving-to-charity": [
  {
   "q": "What part of income do 2026 gifts have to pass before you can itemize them?",
   "a": [
    "0.5%",
    "2%",
    "7.5%",
    "10%"
   ],
   "c": 0,
   "why": "Only the part above it is deductible.",
   "g": 3,
   "p": 38
  },
  {
   "q": "At what size does a gift need a written letter from the charity?",
   "a": [
    "$250",
    "$100",
    "$500",
    "$5,000"
   ],
   "c": 0,
   "why": "You need the letter by the time you file.",
   "g": 3,
   "p": 39
  },
  {
   "q": "Above what value does donated property need a qualified appraisal?",
   "a": [
    "$5,000",
    "$250",
    "$500",
    "$10,000"
   ],
   "c": 0,
   "why": "Stock that trades on an exchange doesn't need one.",
   "g": 3,
   "p": 40
  }
 ],
 "disasters-and-theft": [
  {
   "q": "What do you subtract from each regular disaster loss, before the 10% of income?",
   "a": [
    "$100",
    "$250",
    "$500",
    "$1,000"
   ],
   "c": 0,
   "why": "Take off the insurance money first.",
   "g": 3,
   "p": 41
  }
 ],
 "the-qbi-deduction": [
  {
   "q": "What part of qualified business income can you deduct at most?",
   "a": [
    "20%",
    "10%",
    "25%",
    "50%"
   ],
   "c": 0,
   "why": "It also can't pass 20% of taxable income without net capital gain.",
   "g": 3,
   "p": 42
  },
  {
   "q": "Above what 2026 taxable income do the QBI limits start for a single person?",
   "a": [
    "$201,750",
    "$150,000",
    "$250,000",
    "$276,750"
   ],
   "c": 0,
   "why": "On a joint return, it's $403,500.",
   "g": 3,
   "p": 43
  }
 ],
 "credits-for-families": [
  {
   "q": "How much is the 2026 child tax credit for each child?",
   "a": [
    "$2,200",
    "$500",
    "$1,700",
    "$3,000"
   ],
   "c": 0,
   "why": "The child has to be under 17 at the end of the year.",
   "g": 4,
   "p": 44
  },
  {
   "q": "How much of the 2026 child tax credit can be refunded for each child?",
   "a": [
    "$1,700",
    "$500",
    "$1,000",
    "$2,200"
   ],
   "c": 0,
   "why": "For most people, it's 15% of earned income over $2,500, up to that limit.",
   "g": 4,
   "p": 45
  },
  {
   "q": "How much is the credit for other dependents?",
   "a": [
    "$500",
    "$250",
    "$1,000",
    "$1,700"
   ],
   "c": 0,
   "why": "It's never refunded.",
   "g": 4,
   "p": 46
  },
  {
   "q": "How much care cost counts for two or more people?",
   "a": [
    "$6,000",
    "$2,200",
    "$3,000",
    "$10,000"
   ],
   "c": 0,
   "why": "For one person, it's $3,000.",
   "g": 4,
   "p": 47
  }
 ],
 "earned-income-credit": [
  {
   "q": "Above what 2026 investment income is the earned income credit gone?",
   "a": [
    "$12,200",
    "$3,000",
    "$8,231",
    "$20,000"
   ],
   "c": 0,
   "why": "Tax-exempt interest counts, too.",
   "g": 4,
   "p": 48
  },
  {
   "q": "How long is the ban for a reckless earned income credit claim?",
   "a": [
    "2 years",
    "1 year",
    "5 years",
    "10 years"
   ],
   "c": 0,
   "why": "For fraud, it's 10 years.",
   "g": 4,
   "p": 49
  }
 ],
 "health-insurance-and-other-credits": [
  {
   "q": "Above what part of the poverty line is there no 2026 premium tax credit?",
   "a": [
    "400%",
    "100%",
    "250%",
    "600%"
   ],
   "c": 0,
   "why": "The range starts at 100%, with a few exceptions.",
   "g": 4,
   "p": 50
  }
 ],
 "earning-money-abroad": [
  {
   "q": "How much foreign pay can you leave out for 2026?",
   "a": [
    "$132,900",
    "$111,000",
    "$184,500",
    "$250,000"
   ],
   "c": 0,
   "why": "Use Form 2555.",
   "g": 4,
   "p": 51
  },
  {
   "q": "How many full days abroad does the 12-month test need?",
   "a": [
    "330 days",
    "183 days",
    "300 days",
    "365 days"
   ],
   "c": 0,
   "why": "They have to fall within 12 months in a row.",
   "g": 4,
   "p": 52
  }
 ],
 "paying-for-college": [
  {
   "q": "What is the most the American opportunity credit gives for one student?",
   "a": [
    "$2,500",
    "$1,000",
    "$2,000",
    "$4,000"
   ],
   "c": 0,
   "why": "Up to $1,000 of it can be refunded.",
   "g": 4,
   "p": 53
  },
  {
   "q": "What is the most the lifetime learning credit gives on one return?",
   "a": [
    "$2,000",
    "$1,000",
    "$2,500",
    "$10,000"
   ],
   "c": 0,
   "why": "It's 20% of up to $10,000 of tuition.",
   "g": 4,
   "p": 54
  }
 ],
 "extra-taxes-on-high-income": [
  {
   "q": "Above what income can the net investment income tax start on a joint return?",
   "a": [
    "$250,000",
    "$125,000",
    "$200,000",
    "$400,000"
   ],
   "c": 0,
   "why": "For a single person, it's $200,000.",
   "g": 5,
   "p": 55
  },
  {
   "q": "What is the net investment income tax rate?",
   "a": [
    "3.8%",
    "0.9%",
    "2.9%",
    "7.65%"
   ],
   "c": 0,
   "why": "It applies to investment income or income over the line, whichever is smaller.",
   "g": 5,
   "p": 56
  },
  {
   "q": "What is the additional Medicare tax rate?",
   "a": [
    "0.9%",
    "1.45%",
    "2.9%",
    "3.8%"
   ],
   "c": 0,
   "why": "An employer takes it out only above $200,000 of pay.",
   "g": 5,
   "p": 57
  }
 ],
 "alternative-minimum-tax": [
  {
   "q": "What is the 2026 AMT exemption for a single person?",
   "a": [
    "$90,100",
    "$70,100",
    "$140,200",
    "$201,750"
   ],
   "c": 0,
   "why": "On a joint return, it's $140,200.",
   "g": 5,
   "p": 58
  }
 ],
 "special-jobs": [
  {
   "q": "At what 2026 pay do you owe Social Security and Medicare tax for a household worker?",
   "a": [
    "$3,000",
    "$400",
    "$600",
    "$2,000"
   ],
   "c": 0,
   "why": "It goes on Schedule H.",
   "g": 5,
   "p": 59
  }
 ],
 "underpaying-during-the-year": [
  {
   "q": "At what amount owed do you usually need estimated payments?",
   "a": [
    "$1,000",
    "$400",
    "$600",
    "$5,000"
   ],
   "c": 0,
   "why": "Count what's left after withholding and refundable credits.",
   "g": 5,
   "p": 60
  },
  {
   "q": "What part of this year's tax avoids the underpayment penalty?",
   "a": [
    "90%",
    "75%",
    "80%",
    "110%"
   ],
   "c": 0,
   "why": "You can also use 100% of last year's tax, if that's smaller.",
   "g": 5,
   "p": 61
  },
  {
   "q": "What part of last year's tax is safe if your income was over $150,000?",
   "a": [
    "110%",
    "90%",
    "100%",
    "125%"
   ],
   "c": 0,
   "why": "Below that income, it's 100%.",
   "g": 5,
   "p": 62
  }
 ],
 "selling-your-home": [
  {
   "q": "How much gain on a main home can a single owner leave out?",
   "a": [
    "$250,000",
    "$125,000",
    "$500,000",
    "$750,000"
   ],
   "c": 0,
   "why": "On a joint return, it can be $500,000.",
   "g": 6,
   "p": 63
  },
  {
   "q": "How long must you own and live in a home to leave out the full gain?",
   "a": [
    "2 of the last 5 years",
    "1 of the last 3 years",
    "3 of the last 5 years",
    "5 of the last 8 years"
   ],
   "c": 0,
   "why": "You can use the break once every 2 years.",
   "g": 6,
   "p": 64
  }
 ],
 "planning-ahead": [
  {
   "q": "How much of a year's taxable income can a carried-forward loss wipe out?",
   "a": [
    "80%",
    "50%",
    "90%",
    "100%"
   ],
   "c": 0,
   "why": "That's for losses from after 2017.",
   "g": 6,
   "p": 65
  }
 ],
 "fixing-an-old-return": [
  {
   "q": "How long after filing can you usually claim a refund?",
   "a": [
    "3 years",
    "1 year",
    "2 years",
    "7 years"
   ],
   "c": 0,
   "why": "Or 2 years after you paid the tax, if that's later.",
   "g": 6,
   "p": 66
  },
  {
   "q": "How long do you have to claim a refund for a bad debt or worthless stock?",
   "a": [
    "7 years",
    "3 years",
    "5 years",
    "10 years"
   ],
   "c": 0,
   "why": "The foreign tax credit gets 10.",
   "g": 6,
   "p": 67
  }
 ],
 "gift-tax": [
  {
   "q": "How much can you give one person in 2026 with no gift tax return?",
   "a": [
    "$19,000",
    "$10,000",
    "$25,000",
    "$38,000"
   ],
   "c": 0,
   "why": "A couple who split gifts can give $38,000.",
   "g": 6,
   "p": 68
  }
 ],
 "estate-tax": [
  {
   "q": "Above what 2026 total is Form 706 required?",
   "a": [
    "$15 million",
    "$1 million",
    "$5 million",
    "$30 million"
   ],
   "c": 0,
   "why": "Count the gross estate plus past taxable gifts.",
   "g": 6,
   "p": 69
  },
  {
   "q": "How long after death is Form 706 due?",
   "a": [
    "9 months",
    "3 months",
    "6 months",
    "12 months"
   ],
   "c": 0,
   "why": "An extension makes it 15.",
   "g": 6,
   "p": 70
  },
  {
   "q": "At what yearly gross income does an estate need Form 1041?",
   "a": [
    "$600",
    "$400",
    "$1,000",
    "$5,000"
   ],
   "c": 0,
   "why": "It's the estate's income tax return.",
   "g": 6,
   "p": 71
  }
 ],
 "foreign-accounts": [
  {
   "q": "Above what total do foreign accounts need an FBAR?",
   "a": [
    "$10,000",
    "$5,000",
    "$50,000",
    "$75,000"
   ],
   "c": 0,
   "why": "Add up every account, even the small ones.",
   "g": 6,
   "p": 72
  },
  {
   "q": "Above what year-end total does a single person in the U.S. file Form 8938?",
   "a": [
    "$50,000",
    "$10,000",
    "$75,000",
    "$100,000"
   ],
   "c": 0,
   "why": "Or more than $75,000 at any time in the year.",
   "g": 6,
   "p": 73
  }
 ]
};
