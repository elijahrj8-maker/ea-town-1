// Made by studio/build_site.py from studio/rounds.py. Cards, orders and messages for the newer games, and which game each lesson has.
window.ROUNDS = {
"sort": {
"gift-or-inheritance": {
"q": "Which basis do you use?",
"piles": [
"Giver's basis",
"Value that day",
"Neither works"
],
"cards": [
[
"Gift that went up, sold at a gain",
0
],
[
"Inherited house that went up",
1
],
[
"Inherited stock that fell before the owner died",
1
],
[
"Gift that had lost value, sold above the giver's basis",
0
],
[
"Gift that had lost value, sold below its value that day",
1
],
[
"Gift that had lost value, sold at a price in between",
2
],
[
"Land from Dad, worth three times what he paid",
0
],
[
"Stock left to you in a will",
1
]
],
"tip": "Gifts carry over, inheritances start over. A gift that had lost value has two starting numbers, and in between there's no gain or loss."
},
"before-you-start": {
"q": "Which pile does it go in?",
"piles": [
"Income",
"Deductions or credits",
"Payments"
],
"cards": [
[
"Social security form",
0
],
[
"Bank interest form",
0
],
[
"Gift to charity",
1
],
[
"Tax taken out of your pay",
2
],
[
"Stock sale with a gain",
0
],
[
"Child care costs",
1
],
[
"Estimated tax you sent in",
2
],
[
"Mortgage interest you paid",
1
]
],
"tip": "Money that came in is income. Money you spent may be a deduction or a credit. Tax you already sent is a payment."
},
"who-must-file": {
"q": "Does this person have to file for 2026?",
"piles": [
"Must file",
"Doesn't have to"
],
"cards": [
[
"Single, 30, with $17,000 of wages",
0
],
[
"Netted $900 from a side business",
0
],
[
"Dependent, 16, with $3,000 of wages",
1
],
[
"Single, 70, with $17,000 of pension income",
1
],
[
"Married filing separately, with $5,000 of wages",
0
],
[
"Joint, both 40, with $30,000 of wages",
1
],
[
"Got advance help with Marketplace insurance",
0
],
[
"Dependent, 10, with $2,000 of interest",
0
]
],
"tip": "Check the income line for the status and age first. Then look for $400 of business profit and other special reasons."
},
"filing-status": {
"q": "Which status fits best?",
"piles": [
"Single",
"Head of household",
"Married, one kind"
],
"cards": [
[
"Divorced December 31, no kids",
0
],
[
"Divorced in May, child at home all year",
1
],
[
"Spouse died this year, not remarried",
2
],
[
"Never married, pays for a dependent parent's home",
1
],
[
"Never married, lives alone",
0
],
[
"Spouse moved out in October, child at home",
2
],
[
"Married, but spouse left in March, child at home",
1
],
[
"Married on December 31",
2
]
],
"tip": "Start with December 31. Unmarried and paying for a child's or parent's home? Head of household. A spouse gone for the last six months can count."
},
"dependents": {
"q": "Can you claim this person for 2026?",
"piles": [
"Qualifying child",
"Qualifying relative",
"Neither one"
],
"cards": [
[
"Your son, 12, who lives with you",
0
],
[
"Your daughter, 21, in college full time",
0
],
[
"Your mom, with $3,000 of income, whom you support",
1
],
[
"Your brother, 32, who made $9,000",
2
],
[
"Your totally disabled son, 40, who lives with you",
0
],
[
"Your son, 25, with no income, whom you support",
1
],
[
"Your daughter, 19, not in school, who made $15,000",
2
],
[
"Your friend, no income, lived with you 3 months",
2
]
],
"tip": "Child: under 19, a student under 24, or totally disabled. Relative: income under $5,300, and you pay over half their support."
},
"resident-or-nonresident": {
"q": "Resident or nonresident for tax?",
"piles": [
"Resident",
"Nonresident"
],
"cards": [
[
"Has a green card",
0
],
[
"Student visa, second year, here 300 days",
1
],
[
"Here 200 days this year on a work visa",
0
],
[
"Here 120 days in each of three years",
1
],
[
"Here 132 days in each of three years, no ties abroad",
0
],
[
"First visit ever, for 25 days",
1
],
[
"Here 132 days a year, filed Form 8840 on time",
1
],
[
"Student visa, eighth year, plans to stay for good",
0
]
],
"tip": "A green card makes you a resident. Otherwise count days, but skip a student's first five calendar years."
},
"kiddie-tax": {
"q": "Whose tax rate applies to this income?",
"piles": [
"The child's own",
"The parent's"
],
"cards": [
[
"A 15-year-old's wages",
0
],
[
"The part of a 9-year-old's interest over $2,700",
1
],
[
"The second $1,350 of a child's dividends",
0
],
[
"A 20-year-old student's dividends over $2,700, no job",
1
],
[
"A 24-year-old student's dividends",
0
],
[
"A 12-year-old's stock gains over $2,700",
1
],
[
"A 17-year-old's tips",
0
],
[
"Interest over $2,700 on money Grandma gave a child",
1
]
],
"tip": "Only unearned income over $2,700 can use the parent's rate. Pay from work, and anyone 24 or older, never does."
},
"when-pay-counts": {
"q": "Is it income in December, January, or never?",
"piles": [
"December",
"January",
"Never taxed"
],
"cards": [
[
"Direct deposit on December 31",
0
],
[
"Check ready December 28, cashed in January",
0
],
[
"Mailed late, couldn't arrive until January",
1
],
[
"Bonus promised and paid in January",
1
],
[
"Holiday ham from the boss",
2
],
[
"$50 gift card at the December party",
0
],
[
"Scholarship money spent on tuition",
2
],
[
"A soldier's combat zone pay",
2
]
],
"tip": "Ask when the person could first have had the money. Then ask if a rule leaves it out."
},
"interest-and-dividends": {
"q": "How is it taxed?",
"piles": [
"Regular rates",
"Lower rates",
"Not taxed now"
],
"cards": [
[
"Bank account interest",
0
],
[
"Qualified dividend",
1
],
[
"City bond interest",
2
],
[
"Capital gain distribution from a fund",
1
],
[
"Dividend on stock held 30 days",
0
],
[
"Return of capital, basis above zero",
2
],
[
"Savings bond interest, not cashed yet",
2
],
[
"U.S. Treasury interest",
0
]
],
"tip": "Interest is usually taxed at regular rates. Qualified dividends and long-term gains get the lower ones."
},
"side-money": {
"q": "Does it go on the return as income?",
"piles": [
"Yes, it's income",
"No income here"
],
"cards": [
[
"A $1,000 bet he won",
0
],
[
"Old couch sold for less than it cost",
1
],
[
"Bike he got for a haircut",
0
],
[
"Profit on sneakers, no form came",
0
],
[
"Money from a crime",
0
],
[
"A birthday gift of cash",
1
],
[
"Cash she found and kept",
0
],
[
"A friend paying back half of dinner",
1
]
],
"tip": "No form doesn't mean no tax. Gifts, money paid back to you, and losses on your own things aren't income."
},
"canceled-debt": {
"q": "Is the forgiven debt income in 2026?",
"piles": [
"Usually income",
"Left out"
],
"cards": [
[
"Credit card settled for less",
0
],
[
"Debt wiped out in bankruptcy",
1
],
[
"Loan your aunt forgives as a gift",
1
],
[
"$5,000 forgiven when you were $9,000 insolvent",
1
],
[
"Student loan forgiven under a repayment plan",
0
],
[
"Student loan forgiven after total disability",
1
],
[
"Main home debt canceled, no deal before 2026",
0
],
[
"Recourse truck loan, balance forgiven",
0
]
],
"tip": "Forgiven debt is income unless a rule leaves it out: bankruptcy, insolvency, a gift, or certain student loans."
},
"rental-losses": {
"q": "What can a stored rental loss wipe out?",
"piles": [
"Yes, it can",
"No, it's stuck"
],
"cards": [
[
"Profit from another rental",
0
],
[
"Wages, with $200,000 of income",
1
],
[
"Interest from a bank",
1
],
[
"Any income, after selling it all to a stranger",
0
],
[
"Dividends, with $160,000 of income",
1
],
[
"Wages, with $80,000 of income, if you help run it",
0
],
[
"Wages, after selling it to your sister",
1
]
],
"tip": "Passive losses cover passive income. The $25,000 side door closes between $100,000 and $150,000. A full sale to a stranger frees everything."
},
"early-retirement-money": {
"q": "Dad's age: 45. Does he owe the 10% penalty?",
"piles": [
"Penalty",
"No penalty"
],
"cards": [
[
"Cashes out his IRA for a truck",
0
],
[
"Rolls it into an IRA on day 40",
1
],
[
"Rolls it into an IRA on day 75, no waiver",
0
],
[
"Uses $8,000 of IRA money for a first home",
1
],
[
"Pays for a cruise with 401(k) money",
0
],
[
"Becomes totally disabled",
1
],
[
"Moves a regular IRA to a Roth",
1
],
[
"Second IRA rollover in the same 12 months",
0
]
],
"tip": "The penalty is 10% before age 59 and a half. A 60-day rollover, a conversion or an exception avoids it."
},
"retirement-income": {
"q": "Does it count when testing Social Security for tax?",
"piles": [
"Counts in the test",
"Doesn't count"
],
"cards": [
[
"Half of your Social Security benefits",
0
],
[
"A regular IRA withdrawal",
0
],
[
"Interest from a city bond",
0
],
[
"IRA money sent straight to a charity",
1
],
[
"A pension check",
0
],
[
"A tax-free payout from a Roth IRA",
1
],
[
"A birthday gift of cash",
1
]
],
"tip": "Add half your benefits, your other income and tax-exempt interest. IRA money sent straight to a charity stays out."
},
"selling-investments": {
"q": "What happens with this sale?",
"piles": [
"Loss counts now",
"Loss has to wait",
"Taxable gain"
],
"cards": [
[
"Sold at a loss, bought nothing back",
0
],
[
"Sold at a loss, bought it back in 10 days",
1
],
[
"Bought more 5 days before selling at a loss",
1
],
[
"Swapped a $1,000 coin when it was worth $4,000",
2
],
[
"Sold at a loss, bought it back in 45 days",
0
],
[
"Spent crypto that had gone up",
2
],
[
"Sold at a loss, and your spouse bought it that week",
1
]
],
"tip": "Look 30 days before and 30 days after a loss. Swapping or spending crypto counts as a sale."
},
"selling-business-property": {
"q": "The buyer pays over 5 years. When is it taxed?",
"piles": [
"All this year",
"As payments arrive",
"Not a taxable gain"
],
"cards": [
[
"Recapture on gym machines",
0
],
[
"Gain on land",
1
],
[
"Interest the buyer pays you",
1
],
[
"Building sold to a company you control",
0
],
[
"Gain on a straight-line building",
1
],
[
"Recapture on a delivery van",
0
],
[
"The part of each payment that's your own basis",
2
],
[
"Land sold for less than its basis",
2
]
],
"tip": "Gain follows the payments. Recapture, and depreciable property sold to your own company, are taxed right away."
},
"working-for-yourself": {
"q": "Can they take it off income without itemizing?",
"piles": [
"Yes",
"No"
],
"cards": [
[
"Half of self-employment tax",
0
],
[
"All of the self-employment tax",
1
],
[
"A SEP contribution for yourself",
0
],
[
"A teacher's move to a new state",
1
],
[
"A soldier's move on orders",
0
],
[
"$2,000 of student loan interest, income $50,000",
0
],
[
"Student loan interest, single, income $120,000",
1
]
],
"tip": "These adjustments work with the standard deduction. Check the income limit, and who is moving."
},
"standard-or-itemized": {
"q": "Can it go on an itemized list?",
"piles": [
"Yes, it can count",
"No, never"
],
"cards": [
[
"Property tax on your home",
0
],
[
"Federal income tax",
1
],
[
"A surgeon's bill you paid yourself",
0
],
[
"A haircut",
1
],
[
"State income tax",
0
],
[
"Gas for driving to work",
1
],
[
"Mortgage interest on the home you bought",
0
],
[
"Cosmetic surgery to look younger",
1
]
],
"tip": "Medical care, state and local taxes, mortgage interest and gifts to charity can count. Everyday living costs can't."
},
"interest-you-can-deduct": {
"q": "Where did the money go? What kind of interest?",
"piles": [
"Home interest",
"Investment interest",
"Personal, no deduction"
],
"cards": [
[
"Loan on the house, to add a bathroom",
0
],
[
"Loan on the house, to buy a boat",
2
],
[
"Loan to buy stock",
1
],
[
"Credit card, for a vacation",
2
],
[
"Mortgage that bought your main home",
0
],
[
"Loan on the house, to pay off credit cards",
2
],
[
"Loan to buy taxable bonds",
1
],
[
"Loan on a houseboat with a bed, kitchen and toilet",
0
]
],
"tip": "Follow the money. It has to buy, build or improve the home that backs up the loan. Money used for stock is investment interest."
},
"giving-to-charity": {
"q": "Can this gift be deducted?",
"piles": [
"Yes, some or all",
"No"
],
"cards": [
[
"Cash to a church, with a receipt",
0
],
[
"A $9,000 painting, with no appraisal",
1
],
[
"Ten hours of volunteer time",
1
],
[
"$12,000 of stock from an exchange, no appraisal",
0
],
[
"Money to a neighbor who lost a job",
1
],
[
"A $300 charity dinner, with a $100 meal",
0
],
[
"Money to someone running for mayor",
1
],
[
"Good used clothes, to a shelter",
0
]
],
"tip": "Ask who got it, what you got back, and what proof you have. Property over $5,000 needs an appraisal, but stock from an exchange doesn't."
},
"disasters-and-theft": {
"q": "It's 2026, and it's your own stuff. Does it count?",
"piles": [
"Can count",
"Doesn't count"
],
"cards": [
[
"Flood the President declared a disaster",
0
],
[
"A pipe that burst on a normal day",
1
],
[
"A stolen bicycle",
1
],
[
"A storm the state declared a disaster",
0
],
[
"Termites in the porch",
1
],
[
"Money stolen in a fake investment",
0
],
[
"A ring you lost",
1
]
],
"tip": "Look for a declared disaster, federal or state. An investment scam is different, because you were trying to make a profit."
},
"the-qbi-deduction": {
"q": "Single, taxable income $350,000. Who can get it?",
"piles": [
"Can get it",
"Gets nothing"
],
"cards": [
[
"A lawyer with a law office",
1
],
[
"A lawn business that pays $100,000 of wages",
0
],
[
"A doctor with a clinic",
1
],
[
"A builder with a big crew",
0
],
[
"A consultant with ten workers",
1
],
[
"A worker with only wages from a job",
1
],
[
"A store with lots of workers",
0
]
],
"tip": "At this income, service businesses like law, health and consulting get nothing. Others need wages or property. Pay from a job never counts."
},
"credits-for-families": {
"q": "Which credit fits this child in 2026?",
"piles": [
"Child tax credit",
"Only the $500 credit",
"Neither one"
],
"cards": [
[
"Your son, 8, with a Social Security number",
0
],
[
"Your daughter, 16 on December 31",
0
],
[
"Your son, who turned 17 on December 30",
1
],
[
"Your dependent grandson, 18",
1
],
[
"Your neighbor's child, 5",
2
],
[
"Your dependent, 6, with an ITIN and no SSN",
1
],
[
"Your son, 30, who supports himself",
2
]
],
"tip": "Under 17 on December 31, with a Social Security number: child tax credit. Other dependents: $500. Not a dependent: nothing."
},
"earned-income-credit": {
"q": "Does this stop Nora from getting the credit?",
"piles": [
"Stops it",
"Doesn't stop it"
],
"cards": [
[
"$12,500 of interest",
0
],
[
"$20,000 of pay from a store",
1
],
[
"Filing Form 2555 for work in France",
0
],
[
"Her child lived with her for 9 months",
1
],
[
"$9,000 of city bond interest, $4,000 of dividends",
0
],
[
"$2,000 of dividends",
1
],
[
"Having no pay from work at all",
0
]
],
"tip": "She needs pay from work, no Form 2555, and $12,200 or less of investment income. City bond interest counts, too."
},
"health-insurance-and-other-credits": {
"q": "Help was based on $30,000. What now, in 2026?",
"piles": [
"Pays some help back",
"Gets more help",
"Nothing changes"
],
"cards": [
[
"Remy makes $40,000 instead",
0
],
[
"Remy makes $22,000 instead",
1
],
[
"Remy makes exactly what he guessed",
2
],
[
"Remy makes $63,000, over the cliff",
0
],
[
"Remy takes $15,000 from an IRA, on top",
0
],
[
"Remy's grandmother gives him $500",
2
],
[
"Remy drives less, and makes $25,000",
1
]
],
"tip": "More income than you guessed means less help. Less income means more. A gift isn't income."
},
"earning-money-abroad": {
"q": "Can Zoe leave this out as foreign earned income?",
"piles": [
"Yes, up to the limit",
"No"
],
"cards": [
[
"Pay from the bakery in Paris",
0
],
[
"Interest from a French bank",
1
],
[
"Pay from a U.S. company for work in Paris",
0
],
[
"Pay from the U.S. government",
1
],
[
"A bonus for her work in Paris",
0
],
[
"Dividends from a French company",
1
],
[
"Pay for two weeks of work back home in Ohio",
1
]
],
"tip": "It has to be pay for work done in another country. It doesn't matter who pays or which bank it goes to, unless it's the U.S. government."
},
"alternative-minimum-tax": {
"q": "Does mirror world add this back for the AMT?",
"piles": [
"Adds it",
"Nothing to add"
],
"cards": [
[
"Buys shares with the option, and keeps them",
0
],
[
"Buys with the option, sells in the same year",
1
],
[
"Takes the standard deduction",
0
],
[
"Itemizes state and local taxes",
0
],
[
"Itemizes cash gifts to charity",
1
],
[
"Gets the option, but hasn't used it yet",
1
],
[
"Regular pay, which both taxes already count",
1
]
],
"tip": "AMT adds back the standard deduction, state taxes, and the bargain on shares you bought with an option and kept."
},
"extra-taxes-on-high-income": {
"q": "You're over the line. Which tax looks at this?",
"piles": [
"0.9% Medicare tax",
"3.8% investment tax",
"Neither one"
],
"cards": [
[
"Wages from a job",
0
],
[
"Dividends from a stock",
1
],
[
"A withdrawal from an IRA",
2
],
[
"Rent from a beach house",
1
],
[
"Profit from a lawn business you run",
0
],
[
"Social Security benefits",
2
],
[
"Gain from selling a stock",
1
],
[
"Interest on a city bond",
2
]
],
"tip": "Pay for work: 0.9%. Money your money makes: 3.8%. Retirement money, Social Security and city bond interest: neither."
},
"special-jobs": {
"q": "Which tax counts this pay?",
"piles": [
"Both taxes",
"Only Social Security",
"Neither one"
],
"cards": [
[
"A nanny's $20,000 of wages",
0
],
[
"A pastor's housing money, spent on rent",
1
],
[
"A soldier's housing allowance",
2
],
[
"A private's combat zone pay",
1
],
[
"A pastor's regular salary",
0
],
[
"A soldier's food allowance",
2
],
[
"A soldier's base pay at home",
0
]
],
"tip": "Pastor's housing and enlisted combat pay skip income tax only. Military housing and food allowances skip both."
},
"underpaying-during-the-year": {
"q": "Is this person safe from the penalty?",
"piles": [
"Safe",
"Not safe"
],
"cards": [
[
"Paid all of last year's tax, income of $80,000",
0
],
[
"Paid 95% of this year's tax, on time",
0
],
[
"Paid nothing until April, and owes $10,000",
1
],
[
"Owes $700 after withholding",
0
],
[
"Paid 100% of last year's tax, income of $200,000",
1
],
[
"Paid half of both years' tax, and owes $6,000",
1
],
[
"Had no tax at all last year",
0
]
],
"tip": "Safe means under $1,000 owed, 90% of this year's tax, or 100% of last year's. Over $150,000 of income, it's 110%."
},
"money-owed-to-someone-who-died": {
"q": "Uncle Otto left it to Milo. Is it taxed?",
"piles": [
"Taxed as income",
"Not income to Milo"
],
"cards": [
[
"Otto's last paycheck",
0
],
[
"Money taken out of Otto's regular IRA",
0
],
[
"Life insurance money",
1
],
[
"Otto's guitar",
1
],
[
"A bonus Otto earned but never got",
0
],
[
"Shares of stock Otto owned",
1
],
[
"IRA money Otto already paid tax on",
1
]
],
"tip": "Money Otto had coming and was never taxed on is income to Milo. Things he owned get a new basis instead."
},
"selling-your-home": {
"q": "Can they leave out some home-sale gain?",
"piles": [
"The full break",
"Part of the break",
"No break"
],
"cards": [
[
"Owned and lived there 4 years",
0
],
[
"Sold after 1 year, for a job 90 miles farther",
1
],
[
"Sold after 1 year, just to get a bigger kitchen",
2
],
[
"Lived there 2 of the last 5 years, then moved out",
0
],
[
"Sold after 18 months because of a divorce",
1
],
[
"Sold a beach house they never lived in",
2
],
[
"Sold after 10 months to care for a sick mom",
1
],
[
"Used the break on another home last year",
2
]
],
"tip": "Two of the last five years gets the full break. Work, health or a surprise gets part of it. Just wanting to move gets nothing."
},
"paying-for-college": {
"q": "What can pay for or count this cost?",
"piles": [
"Credit or 529 plan",
"529 plan only",
"Neither one"
],
"cards": [
[
"Tuition for a degree",
0
],
[
"Room for a full-time student",
1
],
[
"Textbooks for a class",
0
],
[
"Meals for a half-time student",
1
],
[
"A bus ticket home",
2
],
[
"Fees every student has to pay",
0
],
[
"Tuition a tax-free scholarship paid",
2
],
[
"Health insurance for a student",
2
]
],
"tip": "Both cover tuition, fees and books. Only the 529 plan covers room and meals. Travel and insurance never count."
},
"marriage-divorce-and-joint-returns": {
"q": "Which form does this person need?",
"piles": [
"8379, injured",
"8857, innocent",
"Neither one"
],
"cards": [
[
"My refund paid my wife's old student loan",
0
],
[
"My ex hid income, and the IRS wants me to pay",
1
],
[
"My refund paid my own old tax debt",
2
],
[
"My refund went to my husband's child support",
0
],
[
"My ex made up deductions, and I had no idea",
1
],
[
"I knew about the hidden cash when I signed",
2
],
[
"We filed separately, and he owes tax",
2
]
],
"tip": "Injured: they took my refund for someone else's debt. Innocent: they want me to pay for someone else's mistake."
},
"planning-ahead": {
"q": "Jax's rate will be much lower next year. Do it now?",
"piles": [
"Do it this year",
"Wait until next year"
],
"cards": [
[
"Buy supplies the business needs",
0
],
[
"Get paid for a job he just finished",
1
],
[
"Give his planned gift to charity, if he itemizes",
0
],
[
"Sell stock he's owned for exactly one year",
1
],
[
"Put money in a regular IRA for the deduction",
0
],
[
"Move his regular IRA to a Roth IRA",
1
],
[
"Sell stock that lost money, to offset gains",
0
]
],
"tip": "Deductions are worth more in a high-rate year. Income costs less in a low-rate year."
},
"fixing-an-old-return": {
"q": "It's April 13, 2027. Can they still get the refund?",
"piles": [
"Yes, there's time",
"Too late"
],
"cards": [
[
"2023 return, filed in February 2024",
0
],
[
"2022 return, filed on time, forgot a deduction",
1
],
[
"2024 return, filed on time",
0
],
[
"2021 return, for stock that became worthless",
0
],
[
"2020 return, forgot a gift to a church",
1
],
[
"2023 return, filed July 2024 with an extension",
0
],
[
"2021 return, but paid more tax in March 2027",
0
]
],
"tip": "Look for three years from filing or two years from paying, whichever is later. Worthless stock gets seven years."
},
"gift-tax": {
"q": "Single givers in 2026: does this one need Form 709?",
"piles": [
"Form 709",
"No form"
],
"cards": [
[
"$25,000 in cash to a friend",
0
],
[
"$15,000 in cash to a grandchild",
1
],
[
"$40,000 of tuition, paid to the college",
1
],
[
"$40,000 in cash to help with tuition",
0
],
[
"$50,000 bill, paid straight to a hospital",
1
],
[
"A $30,000 car for a nephew",
0
],
[
"$19,000 to each of three friends",
1
]
],
"tip": "It's $19,000 for each person. Tuition and medical bills don't count if you pay the school or the hospital yourself."
},
"estate-tax": {
"q": "Which form is it for?",
"piles": [
"Form 706",
"Form 1041",
"Form 709"
],
"cards": [
[
"Keeping a dead husband's unused amount",
0
],
[
"Interest the estate earns after the death",
1
],
[
"An estate worth $20 million at death",
0
],
[
"Rent paid to the estate this year",
1
],
[
"A $60,000 gift to a son from a living parent",
2
],
[
"Due nine months after the death",
0
],
[
"Needed at $600 of income",
1
]
],
"tip": "706 is what they owned at death. 1041 is what the estate earns later. 709 is for gifts while you're alive."
},
"foreign-accounts": {
"q": "Kai is single and lives in the U.S. What does he file?",
"piles": [
"FBAR only",
"FBAR and Form 8938",
"Neither one"
],
"cards": [
[
"Three banks abroad, $10,500 in all",
0
],
[
"$60,000 in a bank in Italy all year",
1
],
[
"$8,000 in a bank in Spain, and nothing else",
2
],
[
"A house in France in his own name",
2
],
[
"Signs for his boss's $30,000 account in Peru",
0
],
[
"$90,000 in Japan in May, $0 in December",
1
],
[
"$5,000 of euros in a drawer at home",
2
]
],
"tip": "FBAR: accounts over $10,000 together. Form 8938: over $50,000 at year-end, or $75,000 at any time."
},
"exam-day": {
"q": "Is this OK on exam day?",
"piles": [
"That's fine",
"Don't do it"
],
"cards": [
[
"Getting there 30 minutes early",
0
],
[
"Showing a photo of your ID on your phone",
1
],
[
"Using the calculator on the screen",
0
],
[
"Checking your notes during a break",
1
],
[
"Eating a snack from your locker on a break",
0
],
[
"Bringing your own scratch paper",
1
],
[
"Choosing to skip a scheduled break",
0
],
[
"Wearing a hat in the testing room",
1
]
],
"tip": "Bring the right ID and yourself. They give you the rest, and your phone and notes stay put away."
}
},
"steps": {},
"mail": {},
"play": {
"gift-or-inheritance": "sort",
"who-must-file": "sort",
"filing-status": "sort",
"dependents": "sort",
"resident-or-nonresident": "sort",
"when-pay-counts": "sort",
"interest-and-dividends": "sort",
"side-money": "sort",
"canceled-debt": "sort",
"early-retirement-money": "sort",
"selling-investments": "sort",
"standard-or-itemized": "sort",
"interest-you-can-deduct": "sort",
"giving-to-charity": "sort",
"disasters-and-theft": "sort",
"the-qbi-deduction": "sort",
"credits-for-families": "sort",
"earned-income-credit": "sort",
"earning-money-abroad": "sort",
"alternative-minimum-tax": "sort",
"extra-taxes-on-high-income": "sort",
"special-jobs": "sort",
"underpaying-during-the-year": "sort",
"money-owed-to-someone-who-died": "sort",
"selling-your-home": "sort",
"paying-for-college": "sort",
"marriage-divorce-and-joint-returns": "sort",
"planning-ahead": "sort",
"fixing-an-old-return": "sort",
"gift-tax": "sort",
"estate-tax": "sort",
"foreign-accounts": "sort"
}
};
