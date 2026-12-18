/* Studio Rue catalog. Add professions to the appropriate sector; every role receives fifteen independently structured layouts. */
window.STUDIO = {
  brand:"Studio Rue",
  // Set your business email, contact URL and/or WhatsApp number (international digits, no +) before outreach.
  contact:{email:"", whatsapp:"", url:""},
  styles:[
    {id:"editorial",name:"The Editorial",type:"Quiet luxury",price:129,description:"Elegant typography, spacious image-led layout and a refined color palette."},
    {id:"minimal",name:"The Signature",type:"Minimal",price:79,description:"Clean, understated personal brand with a clear services-first layout."},
    {id:"bold",name:"The Statement",type:"Bold & colorful",price:149,description:"High-impact typography, modern color blocks and an energetic portfolio."},
    {id:"noir",name:"The Noir",type:"Dark & modern",price:179,description:"Cinematic dark styling, immersive imagery and polished case-study cards."},
    {id:"gallery",name:"The Gallery",type:"Visual showcase",price:159,description:"An immersive, asymmetric photo-grid portfolio and gallery-first experience."},
    {id:"monogram",name:"The Monogram",type:"Classic elegance",price:169,description:"Centered serif typography, delicate borders and an elegant signature brand."},
    {id:"pop",name:"The Pop",type:"Playful & bright",price:139,description:"Rounded shapes, expressive display type and unexpected color combinations."},
    {id:"grid",name:"The Grid",type:"Modern modular",price:179,description:"A highly structured bento layout with modular services and portfolio cards."},
    {id:"horizon",name:"The Horizon",type:"Image-led modern",price:149,description:"A panoramic photograph with an oversized title and a clean modern composition."},
    {id:"blueprint",name:"The Blueprint",type:"Technical & professional",price:159,description:"Precision typography, a sidebar-inspired layout and a streamlined capabilities guide."},
    {id:"split",name:"The Split",type:"Architectural split screen",price:159,description:"A striking full-height image beside a color-blocked introduction and direct service navigation."},
    {id:"spotlight",name:"The Spotlight",type:"Immersive cinematic",price:189,description:"An edge-to-edge image with a centered, high-contrast message and immersive portfolio experience."},
    {id:"journal",name:"The Journal",type:"Modern print editorial",price:169,description:"A publication-style masthead, layered feature story, and structured newspaper-inspired columns."},
    {id:"pulse",name:"The Pulse",type:"Expressive graphic design",price:179,description:"High-impact typography, offset color bands and a distinctive collage of service blocks."},
    {id:"index",name:"The Index",type:"Portfolio directory",price:149,description:"A compact personal profile and browsable service or project directory with a clear information hierarchy."}
  ],
  sectors:[
    {id:"beauty",name:"Beauty & wellness",short:"Beauty",image:0,color:"#f2dfe1",description:"Artists, self-care and appointment-based businesses",roles:[
      ["Nail technician",0,"Gel manicure|Nail art|Extensions|Care & removal","Polished to perfection","Nail gallery|Service menu|Booking & policies"],
      ["Lash technician",1,"Classic lashes|Hybrid sets|Volume sets|Lash removal","Lashes made for your look","Lash gallery|Style guide|Booking & aftercare"],
      ["Hair stylist",2,"Haircut & styling|Color services|Protective styles|Consultation","Good hair, great days","Style gallery|Service menu|Appointment information"],
      ["Makeup artist",3,"Bridal makeup|Editorial looks|Event makeup|Makeup lesson","Beauty that feels like you","Makeup gallery|Packages|Inquiry"],
      ["Brow artist",1,"Brow shaping|Brow tint|Lamination|Consultations","Beautifully defined","Before & after|Service menu|Aftercare"],
      ["Beauty salon",2,"Hair services|Nails|Makeup|Beauty consultations","Your moment of beauty","Treatment menu|Salon gallery|Reservations"],
      ["Skincare specialist",18,"Facial treatments|Skin consultations|Skincare guidance|Follow-up care","Skin confidence starts here","Treatment menu|About|Consultation"],
      ["Massage therapist",18,"Relaxation massage|Deep tissue|Sports massage|Consultation","A moment to slow down","Services|Studio|Appointments"],
      ["Barber",16,"Classic cuts|Beard shaping|Fades|Styling","Sharp cuts. Timeless style.","Lookbook|Prices|Appointments"],
      ["Tattoo artist",17,"Custom designs|Fine line|Flash designs|Consultations","Art that stays with you","Tattoo portfolio|Style guide|Inquiry"],
      ["Esthetician",18,"Signature facials|Skin consultation|Exfoliation treatments|Aftercare","Thoughtful care for your skin","Treatment menu|Studio|Booking"],
      ["Spa owner",18,"Signature treatments|Spa packages|Relaxation sessions|Private bookings","A space to restore","Treatments|Gallery|Reservations"]
    ]},
    {id:"creators",name:"Content creators & influencers",short:"Creators",image:4,color:"#f2dfca",description:"Content, collaborations and personal brands",roles:[
      ["UGC creator",4,"Product videos|Lifestyle content|Unboxing|Creative scripting","Content that feels real","Video portfolio|Brand services|Media kit"],
      ["TikTok creator",4,"Short-form video|Brand partnerships|Creative concepts|Campaign content","Stories worth sharing","Content showcase|Collaborations|Contact"],
      ["Instagram influencer",4,"Sponsored posts|Ambassador campaigns|Reels|Creative partnerships","Create a connection","Portfolio|Collaboration options|Media kit"],
      ["YouTuber",5,"Video features|Product reviews|Brand sponsorship|Creative collaborations","Stories in motion","Video channel|Partnerships|Contact"],
      ["Lifestyle blogger",19,"Editorial content|Brand stories|Lifestyle features|Campaigns","Life, thoughtfully curated","Editorial features|Collaboration|Contact"],
      ["Fashion blogger",19,"Style editorial|Brand partnerships|Product features|Creative shoots","Wear your story","Lookbook|Media kit|Partnerships"],
      ["Travel creator",20,"Destination stories|Travel content|Hotel partnerships|Photography","See the world differently","Trip galleries|Collaborations|Inquiry"],
      ["Podcaster",21,"Podcast interviews|Sponsored segments|Audio storytelling|Guest appearances","Good conversations start here","Episodes|Guest information|Sponsorship"],
      ["Streamer",5,"Live streams|Sponsored gaming content|Community events|Brand integrations","Press play on something new","Channel|Content|Partnerships"],
      ["Food creator",22,"Recipe videos|Food photography|Recipe development|Brand content","Made to be savored","Recipe portfolio|Media kit|Collaborations"],
      ["Book creator",23,"Book reviews|Reading content|Author partnerships|Editorial features","Between the pages","Content portfolio|Partnerships|Contact"],
      ["Newsletter writer",23,"Editorial articles|Sponsored editions|Content strategy|Community","Ideas worth opening","Articles|Newsletter|Partner inquiries"]
    ]},
    {id:"creative",name:"Creative & digital professionals",short:"Creative",image:5,color:"#dce4df",description:"Portfolio-first sites for digital talent",roles:[
      ["Social media manager",7,"Account strategy|Content calendars|Community management|Monthly reporting","Make your brand impossible to scroll past","Case studies|Service packages|Consultation"],
      ["Video editor",5,"Short-form edits|YouTube editing|Commercial edits|Motion graphics","Turning footage into feeling","Showreel|Editing projects|Inquiry"],
      ["Photographer",6,"Portraits|Brand photography|Events|Editorial shoots","Moments, made timeless","Photography gallery|Packages|Booking"],
      ["Graphic designer",7,"Brand identity|Print design|Social graphics|Packaging","Design that tells your story","Design portfolio|Process|Project inquiry"],
      ["UI/UX designer",7,"User research|Interface design|Prototyping|Design systems","Designing better digital experiences","Case studies|Design process|Contact"],
      ["Web designer",9,"Landing pages|Portfolio design|Site redesign|Responsive design","Beautiful digital experiences","Web projects|Packages|Inquiry"],
      ["Digital marketer",7,"Campaign strategy|Paid media|Content marketing|Reporting","Make every campaign count","Case studies|Services|Consultation"],
      ["Copywriter",23,"Website copy|Brand messaging|Email copy|Sales pages","Words with purpose","Writing samples|Services|Inquiry"],
      ["Virtual assistant",15,"Inbox support|Scheduling|Admin support|Client operations","Make space for your best work","Service packages|Tools|Consultation"],
      ["Brand strategist",7,"Brand positioning|Identity direction|Audience research|Messaging","Find your brand's voice","Case studies|Strategy process|Consultation"],
      ["Illustrator",7,"Editorial illustration|Character design|Book illustration|Custom commissions","Ideas brought to life","Illustration gallery|Commissions|Contact"],
      ["Animator",5,"2D animation|Motion graphics|Explainers|Title sequences","Ideas in motion","Showreel|Projects|Inquiry"],
      ["Audio producer",21,"Audio editing|Sound design|Music production|Mixing","Sound that leaves an impression","Audio portfolio|Services|Inquiry"],
      ["3D artist",8,"Product rendering|3D modeling|Visualization|Animation","Imagine it in three dimensions","Render gallery|Projects|Inquiry"]
    ]},
    {id:"tech",name:"Tech & professional portfolios",short:"Professional",image:9,color:"#dce4ec",description:"Careers, skills, projects and accomplishments",roles:[
      ["Software developer",9,"Web applications|API development|Responsive frontends|Technical consulting","Building meaningful software","Projects|Tech stack|Experience"],
      ["QA engineer",9,"Manual testing|Test automation|API testing|Quality reporting","Quality, built into every release","Test projects|Tools|Case studies"],
      ["Data analyst",9,"Data visualization|Reporting|Exploratory analysis|Dashboards","Making data make sense","Analysis projects|Skills|Experience"],
      ["Data scientist",9,"Statistical modeling|Machine learning|Research|Experimentation","From complexity to clarity","Research projects|Skills|Experience"],
      ["Cybersecurity specialist",9,"Security assessments|Risk analysis|Security awareness|Documentation","Building a safer digital world","Projects|Certifications|Experience"],
      ["DevOps engineer",9,"CI/CD workflows|Cloud infrastructure|Monitoring|Automation","Reliable systems, delivered thoughtfully","Projects|Tools|Experience"],
      ["Product manager",15,"Product strategy|Discovery|Roadmaps|Cross-functional delivery","Products with purpose","Case studies|Process|Experience"],
      ["Architect",8,"Residential design|Commercial concepts|Spatial planning|Visualization","Spaces designed with intention","Project gallery|Approach|Inquiry"],
      ["Interior designer",24,"Residential interiors|Space planning|Styling|Consultations","Spaces that feel like home","Interior gallery|Services|Consultations"],
      ["Business consultant",15,"Business strategy|Operations|Process improvement|Advisory","Clarity for ambitious businesses","Expertise|Case studies|Consultation"],
      ["Freelancer",15,"Project support|Creative services|Collaboration|Consulting","Independent by design","Work samples|Services|Contact"],
      ["Student or graduate",9,"Academic projects|Volunteer work|Research|Professional interests","Ready for the next chapter","Projects|Education|Contact"],
      ["Job seeker",15,"Career highlights|Professional skills|Selected projects|References","Your next opportunity starts here","Experience|Skills|Contact"],
      ["Project manager",15,"Planning|Delivery management|Stakeholder communication|Risk tracking","Making complex work happen","Project portfolio|Approach|Experience"],
      ["Recruiter",15,"Talent sourcing|Hiring strategy|Candidate experience|Employer outreach","Connecting talent and opportunity","Specialties|Approach|Consultation"]
    ]},
    {id:"events",name:"Events, food & lifestyle",short:"Events & food",image:12,color:"#f0e5d6",description:"Memorable experiences and artisan businesses",roles:[
      ["Wedding planner",12,"Full wedding planning|Day-of coordination|Design & styling|Vendor support","Your unforgettable day, beautifully planned","Wedding gallery|Packages|Inquiry"],
      ["Event decorator",12,"Event styling|Floral installations|Backdrop design|Tablescapes","Make every occasion extraordinary","Event gallery|Services|Inquiry"],
      ["Home baker",13,"Celebration cakes|Cupcakes|Dessert boxes|Custom orders","Sweet moments, made with love","Cake gallery|Menu|Order inquiry"],
      ["Private chef",22,"Private dining|Event menus|Meal planning|Cooking experiences","A table worth gathering around","Menu|Food gallery|Booking"],
      ["Caterer",22,"Event catering|Buffets|Private dinners|Corporate catering","Thoughtfully crafted food for every occasion","Menu|Events|Quote request"],
      ["Florist",27,"Bouquets|Wedding florals|Event installations|Seasonal arrangements","Flowers for every feeling","Floral gallery|Services|Order inquiry"],
      ["Event DJ",5,"Wedding sets|Private parties|Club sets|Event sound","Soundtrack your best moments","Mixes|Events|Booking"],
      ["Party planner",12,"Birthday planning|Celebrations|Theme styling|Event coordination","Let's celebrate beautifully","Event gallery|Packages|Inquiry"],
      ["Cake decorator",13,"Custom cakes|Wedding cakes|Sugar art|Dessert tables","Edible works of art","Cake portfolio|Flavors|Order inquiry"]
    ]},
    {id:"retail",name:"Fashion, retail & artisan brands",short:"Retail & fashion",image:14,color:"#e8ddd7",description:"Showcase collections and handcrafted products",roles:[
      ["Fashion designer",14,"Custom garments|Collection design|Styling|Made-to-order pieces","Wear something uniquely yours","Collection lookbook|Custom orders|Contact"],
      ["Jewelry designer",28,"Custom jewelry|Signature collections|Bespoke gifts|Repairs","Meaning in every detail","Collection gallery|Commission|Contact"],
      ["Personal stylist",19,"Wardrobe edits|Personal shopping|Event styling|Style consultations","Find the style that feels like you","Styling portfolio|Packages|Consultation"],
      ["Boutique owner",14,"Curated collections|New arrivals|Private shopping|Style advice","A collection worth discovering","Lookbook|Store details|Inquiry"],
      ["Handmade artisan",26,"Handmade goods|Custom commissions|Limited collections|Gift orders","Made slowly, made with care","Product gallery|Process|Order inquiry"],
      ["Furniture maker",24,"Custom furniture|Design consultations|Woodworking|Restoration","Crafted for everyday living","Furniture portfolio|Materials|Quote request"],
      ["Personal shopper",19,"Personal shopping|Gift sourcing|Wardrobe refresh|Style advice","Shop with intention","Services|Packages|Appointment"],
      ["Ceramic artist",26,"Handmade ceramics|Custom pieces|Small collections|Workshops","Objects with a story","Collection|Process|Commission"]
    ]},
    {id:"wellness",name:"Fitness, coaching & education",short:"Fitness & education",image:10,color:"#dfe8db",description:"Services, expertise and session bookings",roles:[
      ["Personal trainer",10,"Strength training|Personal coaching|Group sessions|Program planning","Stronger, one session at a time","Training programs|About|Consultation"],
      ["Yoga instructor",11,"Private yoga|Group classes|Workshops|Online sessions","Move with intention","Classes|Approach|Booking"],
      ["Pilates instructor",11,"Mat Pilates|Private sessions|Small groups|Workshops","Find balance in movement","Classes|Studio|Booking"],
      ["Dance instructor",10,"Private lessons|Group classes|Choreography|Workshops","Discover your rhythm","Class schedule|Styles|Inquiry"],
      ["Life coach",15,"Goal setting|Personal development|Accountability|Coaching sessions","Move toward the life you want","Coaching approach|Packages|Consultation"],
      ["Career coach",15,"CV guidance|Interview preparation|Career planning|Coaching sessions","Build your next chapter","Coaching services|Approach|Consultation"],
      ["Private tutor",15,"One-to-one lessons|Study support|Exam preparation|Learning plans","Learning at your pace","Subjects|Teaching approach|Inquiry"],
      ["Language tutor",15,"Conversation lessons|Grammar support|Exam preparation|Online classes","Find your voice in a new language","Languages|Lesson plans|Inquiry"],
      ["Music teacher",5,"Private lessons|Music theory|Performance coaching|Online lessons","Make music your own","Lessons|Teaching style|Inquiry"],
      ["Workshop facilitator",15,"Group workshops|Professional training|Learning design|Facilitation","Learn, connect, grow","Workshops|Approach|Inquiry"]
    ]},
    {id:"local",name:"Local & independent services",short:"Local services",image:15,color:"#dce6e3",description:"Build trust and attract the right inquiries",roles:[
      ["Real estate agent",25,"Property search|Listings guidance|Buyer support|Seller support","Find a place to call home","Property showcase|Services|Consultation"],
      ["Travel planner",20,"Custom itineraries|Trip planning|Destination research|Travel consultations","Travel your way","Destinations|Planning packages|Inquiry"],
      ["Pet groomer",29,"Bath & brush|Haircuts|Nail care|Grooming consultations","A little extra love for every pet","Grooming services|Before & after|Booking"],
      ["Home organizer",30,"Wardrobe organization|Kitchen organizing|Decluttering|Move-in setup","Make room for what matters","Project gallery|Services|Consultation"],
      ["Cleaning service",30,"Home cleaning|Office cleaning|Deep cleaning|Move-in cleaning","A fresh start, every day","Service menu|Coverage|Quote request"],
      ["Handyman",24,"Home repairs|Installation|Basic maintenance|Assembly","Small repairs, big peace of mind","Projects|Services|Quote request"],
      ["Car detailer",31,"Interior detailing|Exterior cleaning|Paint care|Detailing packages","Bring back that showroom shine","Before & after|Packages|Booking"],
      ["Mobile repair technician",32,"Device diagnostics|Screen repairs|Setup support|Maintenance","Get back to what matters","Repair services|Process|Quote request"],
      ["Notary or document service",15,"Document appointments|Administrative support|Scheduling|Document preparation support","Reliable support for important documents","Services|Availability|Inquiry"],
      ["Translator",23,"Document translation|Localization|Proofreading|Language support","Meet the world in its own language","Languages|Work samples|Quote request"]
    ]}
  ]
};
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
window.ROLES=STUDIO.sectors.flatMap(sector=>sector.roles.map(([name,image,services,headline,features])=>({id:slug(name),name,image,services:services.split("|"),headline,features:features.split("|"),sector:sector.id,sectorName:sector.name,color:sector.color})));
window.DESIGNS=ROLES.flatMap(role=>STUDIO.styles.map((style,index)=>({id:role.id+"-"+style.id,name:style.name,role,style,index,price:style.price})));
window.getDesign = id => DESIGNS.find(x=>x.id===id);
/* ROOT is set by the generated static pages. Legacy query URLs remain supported. */
window.ROOT = documentSafeRoot();
function documentSafeRoot(){ return typeof document !== "undefined" ? (document.documentElement.dataset.root || "./") : ""; }
window.asset = image => ROOT+"assets/photo-"+image+".webp";
window.designURL = d => ROOT+"designs/"+(typeof d==="string"?d:d.id)+"/";
window.websiteURL = d => ROOT+"websites/"+(typeof d==="string"?d:d.id)+"/";
window.professionURL = r => ROOT+"professions/"+(typeof r==="string"?r:r.id)+"/";
window.industryURL = s => ROOT+"industries/"+(typeof s==="string"?s:s.id)+"/";
window.requestURL = d => ROOT+"?design="+encodeURIComponent(typeof d==="string"?d:d.id)+"#request";
window.currentDesignID = () => (typeof document !== "undefined" && document.documentElement.dataset.design) || new URLSearchParams(location.search).get("id");
window.styleTheme = d => {
  const sets={
    editorial:[["#f7f1e8","#392d26","#79624b","#eee2d3"],["#f6edf1","#562f42","#915875","#ecd9e1"],["#e8eee7","#263e33","#526c54","#d6e3d4"]],
    minimal:[["#ffffff","#172e3d","#337b88","#e5f0f3"],["#fff","#253b31","#527a61","#e7f2e7"],["#fbf9ff","#342b54","#7259a3","#ece6fa"]],
    bold:[["#ffc96f","#25392b","#527048","#cbe99a"],["#fa947b","#2d2649","#541c8d","#e8e2ff"],["#add8f6","#182f46","#104c70","#f8dd82"]],
    noir:[["#111815","#f4f2e8","#c9e49b","#1e2b24"],["#161626","#f1eaf8","#ddafff","#29253a"],["#151b24","#f0f6ff","#90d4ff","#202c3a"]],
    gallery:[["#f8f5ef","#252323","#735635","#eae2d7"],["#f2f9f8","#193a3c","#4b746c","#dceae6"],["#fff5ee","#3e291c","#93623c","#f3dcc7"]],
    monogram:[["#f8f1f0","#3b2632","#9a677f","#e8d9db"],["#f2f2e9","#353b29","#6b704c","#e4e5d4"],["#fff7e9","#55402a","#9d763f","#f0e1c9"]],
    pop:[["#fff0c8","#2e2041","#5d307d","#efb3cb"],["#e4f4ff","#16284c","#255bb1","#d8d0f9"],["#ffe5da","#351e39","#78366f","#c6e9b7"]],
    grid:[["#eff3f8","#142e45","#275f84","#dce8f2"],["#eff3ec","#20382f","#44725a","#d1e5d2"],["#f4eefc","#34274b","#655196","#e5d9fa"]],
    horizon:[["#ffffff","#272a2b","#4c7776","#e0eae9"],["#f9f3e9","#3e3328","#90693f","#efe2cd"],["#f6f2fd","#302748","#6b4d95","#ebe1f9"]],
    blueprint:[["#eaeef4","#192d48","#2357a3","#d8e4f9"],["#eeeae3","#2c3028","#55714c","#e0e6d7"],["#ebf5f2","#183a3b","#2e7770","#cbe4df"]],
    split:[["#f0e9de","#322a23","#936341","#d7bd9f"],["#e5eeed","#213d41","#3b7774","#b7d1cd"],["#f6edf3","#462b43","#865a7d","#ddc4d5"]],
    spotlight:[["#171b24","#f9f7f0","#e3bf80","#292f3b"],["#182d29","#f8f5e9","#b7d6a6","#29463c"],["#291d2b","#fdf2f8","#e6b4cb","#493248"]],
    journal:[["#fbf8ef","#272822","#93744b","#eae4d6"],["#f5f2ee","#242f3b","#356c83","#dbe5e7"],["#fbf0ef","#4a282b","#a65956","#f1d9d4"]],
    pulse:[["#fff5de","#291d35","#8e3a72","#ffbb85"],["#f2f5de","#212d35","#23694f","#c5e67f"],["#eef0ff","#23234d","#4e4cb0","#f7c9eb"]],
    index:[["#eff4f6","#1c3447","#316d86","#dbe8ee"],["#f3f1e7","#303a2b","#64764d","#e3e8d1"],["#f6f0f5","#442c46","#8e5882","#eadbea"]]
  };
  const palette=sets[d.style.id]||sets.editorial;
  let hash=0; for (const c of d.role.id) hash=(hash*31+c.charCodeAt(0))>>>0;
  return palette[hash % palette.length];
};
window.themeStyle = d => { const [bg,fg,accent,panel]=styleTheme(d);return "--bg:"+bg+";--fg:"+fg+";--accent:"+accent+";--panel:"+panel; };
window.brandName = d => {
  const names=["Maison","Studio","Co.","Atelier","Gallery","House","Club","Works","Space","Lab","Collective","Studio","Journal","Creative","Practice"];
  const root=d.role.name.split(" ")[0];
  return root==="Student"||root==="Job" ? "Alex Morgan" : ["Software","QA","Data","Cybersecurity","DevOps","Product","Project"].includes(root) ? "Alex Morgan" : d.index===0 ? "Maison "+root : d.index===1 ? root+" Studio" : d.index===2 ? root+" & Co." : "The "+root+" "+(names[d.index]||"Studio");
};
