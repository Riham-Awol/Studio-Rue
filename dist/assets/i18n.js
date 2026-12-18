"use strict";
(() => {
 let language="en";try{language=localStorage.getItem("studio-rue-language")||"en"}catch{}
 const param=new URLSearchParams(location.search).get("lang");if(["am","en"].includes(param)){language=param;try{localStorage.setItem("studio-rue-language",param)}catch{}}
 if(language!=="am")language="en";window.RUE_LANG=language;document.documentElement.lang=language;
 const dictionary=new Map();
 const add=(a,b)=>dictionary.set(a,b);
 const pairs=`Independent web design studio|ገለልተኛ የድረ ገጽ ዲዛይን ስቱዲዮ
Designs|ዲዛይኖች
Industries|የሙያ ዘርፎች
How it works|የአሰራር ሂደት
Pricing|ዋጋ
Start a project|ፕሮጀክት ይጀምሩ
Menu|ማውጫ
Your work.|ስራዎ።
Your world.|ዓለምዎ።
Your website.|ድረ ገጽዎ።
Beautiful, ready-to-customize websites for creatives, professionals and independent businesses. Find your design, make it yours, and show up online with confidence.|ለፈጠራ ባለሙያዎች፣ ለባለሙያዎች እና ለገለልተኛ ንግዶች የተዘጋጁ ውብ ድረ ገጾች። ዲዛይንዎን ይምረጡ፣ ያስተካክሉ እና በኦንላይን ይታዩ።
Explore the collection|ስብስቡን ይመልከቱ
Request a custom site|ልዩ ድረ ገጽ ይጠይቁ
designs|ዲዛይኖች
professions|ሙያዎች
Worldwide|ዓለም አቀፍ
Made for the independent|ለገለልተኛ ባለሙያዎች
Creatives|ፈጠራ ባለሙያዎች
Beauty professionals|የውበት ባለሙያዎች
Personal brands|የግል ብራንዶች
Small businesses|አነስተኛ ንግዶች
Find your people|ሙያዎን ያግኙ
Whatever you do,|በማንኛውም ሙያ፣
be seen for it.|ስራዎን ያሳዩ።
Explore a collection built around your profession — with the features your clients actually need.|ለሙያዎ የተነደፉ እና ደንበኞችዎ የሚፈልጉትን ባህሪያት ያካተቱ ድረ ገጾችን ያግኙ።
The design library|የዲዛይን ስብስብ
Pick a look|የሚወዱትን መልክ
you love.|ይምረጡ።
Every design is an interactive demonstration. Pick the one that feels like you, and we'll personalize the content, branding and details.|እያንዳንዱ ዲዛይን በቀጥታ ሊታይ ይችላል። የሚስማማዎትን ይምረጡ እና ይዘቱን፣ ብራንዱን እና ዝርዝሩን ያብጁ።
Search by profession, design or style|በሙያ፣ ዲዛይን ወይም ቅጥ ይፈልጉ
Search designs|ዲዛይኖችን ይፈልጉ
Profession|ሙያ
All professions|ሁሉም ሙያዎች
Style|ቅጥ
All styles|ሁሉም ቅጦች
Sort|አደራደር
Featured|የተመረጡ
Price: low to high|ዋጋ፦ ከዝቅተኛ ወደ ከፍተኛ
Price: high to low|ዋጋ፦ ከከፍተኛ ወደ ዝቅተኛ
Name A–Z|በስም ቅደም ተከተል
All industries|ሁሉም ዘርፎች
Reset filters|ማጣሪያዎችን መልስ
Show more designs|ተጨማሪ ዲዛይኖችን አሳይ
Live preview|ቀጥታ ማሳያ
Customize|አስተካክል
Choose|ይምረጡ
No designs found|ምንም ዲዛይን አልተገኘም
Try another search or reset the filters.|ሌላ ፍለጋ ይሞክሩ ወይም ማጣሪያዎቹን ይመልሱ።
Explore all designs|ሁሉንም ዲዛይኖች ይመልከቱ
Industry collection|የሙያ ዘርፍ ስብስብ
Browse dedicated profession collections or preview any website design.|ልዩ የሙያ ስብስቦችን ወይም ማንኛውንም ድረ ገጽ ይመልከቱ።
Browse professions|ሙያዎችን ይመልከቱ
It's simple|ቀላል ነው
From idea to|ከሀሳብ ወደ
online.|ኦንላይን።
Leave the technical details to us. You bring your story, we bring your new website to life.|ቴክኒካዊ ስራዎችን ለእኛ ይተዉ። ታሪክዎን ያምጡ፣ እኛ ድረ ገጽዎን እንገነባለን።
Choose your design|ዲዛይንዎን ይምረጡ
Browse by profession, preview the site and choose the layout that fits your brand.|በሙያ ይፈልጉ፣ ድረ ገጹን ይመልከቱ፣ ከብራንድዎ ጋር የሚስማማውን ይምረጡ።
Make it yours|የራስዎ ያድርጉት
Share your photos, colors, services and goals. We'll customize your website around you.|ፎቶዎችዎን፣ ቀለሞችዎን፣ አገልግሎቶችዎን እና ግቦችዎን ያጋሩ። ድረ ገጽዎን እናብጃለን።
Review and launch|ይገምግሙ እና ያስጀምሩ
Review your personalized site, request agreed edits and get ready to share your new link.|የተበጀውን ድረ ገጽ ይገምግሙ፣ ማሻሻያ ይጠይቁ እና አዲሱን አገናኝ ለማጋራት ይዘጋጁ።
Straightforward pricing|ግልጽ ዋጋ
Invest in|የኦንላይን ተገኝነትዎን
your presence.|ያሳድጉ።
One-time design and development packages in USD. Domain, paid integrations and ongoing maintenance are quoted separately.|የዲዛይን እና የልማት አንድ ጊዜ ክፍያ በአሜሪካን ዶላር። ዶሜን፣ የሚከፈልባቸው ውህደቶች እና ጥገና በተለየ ይታሰባሉ።
Starter|መነሻ
Professional|ሙያዊ
Bespoke|ልዩ ዲዛይን
from|ጀምሮ
For a simple, polished online introduction.|ለቀላል እና ውብ የኦንላይን መግቢያ።
One-page website|አንድ ገጽ ድረ ገጽ
Custom colors and content|የተበጁ ቀለሞች እና ይዘት
Mobile responsive layout|ለሞባይል የሚስማማ ዲዛይን
Social and contact links|ማህበራዊ ሚዲያ እና መገናኛ
One revision round|አንድ ዙር ማሻሻያ
Choose Starter|መነሻ ይምረጡ
For established independent brands.|ለተቋቋሙ ገለልተኛ ብራንዶች።
Up to five pages|እስከ አምስት ገጾች
Professional brand styling|ሙያዊ ብራንድ ዲዛይን
Inquiry or booking integration|የጥያቄ ወይም ቀጠሮ ውህደት
Basic search optimization|መሰረታዊ የፍለጋ ማሻሻያ
Three revision rounds|ሶስት ዙር ማሻሻያ
Choose Professional|ሙያዊ ይምረጡ
For a unique design built around you.|ለእርስዎ ብቻ የተሰራ ልዩ ዲዛይን።
Original custom design|ልዩ የተበጀ ዲዛይን
Custom layout and page count|የተበጀ አቀማመጥ እና የገጽ ብዛት
Agreed third-party integrations|የተስማማንባቸው ውህደቶች
Responsive and accessibility checks|የሞባይል እና ተደራሽነት ሙከራ
Five revision rounds|አምስት ዙር ማሻሻያ
Choose Bespoke|ልዩ ዲዛይን ይምረጡ
Let's work together|አብረን እንስራ
Make it|ስራዎን
official.|ይፋ ያድርጉ።
Tell us a little about your business and what you'd like your website to do. Prepare a project brief to send directly to Studio Rue.|ስለ ንግድዎ እና ድረ ገጽዎ እንዲያደርግ ስለሚፈልጉት ይንገሩን። ለStudio Rue የፕሮጀክት ማጠቃለያ ያዘጋጁ።
Available for international and Ethiopian projects.|ለኢትዮጵያ እና ለዓለም አቀፍ ፕሮጀክቶች ዝግጁ ነን።
Your name|ስምዎ
Your full name|ሙሉ ስምዎ
Name|ስም
Email|ኢሜይል
Email address|የኢሜይል አድራሻ
Choose a profession|ሙያ ይምረጡ
Other profession|ሌላ ሙያ
Package|ፓኬጅ
Not sure yet|ገና አልወሰንኩም
Chosen design|የተመረጠ ዲዛይን
Optional — choose a design from the library|አማራጭ — ከስብስቡ ዲዛይን ይምረጡ
Social profile or existing website|የማህበራዊ ሚዲያ ፕሮፋይል ወይም ድረ ገጽ
Instagram, TikTok, LinkedIn or website|ኢንስታግራም፣ ቲክቶክ፣ ሊንክድኢን ወይም ድረ ገጽ
Tell us what you need|የሚፈልጉትን ይንገሩን
Your services, style, goals, pages, preferred colors…|አገልግሎቶችዎ፣ ቅጥ፣ ግቦች፣ ገጾች፣ የሚመርጡት ቀለሞች…
Prepare my project brief|የፕሮጀክቴን ማጠቃለያ አዘጋጅ
No payment is taken. The brief is only sent if you choose a contact method after preparing it.|ክፍያ አይወሰድም። ማጠቃለያው የሚላከው ካዘጋጁ በኋላ የመገናኛ ዘዴ ከመረጡ ብቻ ነው።
Questions|ጥያቄዎች
Good to|ማወቅ
know.|የሚገባዎት።
Are these ready-made or custom websites?|ዝግጁ ወይስ የተበጁ ድረ ገጾች ናቸው?
Each demo is a starting point. Studio Rue adapts your chosen layout using your own content, brand and imagery, or builds a bespoke design.|እያንዳንዱ ማሳያ መነሻ ነው። Studio Rue የመረጡትን ዲዛይን በራስዎ ይዘት፣ ፎቶ እና ብራንድ ያብጃል።
Can I use a domain I already own?|አስቀድሜ ያለኝን ዶሜን መጠቀም እችላለሁ?
Yes. Domain connection can be discussed during project setup. Domain renewal and other recurring third-party costs are separate.|አዎ። ዶሜን ማገናኘት በፕሮጀክት ዝግጅት ወቅት ሊወያይበት ይችላል። የዶሜን እድሳት እና ሌሎች ተደጋጋሚ ወጪዎች ተለይተው ይታሰባሉ።
Can my website include online booking?|ድረ ገጼ የኦንላይን ቀጠሮ ማካተት ይችላል?
Yes, existing booking services and contact tools can be linked or integrated by agreement. The demos do not accept real bookings.|አዎ፣ የቀጠሮ አገልግሎቶች እና መገናኛዎች በስምምነት ሊዋሃዱ ይችላሉ። ማሳያዎቹ እውነተኛ ቀጠሮ አይቀበሉም።
Do you work with clients internationally?|ከዓለም አቀፍ ደንበኞች ጋር ትሰራላችሁ?
Yes. Work is delivered remotely, and final price, delivery timing and available payment methods are agreed before starting.|አዎ። ስራው በርቀት ይሰጣል። ዋጋ፣ ጊዜ እና የክፍያ ዘዴ ከመጀመራችን በፊት ይስማማሉ።
Distinct websites for independent people.|ለገለልተኛ ባለሙያዎች ልዩ ድረ ገጾች።
Explore designs|ዲዛይኖችን ይመልከቱ
Packages|ፓኬጆች
Get in touch|ያግኙን
Your project brief is ready.|የፕሮጀክት ማጠቃለያዎ ተዘጋጅቷል።
Copy or download this brief and send it in your conversation with Studio Rue.|ማጠቃለያውን ይቅዱ ወይም ያውርዱ እና ለStudio Rue ይላኩ።
Copy brief|ማጠቃለያውን ቅዳ
Download brief|ማጠቃለያውን አውርድ
Copied to clipboard.|ተቀድቷል።
Select and copy the brief manually.|ማጠቃለያውን ይምረጡ እና ይቅዱ።
Send your inquiry|ጥያቄዎን ይላኩ
Desktop|ኮምፒውተር
Open website|ድረ ገጹን ክፈት
Copy link|አገናኝ ቅዳ
Request studio help|የስቱዲዮ ድጋፍ ጠይቅ
Choose this design|ይህን ዲዛይን ይምረጡ
Illustrative demo. Scroll inside the preview to explore the complete website.|የማሳያ ድረ ገጽ። ሙሉውን ድረ ገጽ ለማየት ወደታች ይሸብልሉ።
Design link copied.|የዲዛይን አገናኙ ተቀድቷል።
Copy the current URL from your address bar.|አገናኙን ከአድራሻ አሞሌው ይቅዱ።
Personalize your website|ድረ ገጽዎን ያብጁ
Edit every section below. Your changes stay on this device until you export.|ከታች እያንዳንዱን ክፍል ያስተካክሉ። ለውጦችዎ እስኪያወርዱ ድረስ በመሣሪያዎ ይቆያሉ።
Name or business name|ስም ወይም የንግድ ስም
Website title (browser tab)|የድረ ገጽ ርዕስ
Contact email (optional)|የመገናኛ ኢሜይል (አማራጭ)
Inquiries open the visitor’s email app. Add an email to receive them.|ጥያቄዎች የጎብኚውን ኢሜይል መተግበሪያ ይከፍታሉ። ለመቀበል ኢሜይል ያስገቡ።
Your changes are private to this browser.|ለውጦችዎ በዚህ አሳሽ ብቻ ናቸው።
Download website|ድረ ገጹን አውርድ
Deploy to Vercel|በVercel አስተናግድ
Reset edits|ለውጦችን መልስ
Publish your website|ድረ ገጽዎን ይፋ ያድርጉ
Your edited website is ready to export for static hosting.|የተበጀው ድረ ገጽዎ ለማስተናገድ ዝግጁ ነው።
Download your website ZIP and extract it.|የድረ ገጽዎን ZIP ያውርዱ እና ይፍቱ።
Open Vercel and select the extracted project folder if file upload is available. Alternatively, upload the extracted files to a repository in your own GitHub account and import that repository.|Vercel ይክፈቱ እና የፋይል መጫኛ ካለ የተፈታውን አቃፊ ይምረጡ። አማራጭ ፋይሎቹን ወደ የራስዎ GitHub መዝገብ ይጫኑ እና ያገናኙ።
Select Other as the framework, leave the build command empty and deploy. Vercel gives you a website URL.|Framework ላይ Other ይምረጡ፣ Build Command ባዶ ይተዉ እና Deploy ይጫኑ። Vercel የድረ ገጽ አገናኝ ይሰጥዎታል።
You own the hosting account. No credentials are collected by Studio Rue. Any hosting charges or account requirements are handled by Vercel.|የማስተናገጃ መለያው የእርስዎ ነው። Studio Rue የመግቢያ መረጃ አይሰበስብም። የማስተናገጃ ክፍያ እና መስፈርቶች በVercel ይወሰናሉ።
Download website ZIP|ድረ ገጽ ZIP አውርድ
Open Vercel|Vercel ክፈት
Create a GitHub repository instead|በምትኩ GitHub መዝገብ ፍጠር
Work|ስራዎች
Services|አገልግሎቶች
Skills|ችሎታዎች
Projects|ፕሮጀክቶች
About|ስለ እኔ
Contact|መገናኛ
Inquire|ጥያቄ ይላኩ
Inquire about appointments|ቀጠሮ ይጠይቁ
Start a conversation|ውይይት ይጀምሩ
Let's talk|እንነጋገር
Say hello|ሰላም ይበሉ
Start here|ከዚህ ይጀምሩ
Explore projects|ፕሮጀክቶችን ይመልከቱ
View my work|ስራዎቼን ይመልከቱ
Selected work|የተመረጡ ስራዎች
Capabilities|ችሎታዎች
Explore services|አገልግሎቶችን ይመልከቱ
The approach|የስራ አካሄድ
Thoughtful work, personal attention.|በጥንቃቄ የተሰራ ስራ፣ የግል ትኩረት።
Meet the professional|ባለሙያውን ያግኙ
Selected capabilities|የተመረጡ ችሎታዎች
Explore my services|አገልግሎቶቼን ይመልከቱ
What I do|የምሰራው
What I offer|የማቀርበው
My expertise|ሙያዊ ችሎታዬ
Services & offerings|አገልግሎቶች እና አቅርቦቶች
A snapshot of capabilities. Replace these examples with your actual experience.|የችሎታዎች ማጠቃለያ። ምሳሌዎቹን በእውነተኛ ልምድዎ ይተኩ።
Discover the range of services available, with an option to inquire about your project.|ስለ ተለያዩ አገልግሎቶች ይወቁ እና ስለ ፕሮጀክትዎ ይጠይቁ።
An introduction to my approach, with options tailored to your individual goals.|ከግቦችዎ ጋር የሚስማማ የስራ አካሄድ መግቢያ።
From the first conversation to the final details, with a focus on what matters to you.|ከመጀመሪያ ውይይት እስከ መጨረሻው ዝርዝር፣ ለእርስዎ በጣም አስፈላጊ በሆኑት ላይ ትኩረት።
Flexible support for your project, with clear expectations and a considered process.|ለፕሮጀክትዎ ተለዋዋጭ ድጋፍ፣ ግልጽ ተስፋ እና የታሰበ ሂደት።
Get in touch to discuss your needs and find the option that works best for you.|ፍላጎትዎን ለመወያየት እና ተስማሚውን አማራጭ ለማግኘት ያግኙኝ።
Discuss|እንወያይ
Illustrative portfolio content — the real website will feature your own work and accomplishments.|የፖርትፎሊዮ ምሳሌ — እውነተኛው ድረ ገጽ ስራዎን እና ስኬቶችዎን ያሳያል።
Example project|የፕሮጀክት ምሳሌ
Feature your approach and attention to detail.|አካሄድዎን እና ለዝርዝር የሚሰጡትን ትኩረት ያሳዩ።
Showcase work that reflects your unique style.|ልዩ ቅጥዎን የሚያሳይ ስራ ያቅርቡ።
Share a selected project or experience.|የተመረጠ ፕሮጀክት ወይም ልምድ ያጋሩ።
View details|ዝርዝሩን ይመልከቱ
More than a résumé.|ከCV በላይ።
Thoughtful work. A personal touch.|በጥንቃቄ የተሰራ ስራ። የግል ትኩረት።
Present your values, expertise and unique approach in your own words.|እሴቶችዎን፣ ሙያዎን እና ልዩ አካሄድዎን በራስዎ ቃላት ይግለጹ።
Let's connect|እንገናኝ
Let's connect.|እንገናኝ።
Let's create something together.|አብረን ልዩ ነገር እንፍጠር።
Tell us what you have in mind. In a customized site, this form can connect to your preferred inquiry or booking service.|ያሰቡትን ይንገሩን። በተበጀ ድረ ገጽ ይህ ቅጽ ከመገናኛ ወይም ቀጠሮ አገልግሎትዎ ጋር ሊገናኝ ይችላል።
Topic|ርዕስ
Service|አገልግሎት
General inquiry|አጠቃላይ ጥያቄ
Message|መልዕክት
Tell me more…|ተጨማሪ ይንገሩኝ…
Preview inquiry|ጥያቄ ይመልከቱ
Demo mode — no message is sent.|ማሳያ ብቻ — መልዕክት አልተላከም።
This demo form works locally. No message was sent. Your own contact method can be connected during customization.|ይህ የማሳያ ቅጽ በአካባቢው ይሰራል። መልዕክት አልተላከም። የራስዎን የመገናኛ ዘዴ ማገናኘት ይችላሉ።
Explore|ይመልከቱ
Expertise|ሙያዊ ችሎታ
Illustrative brand image|የምሳሌ የብራንድ ፎቶ
Illustrative brand imagery|የምሳሌ የብራንድ ምስል
Illustrative website demo by Studio Rue|የStudio Rue ድረ ገጽ ማሳያ
Personalize this design|ይህን ዲዛይን ያብጁ
Let's talk about your project.|ስለ ፕሮጀክትዎ እንወያይ።
LET'S GET TO WORK.|ስራ እንጀምር።
Start a project.|ፕሮጀክት ይጀምሩ።
Make something memorable.|የማይረሳ ነገር ይፍጠሩ።
Good things start here.|ጥሩ ነገሮች ከዚህ ይጀምራሉ።
Have a project?|ፕሮጀክት አለዎት?
Let's make it happen.|ተግባራዊ እናድርገው።
Let's work together.|አብረን እንስራ።
Ready to create something?|ለመፍጠር ዝግጁ ነዎት?
LET'S MAKE IT HAPPEN.|ተግባራዊ እናድርገው።
Close|ዝጋ
Replace this example with a real case study, images, project details or outcomes that you have permission to share.|ይህን ምሳሌ በእውነተኛ የስራ ጥናት፣ ፎቶ፣ የፕሮጀክት ዝርዝር ወይም ለማጋራት ፈቃድ ባለዎት ውጤት ይተኩ።
Selected projects, skills and experience. Discover the work behind the profile.|የተመረጡ ፕሮጀክቶች፣ ችሎታዎች እና ልምድ። ከፕሮፋይሉ ጀርባ ያለውን ስራ ይመልከቱ።`;
 for(const line of pairs.split("\n")){let i=line.indexOf("|");if(i>=0)add(line.slice(0,i),line.slice(i+1))}
 const sectors=[
 ["ውበት እና ደህንነት","ውበት","የውበት፣ የግል እንክብካቤ እና ቀጠሮ ንግዶች"],
 ["የይዘት ፈጣሪዎች እና ኢንፍሉዌንሰሮች","ፈጣሪዎች","ይዘት፣ ትብብር እና የግል ብራንዶች"],
 ["ፈጠራ እና ዲጂታል ባለሙያዎች","ፈጠራ","ለዲጂታል ባለሙያዎች ፖርትፎሊዮ"],
 ["ቴክኖሎጂ እና ሙያዊ ፖርትፎሊዮ","ሙያዊ","ሙያ፣ ችሎታ፣ ፕሮጀክቶች እና ስኬቶች"],
 ["ዝግጅቶች፣ ምግብ እና አኗኗር","ዝግጅቶች እና ምግብ","የማይረሱ ተሞክሮዎች እና የጥበብ ንግዶች"],
 ["ፋሽን፣ ችርቻሮ እና የእጅ ስራ","ችርቻሮ እና ፋሽን","ስብስቦችን እና የእጅ ምርቶችን ያሳዩ"],
 ["አካል ብቃት፣ ስልጠና እና ትምህርት","አካል ብቃት እና ትምህርት","አገልግሎቶች፣ ችሎታዎች እና ቀጠሮ"],
 ["የአካባቢ እና የግል አገልግሎቶች","የአካባቢ አገልግሎት","እምነት ይገንቡ እና ደንበኞችን ይሳቡ"]
 ];
 const types=["ረጋ ያለ ቅንጦት","አነስተኛ ቅጥ","ደማቅ እና ቀለማማ","ጨለማ እና ዘመናዊ","ምስላዊ ማሳያ","ክላሲክ ውበት","ተጫዋች እና ብሩህ","ዘመናዊ ሞጁላር","ምስል ተኮር","ቴክኒካዊ እና ሙያዊ","የተከፋፈለ ስክሪን","ሲኒማቲክ","የመጽሔት ቅጥ","ግራፊክ ዲዛይን","ፖርትፎሊዮ ማውጫ"];
 if(language==="am"){
  const originals=new Map(ROLES.map(r=>[r.id,r.name]));const originalBrand=brandName;
  window.brandName=d=>originalBrand({...d,role:{...d.role,name:originals.get(d.role.id)}});
  for(const [i,s] of STUDIO.sectors.entries()){const [name,short,desc]=sectors[i];s.name=name;s.short=short;s.description=desc}
  for(const [i,s] of STUDIO.styles.entries())s.type=types[i];
  for(const r of ROLES){const row=RUE_ROLES_AM[r.id]?.split("|");if(!row)continue;r.englishName=r.name;r.name=row[0];r.headline=row[1];r.services=row.slice(2,6);r.features=row.slice(6,9);r.sectorName=STUDIO.sectors.find(s=>s.id===r.sector).name}
 }
 function tr(t){
  const q=t.trim();if(!q)return t;
  let out=dictionary.get(q);
  if(!out){let m;
   if((m=q.match(/^Showing (\d+) of (\d+) designs$/)))out=m[2]+" ዲዛይኖች ውስጥ "+m[1]+" ታይተዋል";
   else if((m=q.match(/^(\d+) interactive website designs across (\d+) professions and (\d+) distinct styles\.$/)))out=m[2]+" ሙያዎች፣ "+m[3]+" ልዩ ቅጦች እና "+m[1]+" የድረ ገጽ ዲዛይኖች።";
   else if((m=q.match(/^(\d+) professions · (\d+) designs$/)))out=m[1]+" ሙያዎች · "+m[2]+" ዲዛይኖች";
   else if((m=q.match(/^(\d+) designs$/)))out=m[1]+" ዲዛይኖች";
   else if((m=q.match(/^([♡♥]) Saved designs \((\d+)\)$/)))out=m[1]+" የተቀመጡ ዲዛይኖች ("+m[2]+")";
   else if((m=q.match(/^From (\$\d+)$/)))out=m[1]+" ጀምሮ";
   else if((m=q.match(/^(.*) · From (\$\d+)$/)))out=m[1]+" · "+m[2]+" ጀምሮ";
   else if((m=q.match(/^(.*) · Independent (studio|professional)$/)))out=m[1]+" · "+(m[2]==="studio"?"ገለልተኛ ስቱዲዮ":"ገለልተኛ ባለሙያ");
   else if((m=q.match(/^Illustrative (.+) portfolio image$/)))out=m[1]+" የፖርትፎሊዮ ምሳሌ ፎቶ";
   else if(/^Personalized .+ services, tailored/.test(q))out="ለፍላጎትዎ እና ለግብዎ የተበጀ አገልግሎት። ስራዬን ይመልከቱ እና ለእርስዎ የሚስማማውን ይምረጡ።";
   else if(/^This is where your story comes to life\./.test(q))out="ታሪክዎ እዚህ ይጀምራል። ራስዎን ያስተዋውቁ፣ ስለ ልምድዎ እና ስራዎን ስለሚያነሳሳው ይናገሩ።";
   else if((m=q.match(/^Browse professions in (.+)$/)))out=m[1]+" ሙያዎችን ይመልከቱ";
   else if((m=q.match(/^(.+) websites$/)))out=m[1]+" — ድረ ገጾች";
   else if((m=q.match(/^Explore (\d+) completely different layouts/)))out=m[1]+" ለሙያዎ የተዘጋጁ ልዩ ዲዛይኖችን ይመልከቱ።";
  }
  return out?t.replace(q,out):t;
 }
 window.rueTranslate=tr;
 function localize(root){
  if(language!=="am"||!root)return;
  if(root.nodeType===3){if(!root.parentElement?.closest("script,style,textarea,#edit-fields")){const out=tr(root.nodeValue);if(out!==root.nodeValue){const p=root.parentElement;if(p?.tagName==="OPTION"&&!p.hasAttribute("value"))p.value=p.textContent;root.nodeValue=out}}return}
  if(root.nodeType!==1&&root.nodeType!==9)return;
  if(root.nodeType===1&&root.closest("script,style,textarea,#edit-fields"))return;
  const w=document.createTreeWalker(root,4);for(let n=w.nextNode();n;n=w.nextNode())localize(n);
  const attrs=root.querySelectorAll?.("[placeholder],[aria-label],[alt]")||[];for(const el of attrs)for(const a of ["placeholder","aria-label","alt"]){if(el.hasAttribute(a)){const out=tr(el.getAttribute(a));if(out!==el.getAttribute(a))el.setAttribute(a,out)}}
 }
 window.rueLocalize=localize;
 document.addEventListener("DOMContentLoaded",()=>{
  localize(document.body);
  const host=document.querySelector(".topbar,.preview-bar");
  if(host){const btn=document.createElement("button");btn.type="button";btn.className="rue-language";btn.textContent=language==="am"?"English":"አማርኛ";btn.setAttribute("aria-label","Change language / ቋንቋ ቀይር");btn.onclick=async()=>{const next=language==="am"?"en":"am";if(window.rueBeforeLanguageChange)await window.rueBeforeLanguageChange();try{localStorage.setItem("studio-rue-language",next)}catch{}const url=new URL(location.href);url.searchParams.set("lang",next);location.assign(url)};host.append(btn)}
  if(language==="am"){const o=new MutationObserver(changes=>{if(document.documentElement.dataset.clientEditing)return;for(const c of changes){if(c.type==="characterData")localize(c.target);else for(const n of c.addedNodes)localize(n)}});o.observe(document.body,{subtree:true,childList:true,characterData:true})}
 });
})();
