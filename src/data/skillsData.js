// Comprehensive Skill-to-Income Mapping Database
// Provides realistic, actionable income opportunities for underprivileged individuals

export const skillsDatabase = {
  cooking: {
    name: "Cooking",
    icon: "ChefHat",
    color: "orange",
    incomePaths: [
      {
        id: 1,
        title: "Home Tiffin Service",
        description: "Prepare and deliver daily meals to working professionals, students, and bachelors in your area",
        dailyEarning: { min: 300, max: 1200 },
        monthlyEarning: { min: 8000, max: 35000 },
        startupCost: { min: 2000, max: 5000 },
        feasibility: 90,
        demandLevel: "Very High",
        timeToStart: "1-2 days",
        pricing: [
          { item: "Lunch only", price: "₹60-80/meal" },
          { item: "Lunch + Dinner", price: "₹100-140/day" },
          { item: "Monthly (lunch)", price: "₹1800-2400" }
        ],
        actionPlan: [
          "Decide your menu - start with 4-5 dishes you make really well",
          "Calculate cost per meal (ingredients + gas + packaging + 30% profit)",
          "Buy containers and packaging materials (₹500-1000 investment)",
          "Create a simple menu card with photos and prices",
          "Tell everyone - neighbors, local shopkeepers, watchmen",
          "Start with minimum 5 regular customers before scaling"
        ],
        startTodayChecklist: [
          "Cook your best dish and photograph it beautifully",
          "Create WhatsApp Business account with menu",
          "Tell 15 people in your building about your service",
          "Post in 3 local WhatsApp groups",
          "Offer first week at 20% discount to build customer base"
        ],
        tips: [
          "Hygiene is your biggest selling point - keep kitchen spotless",
          "Start delivering in walking distance to save costs",
          "Get FSSAI registration when you hit 20 customers"
        ]
      },
      {
        id: 2,
        title: "Event & Party Catering",
        description: "Provide catering for small parties, birthdays, poojas, and family functions",
        dailyEarning: { min: 0, max: 8000 },
        monthlyEarning: { min: 8000, max: 40000 },
        startupCost: { min: 5000, max: 15000 },
        feasibility: 75,
        demandLevel: "High",
        timeToStart: "1 week",
        pricing: [
          { item: "10-person party", price: "₹3000-5000" },
          { item: "25-person function", price: "₹8000-12000" },
          { item: "50-person event", price: "₹15000-25000" }
        ],
        actionPlan: [
          "Create 3 menu packages - Budget, Standard, Premium",
          "Practice cooking for 20+ people efficiently",
          "Get large cooking vessels and serving dishes",
          "Build a list of helpers you can call for big orders",
          "Partner with tent house and decoration services for referrals"
        ],
        startTodayChecklist: [
          "List 5 upcoming events in your family/friends circle",
          "Offer to cater one event at cost price for testimonials",
          "Take photos and videos of your cooking process",
          "Register on JustDial and Google My Business"
        ],
        tips: [
          "Always overestimate quantities by 10%",
          "Build relationships with tent house owners",
          "Keep a list of backup helpers ready"
        ]
      },
      {
        id: 3,
        title: "Homemade Snacks & Pickles",
        description: "Prepare and sell homemade snacks, pickles, masalas, and ready-to-eat items",
        dailyEarning: { min: 200, max: 800 },
        monthlyEarning: { min: 5000, max: 25000 },
        startupCost: { min: 3000, max: 8000 },
        feasibility: 85,
        demandLevel: "High",
        timeToStart: "3-5 days",
        pricing: [
          { item: "Pickle (500g)", price: "₹150-250" },
          { item: "Namkeen (250g)", price: "₹80-120" },
          { item: "Ladoo (12 pcs)", price: "₹200-350" }
        ],
        actionPlan: [
          "Identify 3-4 items you make exceptionally well",
          "Perfect your recipe for consistent taste",
          "Calculate exact costs including packaging",
          "Design simple labels with ingredients and contact",
          "Start selling through WhatsApp and nearby shops"
        ],
        startTodayChecklist: [
          "Make a batch of your best product",
          "Package nicely and give samples to 10 neighbors",
          "Ask local grocery stores about consignment selling",
          "Post photos on WhatsApp status"
        ],
        tips: [
          "Festival seasons are goldmines - prepare in advance",
          "Offer gift hampers during Diwali",
          "Get testimonials from happy customers"
        ]
      },
      {
        id: 4,
        title: "Cooking Classes",
        description: "Teach regional cuisine, baking, or healthy cooking to interested learners",
        dailyEarning: { min: 500, max: 2000 },
        monthlyEarning: { min: 6000, max: 25000 },
        startupCost: { min: 1000, max: 3000 },
        feasibility: 80,
        demandLevel: "Medium",
        timeToStart: "1 week",
        pricing: [
          { item: "Single class (2-3 dishes)", price: "₹500-800" },
          { item: "4-week course", price: "₹3000-5000" },
          { item: "Private session", price: "₹1500-3000" }
        ],
        actionPlan: [
          "Choose your specialty (regional cuisine, baking, health food)",
          "Design a structured curriculum",
          "Set up clean, well-lit cooking demonstration space",
          "Create social media presence with cooking videos",
          "Start with free/low-cost demo class to attract students"
        ],
        startTodayChecklist: [
          "Record a 5-minute recipe video on your phone",
          "Post on Instagram Reels/YouTube Shorts",
          "Ask 5 friends if they'd pay to learn cooking",
          "Create list of 10 dishes you can teach"
        ],
        tips: [
          "Short recipe reels can go viral - post consistently",
          "Offer 'mother-daughter' or 'couple' cooking classes",
          "Create recipe cards for students to take home"
        ]
      },
      {
        id: 5,
        title: "Cloud Kitchen / Food Delivery",
        description: "Partner with Swiggy/Zomato to sell food from home kitchen",
        dailyEarning: { min: 500, max: 3000 },
        monthlyEarning: { min: 15000, max: 80000 },
        startupCost: { min: 10000, max: 30000 },
        feasibility: 65,
        demandLevel: "Very High",
        timeToStart: "2-4 weeks",
        pricing: [
          { item: "Thali", price: "₹80-150" },
          { item: "Biryani (serves 1)", price: "₹150-250" },
          { item: "North Indian combo", price: "₹120-200" }
        ],
        actionPlan: [
          "Get FSSAI license (basic registration is simple)",
          "Create focused menu - 8-10 items max",
          "Set up dedicated cooking and packaging area",
          "Apply on Swiggy/Zomato partner portal",
          "Invest in proper delivery packaging"
        ],
        startTodayChecklist: [
          "Research FSSAI basic registration online",
          "Download Swiggy/Zomato partner app",
          "List 10 dishes suitable for delivery",
          "Calculate food cost for each dish"
        ],
        tips: [
          "Start with niche - don't try to sell everything",
          "Packaging quality affects ratings significantly",
          "Maintain consistency - same taste every time"
        ]
      }
    ]
  },

  stitching: {
    name: "Stitching & Tailoring",
    icon: "Scissors",
    color: "purple",
    incomePaths: [
      {
        id: 1,
        title: "Alteration Services",
        description: "Quick alterations for readymade clothes - most in-demand tailoring service",
        dailyEarning: { min: 200, max: 800 },
        monthlyEarning: { min: 6000, max: 25000 },
        startupCost: { min: 3000, max: 8000 },
        feasibility: 95,
        demandLevel: "Very High",
        timeToStart: "Same day",
        pricing: [
          { item: "Trouser length", price: "₹50-80" },
          { item: "Shirt fitting", price: "₹100-150" },
          { item: "Full dress alteration", price: "₹200-400" }
        ],
        actionPlan: [
          "Set up workspace with good lighting and machine",
          "Create rate card for common alterations",
          "Partner with 3-5 nearby readymade garment shops",
          "Offer same-day service for premium pricing",
          "Maintain quick turnaround to build reputation"
        ],
        startTodayChecklist: [
          "Print simple rate card with your services",
          "Visit 5 clothing stores near you",
          "Offer special introduction rate for first month",
          "Tell your neighbors and building residents"
        ],
        tips: [
          "24-hour service commands premium rates",
          "Keep extra buttons and hooks handy",
          "Build rapport with shop owners for steady referrals"
        ]
      },
      {
        id: 2,
        title: "Custom Blouse Stitching",
        description: "Designer blouse stitching for sarees - high demand, high margins",
        dailyEarning: { min: 300, max: 1500 },
        monthlyEarning: { min: 8000, max: 40000 },
        startupCost: { min: 5000, max: 12000 },
        feasibility: 80,
        demandLevel: "High",
        timeToStart: "1 week",
        pricing: [
          { item: "Plain blouse", price: "₹200-350" },
          { item: "Designer padded", price: "₹400-700" },
          { item: "Heavy work blouse", price: "₹800-1500" }
        ],
        actionPlan: [
          "Learn 15-20 trending blouse designs from social media",
          "Create design catalog with photos",
          "Practice on old fabric before customer orders",
          "Partner with saree shops for customer referrals",
          "Build Instagram presence showcasing your work"
        ],
        startTodayChecklist: [
          "Photograph your 5 best blouse designs",
          "Create Instagram page for your work",
          "Visit 3 saree shops with your samples",
          "Offer 2 free blouses for testimonial photos"
        ],
        tips: [
          "Wedding season is peak - book in advance",
          "Keep fabric samples of popular designs",
          "Offer fitting guarantee - adjust free if needed"
        ]
      },
      {
        id: 3,
        title: "Kids Clothing",
        description: "Handmade kids clothes - trendy designs, repeat customers",
        dailyEarning: { min: 300, max: 1200 },
        monthlyEarning: { min: 8000, max: 35000 },
        startupCost: { min: 5000, max: 15000 },
        feasibility: 78,
        demandLevel: "High",
        timeToStart: "1-2 weeks",
        pricing: [
          { item: "Kids frock (2-5 yrs)", price: "₹300-500" },
          { item: "Party dress", price: "₹600-1200" },
          { item: "Ethnic outfit set", price: "₹800-1500" }
        ],
        actionPlan: [
          "Research trending kids fashion on Instagram/Pinterest",
          "Source fabric from wholesale markets",
          "Create sample collection in popular sizes",
          "Sell through Instagram, flea markets, exhibitions",
          "Build parent network for repeat orders"
        ],
        startTodayChecklist: [
          "Design 3 kids outfits in trending styles",
          "Check fabric prices at nearest wholesale market",
          "Create Instagram page with product photos",
          "Ask parent-friends for honest feedback"
        ],
        tips: [
          "Festivals = big sales opportunity",
          "Offer sibling matching sets",
          "Birthday party dresses have high margins"
        ]
      },
      {
        id: 4,
        title: "Stitching Classes",
        description: "Teach tailoring skills to women wanting to learn",
        dailyEarning: { min: 300, max: 1000 },
        monthlyEarning: { min: 6000, max: 25000 },
        startupCost: { min: 8000, max: 20000 },
        feasibility: 85,
        demandLevel: "Medium-High",
        timeToStart: "2 weeks",
        pricing: [
          { item: "Basic course (3 months)", price: "₹5000-8000" },
          { item: "Advanced course", price: "₹8000-15000" },
          { item: "Private training", price: "₹500-800/session" }
        ],
        actionPlan: [
          "Create structured 3-month curriculum",
          "Set up space with 3-4 practice machines",
          "Prepare learning materials and practice fabric",
          "Register on UrbanPro, JustDial",
          "Issue certificates upon course completion"
        ],
        startTodayChecklist: [
          "Write syllabus for beginner course",
          "Post in local WhatsApp groups",
          "Offer free demo class this weekend",
          "Create simple batch schedule"
        ],
        tips: [
          "Certificates increase perceived value",
          "Placement assistance brings more students",
          "Morning batches work well for housewives"
        ]
      },
      {
        id: 5,
        title: "Boutique / Designer Wear",
        description: "Create custom designer outfits for weddings and special occasions",
        dailyEarning: { min: 500, max: 5000 },
        monthlyEarning: { min: 15000, max: 100000 },
        startupCost: { min: 20000, max: 50000 },
        feasibility: 60,
        demandLevel: "Medium",
        timeToStart: "1-2 months",
        pricing: [
          { item: "Designer kurti set", price: "₹2000-4000" },
          { item: "Wedding lehenga (making)", price: "₹5000-15000" },
          { item: "Bridal ensemble", price: "₹15000-50000" }
        ],
        actionPlan: [
          "Develop signature design style",
          "Build professional portfolio with shoots",
          "Network with makeup artists, photographers",
          "Participate in exhibitions and pop-ups",
          "Build strong social media presence"
        ],
        startTodayChecklist: [
          "Create one showstopper piece",
          "Get professional photos taken",
          "Connect with 3 wedding vendors",
          "Start Instagram with your best work"
        ],
        tips: [
          "One viral design can change everything",
          "Collaborate with influencers for reach",
          "Focus on one specialty initially"
        ]
      }
    ]
  },

  repairing: {
    name: "Repairing",
    icon: "Wrench",
    color: "blue",
    incomePaths: [
      {
        id: 1,
        title: "Mobile Phone Repair",
        description: "Fix screens, batteries, software issues - everyone needs this",
        dailyEarning: { min: 400, max: 2000 },
        monthlyEarning: { min: 10000, max: 60000 },
        startupCost: { min: 8000, max: 25000 },
        feasibility: 75,
        demandLevel: "Very High",
        timeToStart: "1-2 weeks",
        pricing: [
          { item: "Screen guard + cleaning", price: "₹50-100" },
          { item: "Battery replacement", price: "₹500-1500" },
          { item: "Screen repair", price: "₹1500-5000" }
        ],
        actionPlan: [
          "Learn repairs through YouTube tutorials extensively",
          "Start with simple repairs - cleaning, screen guards",
          "Buy basic repair toolkit (₹2000-5000)",
          "Source spare parts from wholesale markets/online",
          "Set up small counter or offer doorstep service"
        ],
        startTodayChecklist: [
          "Watch 10 phone repair tutorials",
          "Fix a friend's phone for practice",
          "Check prices of repair tools online",
          "Tell 20 people you offer phone repair"
        ],
        tips: [
          "Screen repairs have highest margins",
          "Build relationship with parts wholesalers",
          "Offer free diagnosis to attract customers"
        ]
      },
      {
        id: 2,
        title: "Home Appliance Repair",
        description: "Fix fans, mixers, irons, water purifiers - essential home services",
        dailyEarning: { min: 300, max: 1500 },
        monthlyEarning: { min: 8000, max: 45000 },
        startupCost: { min: 5000, max: 15000 },
        feasibility: 80,
        demandLevel: "High",
        timeToStart: "1 week",
        pricing: [
          { item: "Fan repair", price: "₹150-400" },
          { item: "Mixer/grinder repair", price: "₹200-600" },
          { item: "Water purifier service", price: "₹300-800" }
        ],
        actionPlan: [
          "Master 5-6 common appliance repairs",
          "Build portable repair kit",
          "Register on Urban Company/UrbanClap",
          "Distribute pamphlets in residential areas",
          "Offer same-day service premium"
        ],
        startTodayChecklist: [
          "List all appliances you can fix",
          "Create rate card",
          "Visit 10 homes with your business card",
          "Post in local society WhatsApp groups"
        ],
        tips: [
          "Summer = AC/cooler/fan season",
          "Winter = heater/geyser demand",
          "Build regular maintenance contracts"
        ]
      },
      {
        id: 3,
        title: "Computer/Laptop Repair",
        description: "Hardware fixes, software troubleshooting, virus removal, upgrades",
        dailyEarning: { min: 400, max: 2500 },
        monthlyEarning: { min: 12000, max: 70000 },
        startupCost: { min: 10000, max: 30000 },
        feasibility: 70,
        demandLevel: "High",
        timeToStart: "2 weeks",
        pricing: [
          { item: "OS installation", price: "₹500-800" },
          { item: "Virus removal", price: "₹300-500" },
          { item: "Laptop service (full)", price: "₹800-1500" }
        ],
        actionPlan: [
          "Learn hardware/software troubleshooting deeply",
          "Set up remote support tools for software issues",
          "Partner with local computer shops for referrals",
          "Target small offices for AMC contracts",
          "Build reputation through quality work"
        ],
        startTodayChecklist: [
          "Fix 3 friends' computer problems",
          "Set up TeamViewer/AnyDesk for remote support",
          "Create service listing on LinkedIn",
          "Contact 5 small offices about their IT needs"
        ],
        tips: [
          "Remote support = serve customers anywhere",
          "AMC contracts provide stable monthly income",
          "Data backup services have high profit margins"
        ]
      },
      {
        id: 4,
        title: "Two-Wheeler Mechanic",
        description: "Bike and scooter servicing - massive market in every neighborhood",
        dailyEarning: { min: 400, max: 2000 },
        monthlyEarning: { min: 12000, max: 60000 },
        startupCost: { min: 15000, max: 40000 },
        feasibility: 72,
        demandLevel: "Very High",
        timeToStart: "2-3 weeks",
        pricing: [
          { item: "General service", price: "₹300-500" },
          { item: "Oil change", price: "₹400-700" },
          { item: "Full engine service", price: "₹1500-3000" }
        ],
        actionPlan: [
          "Learn servicing through apprenticeship or courses",
          "Get essential tools and equipment",
          "Find location with some space for work",
          "Source genuine and aftermarket parts",
          "Build regular customer base through quality work"
        ],
        startTodayChecklist: [
          "Service your own/friend's bike",
          "Find nearest spare parts dealer",
          "Scope out potential workspace locations",
          "Tell every bike owner you know"
        ],
        tips: [
          "Doorstep service differentiates you",
          "Early morning slots work for office-goers",
          "Build relationship with spare parts dealers"
        ]
      },
      {
        id: 5,
        title: "Furniture & Carpentry",
        description: "Repair furniture, doors, cabinets; restoration and polishing",
        dailyEarning: { min: 300, max: 2000 },
        monthlyEarning: { min: 10000, max: 60000 },
        startupCost: { min: 10000, max: 30000 },
        feasibility: 75,
        demandLevel: "High",
        timeToStart: "1-2 weeks",
        pricing: [
          { item: "Chair repair", price: "₹200-500" },
          { item: "Door fixing", price: "₹300-800" },
          { item: "Furniture polishing", price: "₹50-100/sqft" }
        ],
        actionPlan: [
          "Build before/after portfolio of your work",
          "Invest in quality hand and power tools",
          "Partner with real estate agents for handover work",
          "Target offices and restaurants for regular contracts",
          "Offer free inspection with repair quotes"
        ],
        startTodayChecklist: [
          "Repair something in your own home",
          "Take before/after photos",
          "Tell 10 neighbors about your service",
          "Check furniture in nearby offices"
        ],
        tips: [
          "New tenant move-ins need lots of carpentry work",
          "Office furniture maintenance = recurring income",
          "Keep sample wood finishes to show customers"
        ]
      }
    ]
  },

  teaching: {
    name: "Teaching & Tutoring",
    icon: "GraduationCap",
    color: "green",
    incomePaths: [
      {
        id: 1,
        title: "Home Tuition",
        description: "Teach school students - the most reliable tutoring income",
        dailyEarning: { min: 200, max: 1500 },
        monthlyEarning: { min: 5000, max: 40000 },
        startupCost: { min: 500, max: 2000 },
        feasibility: 95,
        demandLevel: "Very High",
        timeToStart: "Same day",
        pricing: [
          { item: "1st-5th class", price: "₹1000-2000/month" },
          { item: "6th-8th class", price: "₹1500-3000/month" },
          { item: "9th-10th (board)", price: "₹2500-5000/month" }
        ],
        actionPlan: [
          "Identify 2-3 subjects you can teach confidently",
          "Set rates based on local market research",
          "Register on tutor platforms like Superprof",
          "Create schedule for multiple students",
          "Track progress and share with parents"
        ],
        startTodayChecklist: [
          "List subjects and classes you can teach",
          "Ask 5 neighbors if their kids need tuition",
          "Post in parent WhatsApp groups",
          "Offer free first class to new students"
        ],
        tips: [
          "Results speak - help students score well",
          "Parents pay more for board exam years",
          "Group tuition = more income per hour"
        ]
      },
      {
        id: 2,
        title: "Online Tutoring",
        description: "Teach students online - unlimited reach, flexible timing",
        dailyEarning: { min: 300, max: 2500 },
        monthlyEarning: { min: 8000, max: 70000 },
        startupCost: { min: 2000, max: 8000 },
        feasibility: 85,
        demandLevel: "Very High",
        timeToStart: "3-5 days",
        pricing: [
          { item: "Per hour (live)", price: "₹300-800" },
          { item: "Monthly package (8 classes)", price: "₹2000-5000" },
          { item: "Recorded course", price: "₹1000-5000" }
        ],
        actionPlan: [
          "Set up proper teaching environment at home",
          "Create digital teaching materials/presentations",
          "Join platforms like Vedantu, Chegg, Superprof",
          "Record short demo lessons for marketing",
          "Build student base through referrals"
        ],
        startTodayChecklist: [
          "Test your internet and camera setup",
          "Create Zoom/Google Meet account",
          "Prepare one great demo lesson",
          "Post availability on social media"
        ],
        tips: [
          "Early morning/late evening for international students",
          "Record classes - sell as courses later",
          "Good reviews = 2x the rates possible"
        ]
      },
      {
        id: 3,
        title: "Skill-Based Coaching",
        description: "Teach music, art, dance, languages, coding - your special skills",
        dailyEarning: { min: 300, max: 2000 },
        monthlyEarning: { min: 6000, max: 50000 },
        startupCost: { min: 3000, max: 15000 },
        feasibility: 80,
        demandLevel: "High",
        timeToStart: "1 week",
        pricing: [
          { item: "Music lesson (1 hr)", price: "₹500-1500" },
          { item: "Art class", price: "₹400-1000" },
          { item: "Language course (monthly)", price: "₹3000-8000" }
        ],
        actionPlan: [
          "Define your teaching specialty clearly",
          "Create structured learning curriculum",
          "Set up appropriate space/equipment",
          "Showcase student progress on social media",
          "Partner with schools for after-school programs"
        ],
        startTodayChecklist: [
          "Create curriculum outline",
          "Record demo video of your skill",
          "Identify 5 potential first students",
          "Set up Instagram/YouTube for your teaching"
        ],
        tips: [
          "Showcase student performances/artwork",
          "Parents love certificates and achievements",
          "Summer vacation classes are very popular"
        ]
      },
      {
        id: 4,
        title: "Competitive Exam Coaching",
        description: "Help students prepare for JEE, NEET, CAT, government exams",
        dailyEarning: { min: 500, max: 5000 },
        monthlyEarning: { min: 15000, max: 150000 },
        startupCost: { min: 5000, max: 20000 },
        feasibility: 65,
        demandLevel: "Very High",
        timeToStart: "2-3 weeks",
        pricing: [
          { item: "Subject (per month)", price: "₹3000-8000" },
          { item: "Full course package", price: "₹30000-100000" },
          { item: "Doubt clearing session", price: "₹500-1500/hr" }
        ],
        actionPlan: [
          "Master the exam syllabus and pattern thoroughly",
          "Create comprehensive study materials",
          "Develop test series for practice",
          "Track student progress systematically",
          "Build reputation through student results"
        ],
        startTodayChecklist: [
          "Choose one exam to specialize in",
          "Review latest syllabus and pattern",
          "Solve last 5 years' papers yourself",
          "Create sample practice questions"
        ],
        tips: [
          "Success stories = marketing gold",
          "Free YouTube content builds credibility",
          "Toppers attract more students automatically"
        ]
      },
      {
        id: 5,
        title: "Corporate Training",
        description: "Train professionals in soft skills, communication, technical skills",
        dailyEarning: { min: 2000, max: 15000 },
        monthlyEarning: { min: 20000, max: 200000 },
        startupCost: { min: 5000, max: 20000 },
        feasibility: 55,
        demandLevel: "Medium-High",
        timeToStart: "1-2 months",
        pricing: [
          { item: "Half-day workshop", price: "₹10000-30000" },
          { item: "Full-day training", price: "₹20000-50000" },
          { item: "Monthly program", price: "₹50000-150000" }
        ],
        actionPlan: [
          "Identify your training specialty",
          "Create professional training modules with activities",
          "Build LinkedIn network with HR professionals",
          "Partner with training consultancies",
          "Develop case studies and interactive workshops"
        ],
        startTodayChecklist: [
          "Create training portfolio document",
          "Connect with 10 HR managers on LinkedIn",
          "Offer free 1-hour webinar",
          "Research corporate training rates in your city"
        ],
        tips: [
          "Certifications add credibility",
          "Start with startups - easier to get in",
          "LinkedIn is your best marketing tool"
        ]
      }
    ]
  },

  cleaning: {
    name: "Cleaning Services",
    icon: "Sparkles",
    color: "cyan",
    incomePaths: [
      {
        id: 1,
        title: "Home Deep Cleaning",
        description: "Thorough cleaning of homes - kitchen, bathroom, full house",
        dailyEarning: { min: 300, max: 1500 },
        monthlyEarning: { min: 8000, max: 45000 },
        startupCost: { min: 3000, max: 10000 },
        feasibility: 90,
        demandLevel: "Very High",
        timeToStart: "Same day",
        pricing: [
          { item: "1 BHK deep clean", price: "₹1500-2500" },
          { item: "2 BHK deep clean", price: "₹2500-4000" },
          { item: "Kitchen deep clean", price: "₹800-1500" }
        ],
        actionPlan: [
          "Create service packages (basic, deep, move-out)",
          "Invest in quality cleaning supplies",
          "Register on Urban Company, Housejoy",
          "Build regular monthly cleaning contracts",
          "Train helpers for larger jobs"
        ],
        startTodayChecklist: [
          "List your cleaning packages with prices",
          "Buy essential cleaning supplies (₹2000)",
          "Tell 15 neighbors about services",
          "Post in apartment WhatsApp groups"
        ],
        tips: [
          "Before Diwali is PEAK season",
          "Monthly contracts = stable income",
          "Take before/after photos for testimonials"
        ]
      },
      {
        id: 2,
        title: "Office Cleaning Contracts",
        description: "Regular cleaning for offices, shops, commercial spaces",
        dailyEarning: { min: 400, max: 2000 },
        monthlyEarning: { min: 12000, max: 60000 },
        startupCost: { min: 8000, max: 25000 },
        feasibility: 75,
        demandLevel: "High",
        timeToStart: "1-2 weeks",
        pricing: [
          { item: "Small shop (daily)", price: "₹3000-5000/month" },
          { item: "Office (500 sqft)", price: "₹5000-8000/month" },
          { item: "One-time deep clean", price: "₹5000-15000" }
        ],
        actionPlan: [
          "Create professional proposal with services",
          "Visit offices/shops and pitch services",
          "Offer competitive monthly rates",
          "Hire team members for multiple contracts",
          "Maintain consistent quality for renewals"
        ],
        startTodayChecklist: [
          "Create one-page service proposal",
          "List 10 offices/shops in your area",
          "Visit 5 offices with your pitch",
          "Get competitor pricing for reference"
        ],
        tips: [
          "Early morning cleaning suits most offices",
          "Offer trial period for new clients",
          "Build relationship with building managers"
        ]
      },
      {
        id: 3,
        title: "Post-Construction Cleaning",
        description: "Clean newly constructed or renovated properties",
        dailyEarning: { min: 800, max: 4000 },
        monthlyEarning: { min: 15000, max: 80000 },
        startupCost: { min: 10000, max: 30000 },
        feasibility: 70,
        demandLevel: "High",
        timeToStart: "2 weeks",
        pricing: [
          { item: "1 BHK (new)", price: "₹3000-5000" },
          { item: "2 BHK (new)", price: "₹5000-8000" },
          { item: "Commercial space", price: "₹8-15/sqft" }
        ],
        actionPlan: [
          "Learn construction debris handling",
          "Build relationships with builders/contractors",
          "Invest in industrial cleaning equipment",
          "Offer package deals to builders",
          "Build reputation for thorough work"
        ],
        startTodayChecklist: [
          "Visit 3 construction sites nearby",
          "Talk to contractors about cleaning needs",
          "Get quotes for industrial cleaning equipment",
          "Create pricing per sqft basis"
        ],
        tips: [
          "Builders want reliable recurring partners",
          "Quality work = builder referrals",
          "Timely completion matters most"
        ]
      },
      {
        id: 4,
        title: "Vehicle Cleaning Service",
        description: "Car washing and detailing - doorstep or fixed location",
        dailyEarning: { min: 400, max: 1800 },
        monthlyEarning: { min: 10000, max: 50000 },
        startupCost: { min: 5000, max: 20000 },
        feasibility: 82,
        demandLevel: "High",
        timeToStart: "3-5 days",
        pricing: [
          { item: "Exterior wash", price: "₹200-400" },
          { item: "Interior cleaning", price: "₹300-600" },
          { item: "Full detailing", price: "₹1500-4000" }
        ],
        actionPlan: [
          "Learn proper cleaning techniques",
          "Buy quality car cleaning products",
          "Offer doorstep service for convenience",
          "Create subscription packages",
          "Expand to interior detailing and polish"
        ],
        startTodayChecklist: [
          "Wash 3 cars in your building (free trial)",
          "Calculate supply costs per wash",
          "Create pricing menu",
          "Visit parking areas in offices/apartments"
        ],
        tips: [
          "Monthly subscriptions = guaranteed income",
          "Sunday is busiest day",
          "Premium cars pay premium prices"
        ]
      },
      {
        id: 5,
        title: "Specialized Cleaning",
        description: "Sofa cleaning, carpet cleaning, AC cleaning - premium services",
        dailyEarning: { min: 400, max: 2500 },
        monthlyEarning: { min: 10000, max: 70000 },
        startupCost: { min: 15000, max: 50000 },
        feasibility: 75,
        demandLevel: "Medium-High",
        timeToStart: "1-2 weeks",
        pricing: [
          { item: "Sofa (3-seater)", price: "₹800-1500" },
          { item: "Carpet (per sqft)", price: "₹8-15" },
          { item: "AC service", price: "₹400-800" }
        ],
        actionPlan: [
          "Choose 2-3 specializations",
          "Invest in right equipment (steam cleaner, etc.)",
          "Create before/after portfolio",
          "Price based on item size/condition",
          "Partner with furniture stores for referrals"
        ],
        startTodayChecklist: [
          "Clean one sofa for a friend (for photos)",
          "Research equipment costs",
          "Create service pricing list",
          "Post before/after on social media"
        ],
        tips: [
          "Allergy/health angle sells well",
          "Combine services for package deals",
          "Festival season = sofa cleaning demand"
        ]
      }
    ]
  }
};

// SKILLS LIST FOR UI
export const skillsList = [
  { id: "cooking", name: "Cooking", icon: "ChefHat" },
  { id: "stitching", name: "Stitching & Tailoring", icon: "Scissors" },
  { id: "repairing", name: "Repairing", icon: "Wrench" },
  { id: "teaching", name: "Teaching", icon: "GraduationCap" },
  { id: "cleaning", name: "Cleaning", icon: "Sparkles" }
];

// CITIES LIST
export const citiesList = [
  "Mumbai", "Delhi", "Bangalore", "Chennai", "Kolkata",
  "Hyderabad", "Pune", "Ahmedabad", "Jaipur", "Lucknow",
  "Surat", "Nagpur", "Indore", "Bhopal", "Patna",
  "Chandigarh", "Vadodara", "Rajkot", "Visakhapatnam", "Thane"
];

// LOCATION-BASED DEMAND DATA
export const locationDemand = {
  mumbai: {
    cooking: { demand: "Very High", competition: "High", avgPricing: 1.4 },
    stitching: { demand: "High", competition: "Medium", avgPricing: 1.3 },
    repairing: { demand: "Very High", competition: "High", avgPricing: 1.35 },
    teaching: { demand: "Very High", competition: "High", avgPricing: 1.4 },
    cleaning: { demand: "Very High", competition: "Medium", avgPricing: 1.35 }
  },
  delhi: {
    cooking: { demand: "Very High", competition: "High", avgPricing: 1.35 },
    stitching: { demand: "High", competition: "High", avgPricing: 1.25 },
    repairing: { demand: "Very High", competition: "High", avgPricing: 1.3 },
    teaching: { demand: "Very High", competition: "High", avgPricing: 1.35 },
    cleaning: { demand: "Very High", competition: "High", avgPricing: 1.3 }
  },
  bangalore: {
    cooking: { demand: "Very High", competition: "Medium", avgPricing: 1.5 },
    stitching: { demand: "Medium-High", competition: "Low", avgPricing: 1.3 },
    repairing: { demand: "Very High", competition: "Medium", avgPricing: 1.5 },
    teaching: { demand: "Very High", competition: "High", avgPricing: 1.5 },
    cleaning: { demand: "Very High", competition: "Medium", avgPricing: 1.45 }
  },
  chennai: {
    cooking: { demand: "High", competition: "Medium", avgPricing: 1.2 },
    stitching: { demand: "High", competition: "Medium", avgPricing: 1.2 },
    repairing: { demand: "High", competition: "Medium", avgPricing: 1.2 },
    teaching: { demand: "High", competition: "Medium", avgPricing: 1.25 },
    cleaning: { demand: "High", competition: "Medium", avgPricing: 1.2 }
  },
  kolkata: {
    cooking: { demand: "High", competition: "Medium", avgPricing: 1.1 },
    stitching: { demand: "High", competition: "Low", avgPricing: 1.15 },
    repairing: { demand: "High", competition: "Medium", avgPricing: 1.1 },
    teaching: { demand: "Very High", competition: "High", avgPricing: 1.15 },
    cleaning: { demand: "High", competition: "Low", avgPricing: 1.1 }
  },
  hyderabad: {
    cooking: { demand: "Very High", competition: "Medium", avgPricing: 1.3 },
    stitching: { demand: "High", competition: "Medium", avgPricing: 1.2 },
    repairing: { demand: "Very High", competition: "Medium", avgPricing: 1.3 },
    teaching: { demand: "Very High", competition: "Medium", avgPricing: 1.3 },
    cleaning: { demand: "Very High", competition: "Medium", avgPricing: 1.25 }
  },
  pune: {
    cooking: { demand: "Very High", competition: "Medium", avgPricing: 1.3 },
    stitching: { demand: "Medium-High", competition: "Low", avgPricing: 1.2 },
    repairing: { demand: "High", competition: "Medium", avgPricing: 1.25 },
    teaching: { demand: "Very High", competition: "High", avgPricing: 1.3 },
    cleaning: { demand: "Very High", competition: "Medium", avgPricing: 1.25 }
  },
  default: {
    cooking: { demand: "Medium", competition: "Medium", avgPricing: 1.0 },
    stitching: { demand: "Medium", competition: "Low", avgPricing: 1.0 },
    repairing: { demand: "Medium", competition: "Medium", avgPricing: 1.0 },
    teaching: { demand: "High", competition: "Medium", avgPricing: 1.0 },
    cleaning: { demand: "Medium", competition: "Low", avgPricing: 1.0 }
  }
};

// EXPERIENCE MULTIPLIERS
export const experienceMultipliers = {
  beginner: { pricing: 0.7, feasibility: -5 },
  intermediate: { pricing: 1.0, feasibility: 0 },
  experienced: { pricing: 1.3, feasibility: 5 },
  expert: { pricing: 1.6, feasibility: 10 }
};
