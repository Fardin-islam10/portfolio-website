// YOUR CONTENT. This is the file to change when you have new projects, certificates, schools or contact details.

// Your contact details: [name, what people see, where it goes]. Everyone who visits can see these.
const CONTACT=[
 ['Email','s.m.fardin75@gmail.com','mailto:s.m.fardin75@gmail.com'],
 ['Phone','+880 1788-416113','tel:+8801788416113'],
 ['GitHub','Fardin-islam10','https://github.com/Fardin-islam10'],
 ['LinkedIn','smfardinislam','https://www.linkedin.com/in/smfardinislam/'],
];

// "Ask me" opens WhatsApp with the visitor's message ready to send to this number (country code first, no plus)
const WHATSAPP='8801788416113';

// Your projects, best first. page is its own page in the work folder. Copy a line to add one, and put its picture (1360 by 850) in the images folder as a .webp file.
const GH='https://github.com/Fardin-islam10/',WAIT='The first visit can take about a minute while the free server wakes up.';
// The planner is its own website.
const PLANNER='https://plnuryear.netlify.app/';
const PROJECTS=[
 {name:'POTHIK',text:'A bus ticket booking website for Bangladesh, with separate panels for passengers, drivers, accounts staff and the admin.',
  stack:['PHP','MySQL','JavaScript','HTML','CSS','Ajax and JSON'],steps:['Search','Choose','Pay'],how:['The passenger finds a trip and sees which seats are free.','The server checks the seats again, so two people can’t book the same one.','The passenger pays and gets a ticket. Accounts staff check the payment.'],by:'University project by a team of four. I built the login, registration and admin panel.',
  image:'pothik',page:'pothik',code:GH+'POTHIK.com----PHP-project-'},
 {name:'AI support chatbot',text:'Answers customers from a company’s own help documents, shows its sources, and passes them to a person when it isn’t sure.',
  stack:['Python','FastAPI','JavaScript','SQLite','Groq or Claude AI','n8n'],steps:['Search','Answer','Check'],how:['Finds the parts of the documents that match the question.','The AI answers from those parts only.','A check blocks prices and phone numbers that aren’t in them, then adds the source.'],
  image:'chatbot',page:'ai-support-chatbot',link:'https://ai-support-chatbot-subf.onrender.com/',code:GH+'ai-support-chatbot',note:WAIT},
 {name:'AI booking assistant',text:'Turns a website form into a booked visit, by chat or by voice.',
  stack:['Python','FastAPI','JavaScript','SQLite','Groq AI','Browser speech'],steps:['Understand','Book','Email'],how:['The AI turns the customer’s words into data, such as a date or a yes.','Fixed rules ask the next question, offer free times and book one.','It writes emails for the customer and the team.'],
  image:'booking',page:'ai-booking-assistant',link:'https://ai-booking-voice-agent.onrender.com/',code:GH+'ai-booking-voice-agent',note:WAIT},
 {name:'AI invoice inbox',text:'Reads invoices and receipts, and stops duplicates and changed bank accounts before they reach the spreadsheet.',
  stack:['Python','FastAPI','JavaScript','Groq AI','PDFium','Pillow'],steps:['Read','Check','Decide'],how:['The AI copies the details from a PDF or a photo.','Fixed rules check the totals, the supplier, the bank account and duplicates.','Good ones go to the spreadsheet. Doubtful ones wait for a person.'],by:'In its own test it read 73 of 73 details correctly, on 7 made-up documents.',
  image:'invoice',page:'ai-invoice-inbox',link:'https://ai-invoice-inbox.onrender.com/',code:GH+'ai-invoice-inbox',note:WAIT},
 {name:'MoshaMukto',text:'A dengue prevention app for Bangladesh, in English and Bangla. People report places where mosquitoes breed.',
  stack:['React','Tailwind CSS','Python','FastAPI','PostgreSQL','YOLO11n','MapLibre'],steps:['Report','Screen','Review'],how:['Someone sends a photo and a location.','A trained image model checks that it shows a possible breeding place.','A person reviews it, then it goes on the map.'],by:'AETHERMIND 2026 finalist. I built the website, API and photo check.',
  image:'moshamukto',page:'moshamukto',link:'https://moshamukto-fardin-2d35.vercel.app/',code:GH+'moshamukto'},
 {name:'MealMate',text:'Tracks members, meals and costs in a shared mess, and works out who owes what each month.',
  stack:['HTML','CSS','JavaScript'],steps:['Add','Count','Save'],how:['Add the members, their meals and the costs.','It works out the meal rate and each person’s share.','Everything saves in the browser, with no server.'],
  image:'mealmate',page:'mealmate',link:'https://fardin-islam10.github.io/MealMate/',code:GH+'MealMate'},
 {name:'2027 planner',text:'A free planner for students. It reads a class routine from a screenshot and draws the year as 365 pixels.',
  stack:['HTML','CSS','JavaScript','Tesseract.js'],steps:['Read','Plan','Save'],how:['Tesseract.js reads the screenshot in the browser, and you check the classes.','Classes, exams, tasks and habits connect to the same days.','Everything saves on your own device, with a backup file.'],by:'Made with help from Claude.',
  image:'planner-2027',page:'2027-planner',link:PLANNER,code:GH+'Planner-2027'},
];

// Your CV, then your certificates, newest first. pdf: a file to open instead of the picture.
// To change the CV, edit cv/cv.html, open it in Chrome and print it to cv/S-M-Fardin-Islam-CV.pdf.
// pics: [file in the images folder, what it shows]. The first one is the certificate.
// Add as many pictures as you like: they change by themselves. Pictures 1404 wide and 1015 high fit exactly.
const DOCS=[
 {name:'My CV',kind:'One page, PDF',by:'Updated December 2026',text:'My projects, skills, education and achievements on one page.',pdf:'cv/S-M-Fardin-Islam-CV.pdf',
  pics:[['cv','The top of the CV of S M Fardin Islam']]},
 {name:'AETHERMIND 2026',kind:'Certificate of participation',by:'BRAC University Computer Club',when:'21 December 2026',text:'The National Innovation Challenge. My team qualified for the Mars Finale and showed MoshaMukto at its Grand Demo Day.',
  pics:[['aethermind-2026','Certificate of participation for S M Fardin Islam'],['aethermind-group','S M Fardin Islam, in the middle, with two others at AETHERMIND 2026'],['aethermind-fardin','S M Fardin Islam at AETHERMIND 2026, wearing a participant badge'],['aethermind-stage','The AETHERMIND 2026 stage screen, showing the grand finale on 21 December']]},
 {name:'AIUB Sustainable Futures 2026',kind:'Certificate of achievement',by:'American International University-Bangladesh (AIUB)',text:'I completed all 17 SDG Game Challenges, about the United Nations Sustainable Development Goals.',
  pics:[['aiub-sdg-2026','Certificate of achievement for S M Fardin Islam, 17 SDG Game Challenges']]},
];

// Your education, newest first. Copy a line to add a school, college or course.
const EDUCATION=[
 {what:'BSc in Computer Science and Engineering',where:'American International University-Bangladesh (AIUB)',when:'2024 to now',text:'CGPA 3.76 out of 4.00 so far. I expect to finish in 2027.'},
 {what:'Higher Secondary Certificate, Science',where:'Govt. Ananda Mohan College, Mymensingh',when:'2022',text:'GPA 5.00 out of 5.00'},
 {what:'Secondary School Certificate, Science',where:'Abdul Hakim Smriti Model High School',when:'2020',text:'GPA 5.00 out of 5.00'},
];

// Your tools, in groups. After each tool: the projects that use it, written as the page names from PROJECTS above.
const ALL=PROJECTS.map(p=>p.page),BOT='ai-support-chatbot',BOOK='ai-booking-assistant',BILL='ai-invoice-inbox',BUS='pothik',BUG='moshamukto',PLAN='2027-planner';
const STACK=[
 ['Languages',[['Python',[BOT,BOOK,BILL,BUG]],['JavaScript',ALL],['PHP',[BUS]],['TypeScript',[]],['C++',[]],['C#',[]],['Java',[]]]],
 ['Interface',[['HTML',ALL],['CSS',ALL],['React',[BUG]],['Tailwind CSS',[BUG]],['MapLibre',[BUG]],['Next.js',[]]]],
 ['Backend and data',[['FastAPI',[BOT,BOOK,BILL,BUG]],['REST APIs',[BUG]],['SQL',[BUS,BOT,BOOK,BUG]],['PostgreSQL',[BUG]],['MySQL',[BUS]],['SQLite',[BOT,BOOK]],['Node.js',[]]]],
 ['AI',[['LLM apps',[BOT,BOOK,BILL]],['RAG',[BOT]],['Groq AI',[BOT,BOOK,BILL]],['YOLO11n',[BUG]],['Tesseract.js',[PLAN]],['PyTorch',[]],['scikit-learn',[]],['Pandas',[]],['NumPy',[]]]],
 ['Tools',[['Git',ALL],['GitHub',ALL],['n8n',[BOT]],['Docker',[]],['VS Code',[]]]],
];

// Your journal, newest first: [page in the journal folder, title, kind, day it was published, one line about it]
const JOURNAL=[
 ['a-chatbot-that-cannot-invent-a-price','A chatbot that can’t invent a price','Applied AI','2027-01-01','The AI writes the answer. A few lines of ordinary code decide if the customer sees it.'],
 ['what-our-photo-model-gets-wrong','What our photo model gets wrong','Machine learning','2027-01-01','Test results for MoshaMukto’s image model, including the ones that don’t look good.'],
 ['let-the-database-refuse-the-second-booking','Let the database refuse the second booking','Backend','2027-01-01','Two people want the same time. One rule in the database settles it.'],
 ['drawing-six-letters-with-pixels','Drawing six letters with pixels','Frontend','2027-01-01','How the letters on this site turn into pictures, with no image files.'],
];

// What I'm learning, January to June 2027: [month, track, topic]. The current month lights up by itself.
const LEARNING=[['Jan','Backend','Python and APIs'],['Feb','AI','LLMs and RAG'],['Mar','AI','AI agents'],['Apr','Backend','Docker and going live'],['May','AI','Testing and safety'],['Jun','AI','Full AI product']];

// About me is a desk. Each object: [picture, name on its drawer, title, answer, link words, letter it opens (school is the education below the desk)]
const DESK=[
 ['window','My window','Who I am','I’m S M Fardin Islam, a full-stack developer from Dhaka, Bangladesh, moving into AI engineering.'],
 ['laptop','My laptop','What I build','Web apps, and AI tools that show their sources and ask a person when they aren’t sure.','See my work','F'],
 ['books','My books','What I study','Computer Science and Engineering at AIUB. I expect to finish in 2027.','See my path','school'],
 ['phone','My phone','How to reach me','Send me a message on WhatsApp, or email s.m.fardin75@gmail.com.','Message me','N'],
];
