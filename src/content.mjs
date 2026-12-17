export const expoOfferUrl = 'https://contra.com/s/cOWsW7Ze-expo-release-blocker-fix?r=mehfoozurrehman';

export const projects = [
  {
    id: 'schooliee',
    contributions: [
      'Worked on the path from issuing fee challans to collecting one payment for a family.',
      'Helped the office record each child’s share against one receipt while keeping their balances separate.',
    ],
    name: 'Schooliee',
    type: 'School finance',
    platform: 'Web · Mobile · Desktop',
    title: 'One family payment, two school accounts.',
    lead: 'We started Schooliee because schools in Pakistan were struggling to manage their finances. A single payment from a parent shows why.',
    role: 'Full-stack developer',
    url: 'https://www.schooliee.com',
    references: [['Parent app', 'https://app.schooliee.com/features/parent-mobile-app/'], ['App Store', 'https://apps.apple.com/sa/app/schooliee/id6761752126']],
    stack: 'React, TanStack Start, Expo, Electron, SQLite, Prisma, MongoDB',
    challenge:
      'Two children attend the same school. Their fees are different. Their parent brings one payment that covers all of one child’s fees and part of the other’s. The family needs one receipt. The office needs a separate, accurate balance for each child.',
    decision:
      'We asked schools how they collected fees and paid staff, then adapted the software to the processes they already used. I worked on the flow from issuing a fee challan to collecting the money. The cashier can see outstanding charges for the whole family and choose which ones to settle. Schooliee records each child’s share against the same receipt.',
    tradeoff:
      'If a parent pays more than the family owes, the office can keep the difference as an advance. That makes correcting an old receipt more complicated. If another payment has already used the credit, the cashier has to correct that payment first. Otherwise the same money could be spent twice.',
    result:
      'The family leaves with an itemised receipt. The school can check outstanding fees by student, review collections and track expenses in the ledger. We built the desktop tools to keep the office working even when the internet drops. The Devscot team also published a mobile app where families can check fees, attendance and results.',
  },
  {
    id: 'leadprofit',
    contributions: [
      'Helped connect Amazon order data to the seller dashboard.',
      'Worked on the APIs and order views that showed shipping, fees and profit separately.',
    ],
    name: 'LeadProfit',
    type: 'Amazon seller finances',
    platform: 'Web · API',
    title: 'What did that order actually earn?',
    lead: 'I worked on LeadProfit’s seller dashboard, bringing sales, shipping and fees together so a seller could see what they earned on an order.',
    role: 'Full-stack developer',
    url: 'https://www.leadprofit.com',
    stack: 'Knockout.js, Meteor.js, React, Node.js, Bash, Amazon SP-API',
    challenge:
      'For six months, my day job was finding products a US seller could resell on Amazon. I’d start with the buying price and the likely sale price. The gap between them looked good on plenty of deals. Shipping and marketplace fees could eat it up.',
    decision:
      'At LeadProfit, I worked on the other end of that calculation. I helped connect Amazon order data to the dashboard so sellers could see what sold, what it cost to ship and how much of the sale they kept.',
    tradeoff:
      'A total is useful until a seller wants to know why it changed. I worked on the APIs behind the dashboard and its order views so the team could show sales and costs separately, alongside the resulting margin.',
    result:
      'Sellers could follow an order from sale to shipment, check the costs behind it and use that information when deciding whether to buy more stock.',
  },
  {
    id: 'dsme',
    name: 'DSME Global',
    type: 'Company website',
    platform: 'Web · API',
    title: 'Building DSME’s own website.',
    lead: 'DSME is a software house. For about three years, we built frontends for their clients. Then we got to build the main website for DSME itself.',
    role: 'Design & full-stack development',
    url: 'https://dsmeglobal.web.app',
    stack: 'React, SCSS, Express, MongoDB, Mongoose',
    challenge:
      'DSME needed one place to show the range of projects its team could deliver. Someone planning a logistics app would look for very different work from a healthcare team. How could we get each visitor to a relevant project quickly?',
    decision:
      'I organized the work by industry and built a path from an example project to the relevant services and the consultation form. The same structure carries from a phone screen to a wider desktop layout.',
    tradeoff:
      'A visitor needs a short summary. The team publishing the work needs a way to manage the detail behind it. Alongside the public site, we built a React dashboard and an Express API backed by MongoDB. I worked across the interface and the backend.',
    result:
      'The team can send a prospect straight to a relevant example. A visitor can explore the work, review the delivery process and request a consultation in one visit.',
  },
  {
    id: 'risala',
    contributions: [
      'Worked on domain verification and routing incoming email to the right inbox.',
      'Built the offline outbox that saves unsent replies across reloads.',
    ],
    name: 'Risala',
    type: 'Usage-based email',
    platform: 'Web · Desktop',
    title: 'A monthly bill for two emails?',
    lead: 'Some addresses get a sign-in code, a contact form enquiry and little else. Why pay for a full mailbox every month just to keep each one open?',
    role: 'Full-stack developer',
    stack: 'Next.js, Convex, Amazon SES, S3, IndexedDB, Electron',
    url: 'https://risala.email/',
    repo: 'https://github.com/MehfoozurRehman/risala',
    challenge:
      'A client had about twenty business domains. At $3 per mailbox each month, one address on each domain would cost $60 a month, or $720 a year. Some addresses only saw one or two messages a month. The cost stayed the same.',
    decision:
      'We built Risala around email usage. Teams can connect their domains to one inbox and send or receive mail through their own Amazon SES account. The underlying costs depend on mail traffic and storage. Adding another quiet address doesn’t require buying another mailbox subscription.',
    tradeoff:
      'Running mail on your own AWS account means setting up more than a password. I worked on the steps for verifying domains, checking DNS records and routing incoming mail into storage. Risala keeps the receiving address with the thread so a reply goes out under the right domain.',
    result:
      'The team can monitor all its domains in one inbox and reply from each business address. I also built an offline outbox that keeps unsent replies across reloads and coordinates open tabs when the connection returns.',
  },
  {
    id: 'mobile',
    name: 'Mobile apps',
    type: 'Freight & fitness',
    platform: 'iOS · Android',
    title: 'Three views of a single shipment.',
    lead: 'A broker wants to see bids. A driver needs the next stop. A shipper wants to know where the truck is. I worked on all three views in one React Native app.',
    role: 'Mobile developer',
    stack: 'React Native, Expo, React Native Maps, HealthKit, Google Fit, Apollo GraphQL',
    challenge:
      'On a freight marketplace, a single load can appear in a list of bids, a driver’s trip schedule and a shipper’s tracking screen. Giving everyone the same dashboard would mean making them search for the one action they came to take.',
    decision:
      'I worked on separate flows for brokers, drivers and shippers in a shared Expo codebase. The screens cover bidding on loads, assigning trucks, checking trip details and tracking a vehicle on a map.',
    tradeoff:
      'The same question came up in a fitness coaching app. The interface could be shared, but connecting to a phone’s health data depended on its platform. I used HealthKit on iOS and Google Fit on Android, alongside Apollo for the app’s GraphQL data.',
    result:
      'My mobile work also includes the Android release and Urdu and Arabic interfaces for My Islamic Reminders, a team project. The Devscot team’s Schooliee app is publicly available on iPhone and iPad.',
    references: [['Schooliee on the App Store', 'https://apps.apple.com/sa/app/schooliee/id6761752126'], ['My Islamic Reminders', 'https://apps.apple.com/gb/app/my-islamic-reminders/id6761538514']],
  },
  {
    id: 'gateway',
    contributions: [
      'Built the desktop client and the background service that processes outgoing messages.',
      'Connected payment events to the queue so staff could move on to the next family.',
    ],
    name: 'WhatsApp Gateway',
    type: 'School messaging',
    platform: 'Desktop · API',
    title: 'Send a receipt while the office moves on.',
    lead: 'A desktop client and a background queue connect school payments to WhatsApp messages.',
    role: 'Full-stack developer',
    stack: 'Electron, Hono, TypeScript, Puppeteer, Docker, Webhooks',
    challenge:
      'At the school counter, staff had to switch between a fee record and a messaging app. During a busy payment period, copying each receipt by hand could hold up the next family.',
    decision:
      'I built an Electron client for the office and a separate service to process outgoing messages. Webhooks put receipts, reminders and confirmations into a queue. The worker manages the messaging session.',
    tradeoff:
      'A background service needs its own state and deployment. In return, the admin screen can move to the next payment while earlier messages wait their turn. I packaged the worker in Docker and added session persistence.',
    result:
      'Recording the payment can now trigger the receipt. Staff can keep working while the service processes the pending messages in order.',
  },
  {
    id: 'aida',
    name: 'AIDA Pro',
    type: 'Hiring',
    title: 'Our first project together.',
    lead: 'I started building AIDA Pro in my third semester at university. I spent my days researching Amazon deals and my evenings at Devscot working on a hiring platform.',
    role: 'Developer on the original team',
    stack: 'React, React Router, Sass, Firebase, React Native',
    url: 'https://aida-pro.web.app/',
    challenge:
      'A company starts with a list of requirements. A job seeker or freelancer starts with a set of skills. AIDA Pro was a hiring startup that wanted to bring those two descriptions together in a shortlist.',
    decision:
      'We worked on a public website that explained the process to each audience. Employers needed to describe a role. Candidates needed to show what they could do. The first decision on the page was which side of that conversation you were on.',
    tradeoff:
      'The public website only had to explain the service. The dashboard needed to support people coming back to review work. The project grew to include separate React apps for the website and dashboard, and a React Native mobile app.',
    result:
      'I joined Devscot as an intern with two friends from university. AIDA Pro was our first team project. It was the first site I could point to after months of working on HTML, CSS and JavaScript in my spare time. Six years later, I’m still at Devscot.',
  },
];
export const jobs = [
  [
    'Devscot',
    'Lead Full-Stack Product Developer',
    'Dec 2020 – Present',
    'I joined as an intern in my third semester. Today I lead full-stack development here. My work with the team spans school finance, email infrastructure and web apps for other software houses.',
    [
      [
        'Schooliee',
        'School finances, fee collection and family accounts across web, mobile and desktop.',
        'schooliee',
      ],
      ['Risala', 'Email for multiple domains with usage-based costs through Amazon SES.', 'risala'],
      ['DSME Global', 'Client frontends and the software house’s own website, dashboard and API.', 'dsme'],
      ['AIDA Pro', 'Our first team project, a hiring platform for employers and candidates.', 'aida'],
    ],
  ],
  [
    'LeadProfit',
    'Full-Stack Developer',
    'Mar 2023 – Feb 2024',
    'I came back to Amazon seller tools as a developer after six months in product research at Buy Tech Zone.',
    [
      [
        'Sales and shipping',
        'Order views that put shipping and fees alongside the sale price.',
        'leadprofit',
      ],
      [
        'Inventory and pricing',
        'Stock levels and repricing tools to help sellers decide when to restock or adjust a price.',
      ],
      ['API development', 'Amazon order data for the dashboards, with documentation for the team.'],
    ],
  ],
  [
    'CrazyBeings Studios',
    'Full-Stack Developer',
    'Dec 2020 – Mar 2023',
    'I worked with international startups and retail businesses on web and mobile products.',
    [
      ['Digital identity', 'Web interfaces and backend services for digital identity platforms.'],
      ['Retail software', 'Customer-facing web apps built with React, Express and MongoDB.'],
      ['Mobile development', 'Cross-platform app interfaces in React Native.'],
    ],
  ],
];
export const quotes = [
  [
    'dayyan.jpg',
    'Dayyan Shahid',
    'Owner, DSME',
    'He is very professional and always delivers on time. I would highly recommend Mehfooz for any web development project.',
  ],
  [
    'hammad.png',
    'Hammad Habib',
    'Owner, Devscot',
    'One of the things that I appreciate most about Mehfooz is his unparalleled attention to detail, which ensures that the projects he works on are of the highest quality.',
  ],
  [
    null,
    'blackswanlrn',
    'Fiverr client',
    'He helped me get set up with VS Code Live Share, and then quickly solved one of my bugs/misunderstandings about React. He then patiently and diligently worked through another bug, helping me to understand that my problem was due to the state hook I was using.',
  ],
];
export const email = 'mehfoozijaz786@gmail.com';
export const github = 'https://github.com/MehfoozurRehman';
export const linkedin = 'https://www.linkedin.com/in/mehfoozurrehman786/';
