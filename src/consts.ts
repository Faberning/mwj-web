// Single source of truth for every fact used across the site and its schema.
// Nothing below should be hard-typed again in a page, layout, or component —
// import from here instead.

export const SITE_URL = 'https://mortgageswithjj.co.nz';
export const SITE_NAME = 'Mortgages with JJ';

export const GOOGLE_REVIEWS_URL = 'https://share.google/qIS9bRU5nBPvdRgJi';

// Same 4-step process as Home — reused verbatim across service/area pages
// since the process doesn't change by service or location.
export const PROCESS_STEPS = [
	{
		title: 'Free consultation',
		body: '30-minute chat. No cost. We work out what you actually need and whether I am the right person to help.',
	},
	{
		title: 'Strategy & lender match',
		body: 'I compare your situation across the lender panel, structure the deal, and recommend the best path.',
	},
	{
		title: 'Application & approval',
		body: 'I prepare and submit your application, manage the lender conversation, and chase down approvals.',
	},
	{
		title: 'Settlement & ongoing review',
		body: 'Funds settle, you get the keys (or the better rate), and I check in annually to keep your loan working.',
	},
] as const;

// Every "Talk to JJ" style call to action goes straight to the on-site form (never a
// mailto: or a scroll to another button), so a visitor is one tap from sending a message.
export const CONTACT_FORM_HREF = '/contact/#contact-form';

export const BUSINESS = {
	name: SITE_NAME,
	phoneDisplay: '027 336 3000',
	phoneE164: '+64273363000',
	email: 'info@mortgageswithjj.co.nz',
	address: {
		street: '14 Nukumea Common',
		suburb: 'Orewa',
		region: 'Auckland',
		postcode: '0931',
		country: 'NZ',
	},
	// Matches the Google Business Profile service area (read 21 Dec 2026), plus NZ-wide remote work.
	areaServed: ['Orewa', 'Silverdale', 'Whangaparāoa', 'Hibiscus Coast', 'North Shore', 'Auckland', 'New Zealand'],
	// Same hours as the Google Business Profile (read 21 Dec 2026): Mon to Sat, 8am to 8pm.
	openingHours: { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '08:00', closes: '20:00' },
};

// The 12 searches from the 21 Dec 2026 review (Keyword Planner NZ). Each one has a home page
// on the site; titles, meta, schema and the Google Business Profile services are aligned to them.
//  mortgage broker, mortgage advisor, mortgage broker near me, mortgage advisor near me -> /
//  mortgage broker auckland, best mortgage broker auckland -> / and /auckland-city/
//  mortgage broker north shore -> /north-shore/   mortgage broker orewa -> /orewa/
//  first home loan, first home buyer mortgage -> /services/first-home/ (+ Kāinga Ora guide)
//  first home buyer deposit -> deposit guide   mortgage broker cost -> how advisers get paid guide
export const KNOWS_ABOUT = [
	'Mortgage broker services',
	'Mortgage advice',
	'First home buyer mortgages',
	'First home loans',
	'Kāinga Ora First Home Loan',
	'First home buyer deposits and KiwiSaver',
	'Mortgage refinancing',
	'Property investment lending',
	'New build and construction loans',
];

export const ADVISER = {
	name: 'JJ van der Westhuizen',
	// FAP compliance: always "Mortgage Adviser" (Mortgage Design audit, 29 Oct 2026) — never "Independent", "Senior", "Mortgage Broker" or "AFA".
	title: 'Mortgage Adviser',
	fsp: 'FSP1000031',
	commercialBankingYears: 15,
	advisingYears: 6,
	get experienceYears() {
		return this.commercialBankingYears + this.advisingYears;
	},
	bioDescription:
		'Mortgage Adviser in Orewa with 15 years in commercial banking and six years advising Kiwis on mortgages; accredited with 25+ bank and non-bank lenders across New Zealand.',
};

export const LICENSEE = {
	// FAP compliance: name is fixed — never "NZ"/"New Zealand"/any variant.
	name: 'Mortgage Design Limited',
	fsp: 'FSP752291',
};

export const STATS = {
	lendersCompared: 25,
	googleRating: 5.0,
	googleReviewCount: 48, // Google Maps listing, checked 21 Dec 2026
	feeToClient: 0,
	settledVolume2025: 26,
	settledVolume2025Label: '$26M+',
};

// JJ on the licensee's site. His old profile /j-j-van-der-westhuizen/ returned 404 on 21 Dec 2026;
// the About Us page lists him as "Mortgage Adviser", so the Person node links there instead.
export const LICENSEE_PROFILE_URL = 'https://mortgagedesign.co.nz/about-us/';

export const SAME_AS = [
	'https://www.linkedin.com/in/jwest1977/',
	'https://www.youtube.com/channel/UClIagO25SaM_mjQV7NdlBKQ',
	'https://www.facebook.com/profile.php?id=61589138603376',
	GOOGLE_REVIEWS_URL,
];

export const VIDEO = {
	youtubeId: 'BQYhx7n1gPk',
	title: 'Buying Your First Home in NZ | First Home Buyers | Mortgages with JJ',
	description:
		'Mortgage Adviser JJ van der Westhuizen explains how first home buyers in Auckland and across New Zealand get onto the property ladder — deposit, KiwiSaver, lenders and the steps between.',
};

// Single canonical set — rendered as both the on-page FAQ accordion and the
// FAQPage JSON-LD, so copy and schema can never drift apart.
export const FAQ_ENTRIES = [
	{
		question: 'I am a first home buyer — where do I start?',
		answer:
			'The best first step is a free 30-minute chat. We work out what your deposit actually looks like (savings, KiwiSaver, gifted funds), whether you qualify for the Kāinga Ora First Home Loan, and roughly what you could borrow. From there we map the path to a pre-approval and then to an offer.',
	},
	{
		question: 'How much does it cost to use a mortgage adviser?',
		answer:
			'With the main banks, nothing. The bank pays my commission when your loan settles, and you get full advice, application support, and ongoing reviews at no cost. If you go with a non-bank lender, a fee applies, and I will tell you upfront before any work starts.',
	},
	{
		question: 'How long does pre-approval take?',
		answer:
			'Approval timeframes vary depending on the lender and your circumstances. Some approvals are quick, while others take longer. I keep you informed and follow up to make sure the process moves smoothly.',
	},
	{
		question: 'Do you only work with the big four banks?',
		answer:
			'No. I compare across 25+ bank and non-bank lenders — the four majors, second-tier banks, and specialist lenders for situations the big banks will not look at.',
	},
	{
		question: 'I have been declined by my bank. Can you still help?',
		answer:
			'Often, yes. A decline from one bank does not mean every lender will say no — different lenders have different criteria and appetites. I look at where your situation actually fits and take it to the lender most likely to approve it.',
	},
	{
		question: 'How are you different from going direct to a bank?',
		answer:
			'A bank can only offer its own products. I compare the whole panel, structure the deal around your situation, and manage the process from first chat to settlement — and there is no fee to you when dealing with main banks.',
	},
	{
		question: 'Can I use my KiwiSaver towards the deposit?',
		answer:
			'Often, yes. Many first home buyers withdraw from KiwiSaver to help fund their deposit if they meet the criteria. I help you work out what counts, what you may be eligible for, and how it fits alongside your savings and any gifted funds.',
	},
	{
		question: 'How much can I borrow?',
		answer:
			"Lenders test affordability against your income, your regular expenses and any existing debts — and every lender's servicing test is different. Rather than a generic number, I work out what is realistic for your situation and take it to the lender most likely to say yes.",
	},
	{
		question: 'What documents will I need to apply?',
		answer:
			'Usually proof of ID, recent payslips, a few months of bank statements, and tax summaries if you are self-employed. I give you a clear checklist upfront so nothing slows your application down once it is in.',
	},
	{
		question: 'Should I fix or float — and for how long?',
		answer:
			'It depends on how much certainty you want and what is ahead for you. Most New Zealand home loans use a mix of fixed and floating rather than all-or-nothing. I talk through the structure that suits your plans rather than pushing a one-size-fits-all answer.',
	},
] as const;

export const SERVICES = [
	{
		slug: 'first-home',
		seoTitle: 'First Home Buyer Mortgage & First Home Loan Advice | Mortgages with JJ',
		metaDescription: 'First home buyer mortgage and first home loan advice in Orewa, Auckland and NZ-wide: your deposit, KiwiSaver, the Kāinga Ora First Home Loan and pre-approval.',
		name: 'First Home Buyers',
		serviceType: 'First home buyer mortgage advice',
		eyebrow: 'First Home Buyers',
		title: 'First home buyer mortgages, sorted properly.',
		lede: 'From deposit and KiwiSaver to pre-approval and settlement — a guided path built for people doing this for the very first time. This is my specialty.',
		whoItsFor: [
			'Saving a deposit and not sure what counts towards it',
			"Wondering if you're eligible for the Kāinga Ora First Home Loan",
			'Ready to find out what you could realistically borrow',
			'Confused by pre-approval, conditional offers, and settlement',
		],
		checklistTitle1: 'Documents to gather',
		checklist1: ['Proof of ID', 'Recent payslips', '3 months of bank statements', 'KiwiSaver statement', 'Details of any existing debt'],
		checklistTitle2: 'Questions we work through',
		checklist2: [
			'How much deposit do you actually have, including KiwiSaver and gifted funds?',
			'What lenders and schemes fit your situation?',
			'What can you realistically borrow?',
			'Fixed, floating, or a split — and for how long?',
		],
		faq: [
			{
				question: 'How much deposit do I actually need?',
				answer: "There are genuine lower-deposit paths — including the Kāinga Ora First Home Loan and using your KiwiSaver — if you're eligible. I check which lenders and schemes fit your situation and what your deposit realistically needs to look like.",
			},
			{
				question: 'Can I use my KiwiSaver towards the deposit?',
				answer: 'Often, yes. Many first home buyers withdraw from KiwiSaver to help fund their deposit if they meet the criteria. I help you work out what counts and how it fits alongside your savings and any gifted funds.',
			},
			{
				question: 'How much can I borrow?',
				answer: "Lenders test affordability against your income, expenses and existing debts, and every lender's servicing test differs. I work out what is realistic for your situation and take it to the lender most likely to say yes.",
			},
			{
				question: 'What documents will I need to apply?',
				answer: 'Usually proof of ID, recent payslips, a few months of bank statements, and tax summaries if you are self-employed. I give you a clear checklist upfront.',
			},
		],
	},
	{
		slug: 'refinance',
		metaDescription: 'Coming off a fixed term? Rate reviews, restructures, cashback and break-fee maths from a Mortgage Adviser in Orewa. No fee when dealing with main banks.',
		name: 'Refinance',
		serviceType: 'Mortgage refinance advice',
		eyebrow: 'Refinance',
		title: 'Coming off a fixed term? Make sure you’re not overpaying.',
		lede: 'Rate reviews, cashback offers, structure rebuilds, and break-fee maths. If you have not reviewed your loan in two years, you are probably overpaying.',
		whoItsFor: [
			'Coming off a fixed rate and want to know your real options',
			'Feeling the squeeze on repayments and want them restructured',
			'Curious what cashback offers are actually worth',
			"Not sure whether breaking a fixed term early makes sense",
		],
		checklistTitle1: 'What to have ready',
		checklist1: ['Your current loan statement', 'Details of your fixed-rate expiry date', 'Recent payslips', 'A rough sense of your property’s current value'],
		checklistTitle2: 'What we work through',
		checklist2: [
			'Whether your current lender or a new one offers the better deal',
			'Break-fee costs versus the savings from switching now',
			'Whether a restructure (not just a new rate) solves the real problem',
			'Cashback offers versus the total cost over the fixed term',
		],
		faq: [
			{
				question: 'Should I go to my bank or use a mortgage adviser?',
				answer: 'A bank only offers its own products. I compare 25+ bank and non-bank lenders and manage the whole application — and there is no fee to you when dealing with main banks.',
			},
			{
				question: 'Is it worth breaking my fixed term early?',
				answer: 'Sometimes — it depends on the break fee versus what you would save on a lower rate for the remaining term. I work through the actual numbers with you rather than guessing.',
			},
			{
				question: 'What documents will I need to apply?',
				answer: 'Usually your current loan statement, recent payslips, and a few months of bank statements. I give you a clear checklist upfront.',
			},
			{
				question: 'Should I fix or float — and for how long?',
				answer: 'It depends on how much certainty you want and what is ahead for you. Most New Zealand home loans use a mix of fixed and floating rather than all-or-nothing. I talk through the structure that suits your plans.',
			},
		],
	},
	{
		slug: 'investment',
		metaDescription: 'Investment property mortgage advice: DTI rules, equity release, portfolio structure and lender appetite for investors. No fee when dealing with main banks.',
		name: 'Investment Property',
		serviceType: 'Investment property mortgage advice',
		eyebrow: 'Investment Property',
		title: 'Grow a portfolio without overstretching.',
		lede: 'DTI rules, equity release, multi-property structures, and lender appetite for investors. I help you grow without overstretching.',
		whoItsFor: [
			'Buying your first investment property',
			'Looking to release equity from an existing property',
			'Growing an existing portfolio and need the structure right',
			'Wondering how debt-to-income (DTI) rules affect what you can borrow',
		],
		checklistTitle1: 'Documents to gather',
		checklist1: ['Proof of ID', 'Recent payslips or business financials', 'Details of any existing properties and their loans', 'Rental appraisal (if refinancing an existing rental)'],
		checklistTitle2: 'Questions we work through',
		checklist2: [
			'How current DTI rules affect what you can borrow',
			'Whether releasing equity from an existing property makes sense',
			'The right ownership and lending structure for your goals',
			'Which lenders currently have appetite for investors',
		],
		faq: [
			{
				question: 'How do DTI rules affect what I can borrow?',
				answer: 'Debt-to-income rules cap borrowing as a multiple of your income, and the exact treatment varies by lender. I work through how this applies to your situation and which lenders have room to move.',
			},
			{
				question: 'Can I use equity from my existing home to buy an investment property?',
				answer: 'Often, yes, if you have enough equity and the numbers stack up. I work out what is realistically available and how it fits your wider plans.',
			},
			{
				question: 'Do you only work with the big four banks?',
				answer: 'No. I compare across 25+ bank and non-bank lenders — the four majors, second-tier banks, and specialist lenders for situations the big banks will not look at.',
			},
			{
				question: 'How much does it cost to use a mortgage adviser?',
				answer: 'With the main banks, nothing. The bank pays my commission when your loan settles, and you get full advice, application support, and ongoing reviews at no cost. If you go with a non-bank lender, a fee applies, and I will tell you upfront before any work starts.',
			},
		],
	},
	{
		slug: 'new-build',
		metaDescription: 'New build and off-the-plans finance: staged drawdowns, deposit options and lenders that suit your build, from a Mortgage Adviser in Orewa.',
		name: 'New Build',
		serviceType: 'New build mortgage advice',
		eyebrow: 'New Build',
		title: 'Building or buying off the plans, financed properly.',
		lede: 'Building or buying off the plans comes with its own lending quirks. I handle the staged-drawdown detail so you can focus on the house.',
		whoItsFor: [
			'Building a new home and need to understand staged drawdowns',
			'Buying off the plans and want the finance sorted before you commit',
			'Wanting to understand how a new build affects your deposit options',
			'Working with a builder or developer and need finance to keep pace',
		],
		checklistTitle1: 'Documents to gather',
		checklist1: ['Fixed-price building contract (or plans and specifications)', 'Council-approved plans, if available', 'Proof of ID', 'Recent payslips'],
		checklistTitle2: 'Questions we work through',
		checklist2: [
			'How staged drawdowns work and what triggers each payment',
			'What deposit options are available for new builds in your situation',
			'Which lenders are comfortable financing your specific build type',
			'How to keep finance timelines aligned with your builder’s schedule',
		],
		faq: [
			{
				question: 'How does financing a new build differ from an existing home?',
				answer: 'New builds are typically financed through staged drawdowns — the lender releases funds as construction reaches agreed milestones, rather than one lump sum at settlement. I walk you through exactly how that works for your build.',
			},
			{
				question: 'What deposit do I need for a new build?',
				answer: 'Deposit requirements for new builds can differ from existing homes, and the details depend on your lender and circumstances. I check what applies to your situation rather than assuming a standard figure.',
			},
			{
				question: 'What documents will I need to apply?',
				answer: 'Usually your building contract or plans, proof of ID, recent payslips, and a few months of bank statements. I give you a clear checklist upfront.',
			},
			{
				question: 'How long does pre-approval take?',
				answer: 'Timeframes vary with the lender and your circumstances. Some approvals are quick, others take longer. I keep you informed and follow up to keep it moving.',
			},
		],
	},
] as const;

export const AREAS = [
	{
		slug: 'orewa',
		metaDescription: 'JJ van der Westhuizen, Mortgage Adviser based in Orewa. First home, refinance, new build and investment lending across Orewa, Red Beach and the Hibiscus Coast.',
		name: 'Orewa',
		eyebrow: 'Orewa',
		title: 'Mortgage adviser in Orewa.',
		lede: 'I am based at 14 Nukumea Common in Orewa. I help first home buyers, families, refinancers, new build clients and investors from Orewa, Red Beach and Hatfields Beach, and across the Hibiscus Coast.',
		whyLocal: 'Orewa is home, so I meet most clients here, over coffee on the main street or at your kitchen table. The Coast has a mix of beachside homes, older family houses and new subdivisions, and lenders look at each a little differently. People call what I do a mortgage broker or a mortgage adviser; in New Zealand it is the same job, and the law calls it a Mortgage Adviser.',
		faq: [
			{
				question: 'Is there a local mortgage adviser in Orewa?',
				answer: 'Yes. I am JJ van der Westhuizen, a Mortgage Adviser based at 14 Nukumea Common in Orewa. I work under the licence of Mortgage Design Limited (FSP752291). I can meet you locally or run the whole process remotely, whichever suits you.',
			},
			{
				question: 'Is a mortgage broker the same as a mortgage adviser?',
				answer: 'In New Zealand they usually describe the same job: someone who compares lenders and helps you apply for a home loan. "Mortgage adviser" is the term the law uses, because anyone giving mortgage advice must be licensed or work under a licensed Financial Advice Provider.',
			},
			{
				question: 'How does a mortgage adviser get paid?',
				answer: 'Lenders pay me a commission when your loan settles. If you go with a non-bank lender, a fee applies, and I will tell you upfront before any work starts. You can read exactly how I am paid on my Important Information page.',
			},
			{
				question: 'Which areas around Orewa do you cover?',
				answer: 'Orewa, Red Beach, Hatfields Beach, Silverdale, Millwater, Milldale, the Whangaparāoa Peninsula and the rest of the Hibiscus Coast, plus clients anywhere in New Zealand by phone and video.',
			},
			{
				question: 'Can you help first home buyers in Orewa?',
				answer: 'Yes. We work out what your deposit really looks like, from savings, KiwiSaver and any gifted funds, whether the Kāinga Ora First Home Loan could fit, and then get you to pre-approval so you can make an offer with confidence.',
			},
			{
				question: 'How many lenders do you compare?',
				answer: 'I compare 25+ bank and non-bank lenders. I explain why I am recommending a lender, and you always choose.',
			},
		],
	},
	{
		slug: 'hibiscus-coast',
		metaDescription: 'Mortgage Adviser based in Orewa, helping first home buyers, refinancers and investors across Orewa, Whangaparāoa and Silverdale.',
		name: 'Hibiscus Coast',
		eyebrow: 'Hibiscus Coast',
		title: 'Your local mortgage adviser on the Hibiscus Coast.',
		lede: "Based in Orewa, I work with first home buyers, refinancers, investors, and new build clients across the Hibiscus Coast — Orewa, Whangaparāoa, Silverdale, and Ōrewa Beach.",
		whyLocal: "I live and work on the Hibiscus Coast, so I know the streets, the school zones, and the way local lenders view properties here — not just the national averages.",
		faq: [
			{
				question: 'Do you meet clients in person on the Hibiscus Coast?',
				answer: 'Yes — I am based in Orewa and happy to meet locally, or we can do the whole process remotely if that suits you better.',
			},
			{
				question: 'I am a first home buyer — where do I start?',
				answer: 'The best first step is a free 30-minute chat. We work out what your deposit actually looks like, whether you qualify for the Kāinga Ora First Home Loan, and roughly what you could borrow.',
			},
			{
				question: 'How much does it cost to use a mortgage adviser?',
				answer: 'With the main banks, nothing. The bank pays my commission when your loan settles. If you go with a non-bank lender, a fee applies, and I will tell you upfront before any work starts.',
			},
		],
	},
	{
		slug: 'whangaparaoa',
		metaDescription: 'Mortgage adviser for the Whangaparāoa Peninsula, from Red Beach and Stanmore Bay to Gulf Harbour and Army Bay. Based in Orewa.',
		name: 'Whangaparāoa',
		eyebrow: 'Whangaparāoa Peninsula',
		title: 'Mortgage adviser for the Whangaparāoa Peninsula.',
		lede: 'Based just up the road in Orewa, I help first home buyers, families, refinancers and investors across the Peninsula, from Red Beach and Stanmore Bay to Gulf Harbour and Army Bay.',
		whyLocal: 'The Peninsula has a real mix of homes: established family houses, beachside sections, and newer homes around Gulf Harbour and the marina. Lenders look at each of those a little differently, and I work with clients across all of them, in person on the Coast or remotely.',
		faq: [
			{
				question: 'Is there a local mortgage adviser for Whangaparāoa?',
				answer: 'Yes. I am JJ van der Westhuizen, a Mortgage Adviser based at 14 Nukumea Common in Orewa, a short drive from the Peninsula. I can meet you locally or run the whole process remotely, whichever suits you.',
			},
			{
				question: 'What is the difference between a mortgage broker and a mortgage adviser?',
				answer: 'In New Zealand they usually describe the same job: someone who compares lenders and helps you apply for a home loan. "Mortgage adviser" is the term the law uses, because anyone giving mortgage advice must be licensed or work under a licensed Financial Advice Provider. I work under the licence of Mortgage Design Limited (FSP752291).',
			},
			{
				question: 'How much does a mortgage adviser cost?',
				answer: 'With the main banks, nothing. The bank pays my commission when your loan settles, so there is no fee to you. If you go with a non-bank lender, a fee applies, and I will tell you upfront before any work starts.',
			},
			{
				question: 'Is it cheaper to go through a mortgage adviser than my bank?',
				answer: 'It can be, but nobody can promise you a better rate. A bank can only offer its own products, while I compare 25+ bank and non-bank lenders and structure the loan around your situation. Where it often helps most is getting the structure and the lender right the first time.',
			},
			{
				question: 'What is the downside of using a mortgage adviser?',
				answer: 'The main things to understand are how your adviser is paid and which lenders they can use. Advisers are paid commission by lenders, and not every adviser can place loans with every lender. I am required to put your interests first and to tell you how I am paid, and you can read that on my Important Information page.',
			},
			{
				question: 'Can I buy a new build on the Peninsula with a smaller deposit?',
				answer: "Possibly. New builds are treated differently under the Reserve Bank's loan-to-value ratio (LVR) rules, so some lenders will consider a smaller deposit than for an existing home. Whether that works for you depends on the build, the lender and your income, which is what we work through together.",
			},
			{
				question: 'Can I use my KiwiSaver to buy my first home in Whangaparāoa?',
				answer: 'Often, yes, if you meet the criteria. Many first home buyers combine a KiwiSaver withdrawal with their savings and gifted funds. I help you work out what counts and whether the Kāinga Ora First Home Loan could fit as well.',
			},
			{
				question: 'Which lenders can you use, and do you work with non-bank lenders?',
				answer: 'I compare 25+ lenders, including the main banks and a range of non-bank lenders. Non-bank lenders can suit people whose situation does not fit a bank\'s criteria, for example after a decline or with less common income. I explain why I am recommending a lender, and you always choose.',
			},
			{
				question: 'Can you help if I am self-employed or on contract or casual income?',
				answer: 'Often, yes. Lenders assess self-employed, contract and casual income differently, and some are more flexible than others about how long you have been earning it and how it is shown. I look at how your income is set up and take your application to the lenders most likely to accept it.',
			},
			{
				question: 'What will a mortgage adviser ask me for?',
				answer: 'Usually proof of ID, recent payslips or other proof of income, a few months of bank statements, details of any debts, and where your deposit is coming from. If you are self-employed, lenders also want your tax summaries or financial statements. I give you a checklist at the start so nothing is missed.',
			},
		],
	},
	{
		slug: 'silverdale',
		metaDescription: 'Mortgage adviser for Silverdale and Millwater, based just up the road in Orewa. First home, new build, self-employed and refinance advice.',
		name: 'Silverdale and Millwater',
		eyebrow: 'Silverdale and Millwater',
		title: 'Mortgage adviser for Silverdale and Millwater.',
		lede: 'Based a few minutes away in Orewa, I help first home buyers, new build clients, self-employed locals and refinancers across Silverdale, Millwater, Milldale and out towards Dairy Flat.',
		whyLocal: 'Silverdale and Millwater have grown fast, with whole streets of newer homes, house and land packages, and plenty of tradespeople and small business owners. Lenders look at new builds, contract income and self-employed income in their own ways, and that is most of the work I do here, in person on the Coast or remotely.',
		faq: [
			{
				question: 'Is there a local mortgage adviser for Silverdale and Millwater?',
				answer: 'Yes. I am JJ van der Westhuizen, a Mortgage Adviser based at 14 Nukumea Common in Orewa, a short drive from Silverdale and Millwater. I can meet you locally or run the whole process remotely, whichever suits you.',
			},
			{
				question: 'Can you help me buy my first home in Millwater or Silverdale?',
				answer: 'Yes. We start by working out what your deposit really looks like, from savings, KiwiSaver and any gifted funds, and whether the Kāinga Ora First Home Loan could fit. Then we get you to pre-approval so you can make an offer with confidence.',
			},
			{
				question: 'How does finance work for a new build or house and land package?',
				answer: 'Most construction loans are paid out in stages as the build reaches agreed milestones, rather than in one lump sum. Turnkey contracts usually work more like buying an existing home, with most of the money paid at completion. I explain which applies to your contract and line up a lender that suits it.',
			},
			{
				question: 'I am self-employed or a contractor. Can I still get a mortgage?',
				answer: 'Often, yes. Lenders assess self-employed, contract and fluctuating income differently, and some are more flexible than others about how long you have been trading and how your income is shown. I look at how your income is set up and take your application to the lenders most likely to accept it.',
			},
			{
				question: 'Can you help with a top-up for renovations or consolidating debt?',
				answer: 'Yes. A top-up adds to your existing home loan, and some people use one to pay off higher-interest debts. It can lower what you pay each month, but spreading short-term debt over a long mortgage term can cost more overall. I go through the trade-offs with you before you decide.',
			},
			{
				question: 'When would a non-bank lender make sense?',
				answer: 'Non-bank lenders can suit people whose situation does not fit a bank, for example after a decline, with a short trading history, or with less common income. Their pricing and fees usually differ from the main banks, and with a non-bank lender a fee applies, which I tell you about upfront before any work starts.',
			},
			{
				question: 'How much does a mortgage adviser cost?',
				answer: 'With the main banks, nothing. The bank pays my commission when your loan settles, so there is no fee to you. If you go with a non-bank lender, a fee applies, and I will tell you upfront before any work starts.',
			},
			{
				question: 'What will a mortgage adviser ask me for?',
				answer: 'Usually proof of ID, recent payslips or other proof of income, a few months of bank statements, details of any debts, and where your deposit is coming from. If you are self-employed, lenders also want your tax summaries or financial statements. I give you a checklist at the start so nothing is missed.',
			},
			{
				question: 'What should I tell my mortgage adviser?',
				answer: 'Everything that affects your finances: all your debts, including buy now pay later and credit cards, any changes coming up at work, and anything that has gone wrong with credit before. Lenders usually find these things anyway, and knowing early lets me pick a lender that fits instead of facing a surprise decline.',
			},
			{
				question: 'What are the red flags to watch for with a mortgage?',
				answer: 'Watch for advice that never explains why a lender was chosen, pressure to sign quickly, a structure you do not understand, or costs that only show up late. You should always be told how your adviser is paid and which lenders they can use. If something does not make sense, ask until it does.',
			},
		],
	},
	{
		slug: 'north-shore',
		metaDescription: 'Mortgage broker for the North Shore, from Albany to Devonport. JJ, a Mortgage Adviser, compares 25+ lenders for first home, refinance, investment and new build.',
		name: 'North Shore',
		eyebrow: 'North Shore',
		title: 'Mortgage advice for North Shore buyers and homeowners.',
		lede: 'From Albany and Browns Bay to Takapuna and Devonport, I help North Shore clients with first home buying, refinancing, investment and new build finance.',
		whyLocal: 'The North Shore spans a wide range of price points and property types — I work with clients across all of them, not just one corner of the market.',
		faq: [
			{
				question: 'Do you cover the whole North Shore?',
				answer: 'Yes — from Albany through to Devonport, I work with clients across the North Shore, in person or remotely.',
			},
			{
				question: 'Should I go to my bank or use a mortgage adviser?',
				answer: 'A bank only offers its own products. I compare 25+ bank and non-bank lenders and manage the whole application — and there is no fee to you when dealing with main banks.',
			},
			{
				question: 'How much can I borrow?',
				answer: "Lenders test affordability against your income, expenses and existing debts, and every lender's servicing test differs. I work out what is realistic for your situation.",
			},
		],
	},
	{
		slug: 'rodney',
		metaDescription: 'Mortgage advice across Warkworth, Wellsford, Helensville and the wider Rodney district, including lifestyle blocks and new subdivisions.',
		name: 'Rodney',
		eyebrow: 'Rodney',
		title: 'Local mortgage advice across the Rodney district.',
		lede: 'Warkworth, Wellsford, Helensville, and the wider Rodney district — I help buyers, refinancers, investors, and new build clients across the whole area.',
		whyLocal: 'Rodney covers a lot of ground, from lifestyle blocks to new subdivisions. I know how lenders treat the different property types you find out here.',
		faq: [
			{
				question: 'Do you cover lifestyle blocks and rural properties?',
				answer: 'Yes — lending on lifestyle and rural properties works a little differently to a standard residential loan, and I can talk you through what applies to your property.',
			},
			{
				question: 'I have been declined by my bank. Can you still help?',
				answer: 'Often, yes. A decline from one bank does not mean every lender will say no. I look at where your situation actually fits and take it to the lender most likely to approve it.',
			},
			{
				question: 'What documents will I need to apply?',
				answer: 'Usually proof of ID, recent payslips, a few months of bank statements, and tax summaries if you are self-employed.',
			},
		],
	},
	{
		slug: 'west-coast',
		metaDescription: 'Mortgage advice for West Auckland, from Henderson and New Lynn to Titirangi and Te Atatū. First home, refinance, investment and new build.',
		name: 'West Auckland',
		eyebrow: 'West Auckland',
		title: 'Mortgage advice for West Auckland buyers and homeowners.',
		lede: 'Henderson, New Lynn, Titirangi, Te Atatū, and the wider West Auckland area — I help first home buyers, refinancers, investors, and new build clients across the region.',
		whyLocal: 'West Auckland has its own mix of established suburbs and new development — I work with clients across both.',
		faq: [
			{
				question: 'Do you work with clients across all of West Auckland?',
				answer: 'Yes — from Henderson to Titirangi and everywhere between, in person or remotely.',
			},
			{
				question: 'How are you different from going direct to a bank?',
				answer: 'A bank can only offer its own products. I compare the whole panel, structure the deal around your situation, and manage the process from first chat to settlement — and there is no fee to you when dealing with main banks.',
			},
			{
				question: 'Can I use my KiwiSaver towards the deposit?',
				answer: 'Often, yes. Many first home buyers withdraw from KiwiSaver to help fund their deposit if they meet the criteria.',
			},
		],
	},
	{
		slug: 'auckland-city',
		metaDescription: 'Mortgage broker for Auckland Central, from the CBD to Ponsonby and Mount Eden, including apartments and character homes. 25+ bank and non-bank lenders compared.',
		name: 'Auckland Central',
		eyebrow: 'Auckland Central',
		title: 'Mortgage advice for Auckland Central buyers and homeowners.',
		lede: 'From the CBD to Ponsonby, Mount Eden, and the inner suburbs, I help first home buyers, refinancers, investors, and new build clients across Auckland Central.',
		whyLocal: 'Inner-city apartments, character villas, and everything in between — lender appetite varies a lot across Auckland Central property types, and I know which lenders fit which situation.',
		faq: [
			{
				question: 'Can you help with financing an apartment?',
				answer: 'Yes — apartment lending has its own considerations (body corporate, unit size, leasehold vs freehold) and not every lender treats them the same way. I know which lenders fit which apartment types.',
			},
			{
				question: 'Do you only work with the big four banks?',
				answer: 'No. I compare across 25+ bank and non-bank lenders — the four majors, second-tier banks, and specialist lenders.',
			},
			{
				question: 'What documents will I need to apply?',
				answer: 'Usually proof of ID, recent payslips, a few months of bank statements, and tax summaries if you are self-employed.',
			},
		],
	},
] as const;

export const CALCULATOR_FAQ = [
	{
		question: 'Why is the "total interest paid" so much?',
		answer: 'Mortgages are long. Even at a moderate interest rate, paying back a typical loan over 30 years means a lot of interest — often more than the original loan amount itself. This is why even small reductions in the rate, or paying off the loan faster, can save tens or hundreds of thousands. Worth a conversation if it surprises you.',
	},
	{
		question: "What's NOT included in this calculation?",
		answer: 'The calculator gives you the principal-and-interest repayment only. It does not include lender establishment or admin fees, property valuation costs, legal fees, insurance, council rates and body corporate fees, or any Low Equity Margin. These are part of the real cost of owning a home and I would factor them in when we run actual numbers for your situation.',
	},
	{
		question: "Are these numbers what I'll actually be offered?",
		answer: "No — this is an illustration. Real lender offers depend on your income, deposit, employment situation, credit history, the property itself, and the lender's current appetite. That's exactly what I do — work out which lender will give you the best actual offer based on your specific situation, not the textbook one.",
	},
	{
		question: 'What interest rate should I put in?',
		answer: 'Use a rate close to what you would realistically expect to be offered. Current advertised rates for owner-occupied home loans in NZ vary by lender, term, and loan-to-value ratio — I can help you use a realistic figure for your situation.',
	},
	{
		question: 'What about a fixed/floating split?',
		answer: 'Most home loans in NZ are split between a fixed-rate portion and a floating-rate portion. The right split depends on your circumstances. This calculator uses a single blended rate to keep things simple — if you would like to model a specific split for your situation, that is exactly the kind of conversation worth having.',
	},
] as const;

// Re-hosted in-repo (public/downloads/) so it survives the WordPress → Astro
// cutover — the old /wp-content/uploads/... path won't exist post-migration.
export const FHB_GUIDE_PATH = '/downloads/MWJ_FirstHomeBuyer_Guide_v1.pdf';

export const FHB_GUIDE = {
	title: 'The First Home Buyer Guide',
	whatsInside: [
		'How much deposit you actually need, and what counts towards it',
		'Using KiwiSaver and the Kāinga Ora First Home Loan',
		'What lenders look for, and how to prepare your documents',
		'Pre-approval, conditional offers, and settlement — step by step',
		'Common mistakes first home buyers make, and how to avoid them',
	],
};

export const WHO_I_WORK_WITH = [
	{
		title: 'First home buyers',
		description:
			'Deposit options, KiwiSaver withdrawals, Kāinga Ora First Home Loan eligibility, and low-deposit lender appetite. Start to settlement, no detail glossed over.',
	},
	{
		title: 'Growing families',
		description:
			'Upsizing for another child, a better school zone, or the home you’ll stay in for the next ten years. Lender treatment of childcare costs and parental leave matters here.',
	},
	{
		title: 'Professionals',
		description:
			'Nurses, doctors, teachers — your income is reliable, but lender income-policy treatment varies wildly. I know which lenders treat your situation favourably.',
	},
	{
		title: 'South African expats',
		description:
			'Recently arrived from SA? I understand the income-documentation challenges, the NZ credit-history gap, and how the visa-to-PR pathway affects lending.',
	},
	{
		title: 'Property investors',
		description:
			'A different game. Lender appetite, equity release, DTI rules, and structure — I help you plan beyond the next purchase.',
	},
	{
		title: 'Self-employed',
		description:
			'Business owner, limited company, sole trader, contractor — lender treatment of your income is the difference between approval and decline.',
	},
] as const;

// Ring-fence for each GEO lever: the page links out to every platform the lever lives on,
// and every platform post links back to the page. Add each post's URL here the day it goes out
// (and the YouTube video ID once uploaded). Until a platform has a post for this lever, the page
// links to JJ's profile on that platform instead, so every lever page reaches every platform.
// Instagram stays out until JJ's handle is known.
export type LeverPosts = {
	youtubeId?: string;
	facebook?: string;
	linkedin?: string;
	google?: string;
	instagram?: string;
};

export const LEVER_POSTS: Record<string, LeverPosts> = {
	// Oct 2026 area lever (live page)
	// YouTube, Facebook (4:5 video) and GBP posted 23 Nov 2026, 8:33am NZ.
	whangaparaoa: {
		youtubeId: 'oJsCxLWmgpg',
		facebook: 'https://www.facebook.com/reel/1529623555704754/',
		google: 'https://local.google.com/place?id=8907758318961936231&use=posts&lpsid=CAIQACoeChxtc3BfaDp4T0plMV9XeGZyZVB4WTZTeGJpRXNn',
	},
	// Oct 2026 industry lever (live post)
	'how-much-deposit-first-home-buyer-nz': {
		// YouTube, Facebook (4:5 video) and GBP posted 18 Nov 2026, 10:44pm NZ.
		youtubeId: 'OCqxrmya8MA',
		facebook: 'https://www.facebook.com/reel/3589376374565723/',
		google: 'https://local.google.com/place?id=8907758318961936231&use=posts&lpsid=CAIQACoeChxtc3BfaDpMUmZmVHBqbnJDeW1MZXpJamtRNld3',
	},
	// Oct 2026 post, own lever since Nov
	'mortgage-broker-vs-mortgage-adviser-nz': {
		// YouTube, Facebook (4:5 video) and GBP posted 21 Nov 2026, 4:33pm NZ.
		youtubeId: 'zXqAAPJJ8cQ',
		facebook: 'https://www.facebook.com/reel/1022559224245375/',
		google: 'https://local.google.com/place?id=8907758318961936231&use=posts&lpsid=CAIQACoeChxtc3BfaDpaWlFFMDN0bTJrUjVnakktdnRodi1n',
	},
	// Nov 2026 industry lever (refresh). Facebook 4:5 video posted 30 Nov 2026, 9:09pm NZ
	// (replaces the 12 Nov text-only post as the page's Facebook link).
	'how-do-mortgage-brokers-get-paid-nz-2': {
		facebook: 'https://www.facebook.com/reel/980967734769665/',
		// YouTube and GBP posted 13 Nov 2026, 8:40pm NZ.
		youtubeId: 'DoABoqRbFX0',
		google: 'https://local.google.com/place?id=8907758318961936231&use=posts&lpsid=CAIQACoeChxtc3BfaDpFN3FEaV9ocjRIWDJManhWb0NxcTJ3',
	},
	// Nov 2026 area lever
	silverdale: {
		// YouTube, Facebook (4:5 video) and GBP posted 18 Nov 2026, 10:43pm NZ.
		youtubeId: 'sllWcKlz9cA',
		facebook: 'https://www.facebook.com/reel/1657340182418895/',
		google: 'https://local.google.com/place?id=8907758318961936231&use=posts&lpsid=CAIQACoeChxtc3BfaDowUm1najhGT3hXUzRrUmg5eUR3QlZ3',
	},
	// Nov 2026 industry lever
	'south-african-expats-mortgage-work-visa-nz': {
		// YouTube, Facebook (4:5 video) and GBP posted 21 Nov 2026, 4:33pm NZ.
		youtubeId: 'CcywzlZ-WdI',
		facebook: 'https://www.facebook.com/reel/40218485674465265/',
		google: 'https://local.google.com/place?id=8907758318961936231&use=posts&lpsid=CAIQACoeChxtc3BfaDp6Rk9FQ2I1MzVaTk5xdzVXcHZ4MVZR',
	},
	// Event lever: One Night in Pretoria, Sat 28 Nov 2026 (page /one-night-in-pretoria/).
	// YouTube Short, Facebook Reel and GBP event post (localPosts/5999269171832048164) posted 25 Nov 2026;
	// GBP button pointed at this page 27 Nov 2026. Still to add: instagram, linkedin (JJ's article).
	'one-night-in-pretoria': {
		youtubeId: 'anCU4K-t7K8',
		facebook: 'https://www.facebook.com/reel/1460685946055100/',
		google: 'https://local.google.com/place?id=8907758318961936231&use=posts&lpsid=CAIQACoeChxtZXBfaDoxY3ctdTVSYll5bFZCdVFuNmJJWnhn',
	},
};

export const PLATFORM_PROFILES = {
	youtube: 'https://www.youtube.com/channel/UClIagO25SaM_mjQV7NdlBKQ',
	facebook: 'https://www.facebook.com/profile.php?id=61589138603376',
	linkedin: 'https://www.linkedin.com/in/jwest1977/',
	google: GOOGLE_REVIEWS_URL,
	instagram: '',
} as const;

// Internal links that tie every guide, lever page, area and service together
// (21 Dec 2026). Each lever article links to its siblings, the Orewa hub and a
// service; area and service pages link back to the guides.
export const GUIDE = {
	deposit: { href: '/how-much-deposit-first-home-buyer-nz/', label: 'How much deposit do first home buyers really need in NZ?' },
	brokerVsAdviser: { href: '/mortgage-broker-vs-mortgage-adviser-nz/', label: 'What is the difference between a mortgage broker and a mortgage adviser?' },
	adviserCost: { href: '/how-do-mortgage-brokers-get-paid-nz-2/', label: 'How do mortgage advisers get paid, and is there a cost to you?' },
	saExpats: { href: '/south-african-expats-mortgage-work-visa-nz/', label: 'Can South African expats on a work visa get a mortgage in NZ?' },
	kiwisaverGift: { href: '/can-you-use-kiwisaver-and-gifted-deposit-together-first-home-2/', label: 'Can you use KiwiSaver and a gifted deposit together?' },
	firstHomeLoan: { href: '/kainga-ora-first-home-loan-low-deposit-buyers-nz/', label: 'The Kāinga Ora First Home Loan for low-deposit buyers' },
	investorDti: { href: '/how-much-can-you-borrow-property-investor-dti-rules/', label: 'How much can a property investor borrow under the DTI rules?' },
	lvrDti: { href: '/what-is-the-difference-between-lvr-and-dti-rules-nz-mortgages-2026/', label: 'LVR and DTI rules: what is the difference?' },
	declined: { href: '/what-happens-if-your-bank-declines-your-mortgage-application-nz/', label: 'What happens if your bank declines your mortgage application?' },
	howLongFix: { href: '/how-long-should-i-fix-my-mortgage-for-in-2026-nz-mortgage-broker-guide/', label: 'How long should I fix my mortgage for?' },
	split: { href: '/what-is-a-fixed-and-floating-split-and-which-is-better-in-2026/', label: 'Fixed and floating splits explained' },
	refinance: { href: '/when-should-you-refinance-nz-mortgage-break-fees/', label: 'When should you refinance, and what about break fees?' },
	payFaster: { href: '/how-to-structure-mortgage-pay-off-faster-nz/', label: 'How to structure your mortgage to pay it off faster' },
	orewa: { href: '/orewa/', label: 'Mortgage adviser in Orewa' },
	whangaparaoa: { href: '/whangaparaoa/', label: 'Mortgage adviser for the Whangaparāoa Peninsula' },
	silverdale: { href: '/silverdale/', label: 'Mortgage adviser for Silverdale and Millwater' },
	hibiscus: { href: '/hibiscus-coast/', label: 'Mortgage advice across the Hibiscus Coast' },
	svcFirstHome: { href: '/services/first-home/', label: 'First home buyer mortgage advice' },
	svcRefinance: { href: '/services/refinance/', label: 'Refinancing and refixing advice' },
	svcInvestment: { href: '/services/investment/', label: 'Property investment lending' },
	svcNewBuild: { href: '/services/new-build/', label: 'New build and construction finance' },
} as const;

type GuideLink = { href: string; label: string };
const G = GUIDE;

// The six GEO lever pages, in the order they went out.
export const LEVER_GUIDES: GuideLink[] = [G.whangaparaoa, G.deposit, G.brokerVsAdviser, G.adviserCost, G.silverdale, G.saExpats];

// Blog post slug -> related links shown under the article.
export const POST_RELATED: Record<string, GuideLink[]> = {
	'how-much-deposit-first-home-buyer-nz': [G.firstHomeLoan, G.kiwisaverGift, G.lvrDti, G.saExpats, G.svcFirstHome, G.orewa],
	'mortgage-broker-vs-mortgage-adviser-nz': [G.adviserCost, G.declined, G.deposit, G.orewa, G.whangaparaoa, G.silverdale],
	'how-do-mortgage-brokers-get-paid-nz-2': [G.brokerVsAdviser, G.declined, G.refinance, G.orewa, G.silverdale, G.whangaparaoa],
	'south-african-expats-mortgage-work-visa-nz': [G.deposit, G.kiwisaverGift, G.declined, G.brokerVsAdviser, G.svcFirstHome, G.orewa],
	'can-you-use-kiwisaver-and-gifted-deposit-together-first-home-2': [G.deposit, G.firstHomeLoan, G.saExpats, G.svcFirstHome, G.orewa],
	'kainga-ora-first-home-loan-low-deposit-buyers-nz': [G.deposit, G.kiwisaverGift, G.lvrDti, G.svcFirstHome, G.orewa],
	'how-much-can-you-borrow-property-investor-dti-rules': [G.lvrDti, G.howLongFix, G.split, G.svcInvestment, G.orewa],
	'what-is-the-difference-between-lvr-and-dti-rules-nz-mortgages-2026': [G.investorDti, G.deposit, G.firstHomeLoan, G.svcInvestment, G.orewa],
	'what-happens-if-your-bank-declines-your-mortgage-application-nz': [G.brokerVsAdviser, G.adviserCost, G.saExpats, G.svcFirstHome, G.orewa],
	'how-long-should-i-fix-my-mortgage-for-in-2026-nz-mortgage-broker-guide': [G.split, G.refinance, G.payFaster, G.svcRefinance, G.orewa],
	'what-is-a-fixed-and-floating-split-and-which-is-better-in-2026': [G.howLongFix, G.payFaster, G.refinance, G.svcRefinance, G.orewa],
	'when-should-you-refinance-nz-mortgage-break-fees': [G.howLongFix, G.split, G.adviserCost, G.svcRefinance, G.orewa],
	'how-to-structure-mortgage-pay-off-faster-nz': [G.split, G.howLongFix, G.refinance, G.svcRefinance, G.orewa],
};

// Service slug -> guides shown on the service page.
export const SERVICE_GUIDES: Record<string, GuideLink[]> = {
	'first-home': [G.deposit, G.kiwisaverGift, G.firstHomeLoan, G.saExpats, G.lvrDti, G.declined],
	refinance: [G.refinance, G.howLongFix, G.split, G.payFaster, G.adviserCost],
	investment: [G.investorDti, G.lvrDti, G.howLongFix, G.split],
	'new-build': [G.deposit, G.firstHomeLoan, G.lvrDti, G.silverdale],
};

// Area slug -> guides for area pages that do not list their own.
export const AREA_GUIDES: Record<string, GuideLink[]> = {
	orewa: [...LEVER_GUIDES, G.kiwisaverGift, G.firstHomeLoan, G.declined, G.refinance, G.hibiscus],
	'hibiscus-coast': [G.orewa, G.whangaparaoa, G.silverdale, G.deposit, G.brokerVsAdviser, G.adviserCost, G.saExpats],
	'north-shore': [G.deposit, G.brokerVsAdviser, G.adviserCost, G.refinance, G.orewa],
	rodney: [G.orewa, G.deposit, G.brokerVsAdviser, G.adviserCost, G.svcNewBuild],
	'west-coast': [G.deposit, G.brokerVsAdviser, G.adviserCost, G.refinance, G.orewa],
	'auckland-city': [G.deposit, G.brokerVsAdviser, G.adviserCost, G.investorDti, G.orewa],
};
