const resources = [
  {
    "name": "The American Yawp",
    "description": "An open-access, collaboratively written American history textbook with a primary-source reader.",
    "use": "I could use selected readings to establish historical context and supplement textbook narratives.",
    "discipline": "American History",
    "path": "american-history.html#resource-1"
  },
  {
    "name": "Library of Congress — Primary Source Sets",
    "description": "Thematic collections of photographs, documents, maps and other historical evidence with teaching guidance.",
    "use": "These collections are useful for developing primary-source inquiry lessons and Socratic seminars.",
    "discipline": "American History",
    "path": "american-history.html#resource-2"
  },
  {
    "name": "Digital Inquiry Group — Reading Like a Historian",
    "description": "Document-based lessons that teach sourcing, contextualization, corroboration and close reading.",
    "use": "I could use these lessons as models for helping students construct their own historical interpretations using evidence.",
    "discipline": "American History",
    "path": "american-history.html#resource-3"
  },
  {
    "name": "TeachingHistory.org",
    "description": "Historical background, teaching strategies and resources for K–12 history educators.",
    "use": "This is a useful starting point for researching lesson topics and teaching historical thinking at different grade levels.",
    "discipline": "American History",
    "path": "american-history.html#resource-4"
  },
  {
    "name": "Zinn Education Project",
    "description": "Teaching materials emphasizing the experiences of working people, marginalized communities and social movements.",
    "use": "I could compare these materials with other historical accounts to help students evaluate competing narratives.",
    "discipline": "American History",
    "path": "american-history.html#resource-5"
  },
  {
    "name": "National Museum of African American History and Culture — Educator Resources",
    "description": "Smithsonian educational materials exploring African American history and culture through artifacts and historical sources.",
    "use": "These materials can help me integrate African American experiences throughout the curriculum rather than treating Black history as an isolated topic.",
    "discipline": "American History",
    "path": "american-history.html#resource-6"
  },
  {
    "name": "Tāhūrangi — Social Sciences",
    "description": "New Zealand curriculum resources for social sciences, including Aotearoa history and Indigenous perspectives.",
    "use": "I could use this resource to compare approaches to teaching history outside the United States.",
    "discipline": "World History",
    "path": "world-history.html#resource-1"
  },
  {
    "name": "World History Encyclopedia",
    "description": "Historical articles, maps, timelines and educational materials covering civilizations around the world.",
    "use": "Students could use these materials to establish context and pursue independent historical research.",
    "discipline": "World History",
    "path": "world-history.html#resource-2"
  },
  {
    "name": "OpenStax — World History",
    "description": "An open-access world history textbook series covering societies, historical developments and global connections.",
    "use": "I could select readings and images to support unit planning and provide additional context for students.",
    "discipline": "World History",
    "path": "world-history.html#resource-3"
  },
  {
    "name": "Internet History Sourcebooks Project",
    "description": "Fordham University’s collection of historical texts, including sources from African, Asian, Islamic and European history.",
    "use": "These documents support comparative inquiry and help students encounter perspectives from different societies.",
    "discipline": "World History",
    "path": "world-history.html#resource-4"
  },
  {
    "name": "MIT Visualizing Cultures",
    "description": "Historical investigations using visual evidence, with particular attention to modern East Asia.",
    "use": "Students can practice interpreting images as historical sources and considering the perspectives of their creators.",
    "discipline": "World History",
    "path": "world-history.html#resource-5"
  },
  {
    "name": "Smarthistory",
    "description": "Open educational articles and videos about art, architecture and cultural heritage around the world.",
    "use": "I could use cultural artifacts to help students investigate the beliefs, values and historical conditions of different societies.",
    "discipline": "World History",
    "path": "world-history.html#resource-6"
  },
  {
    "name": "Minnesota Council on Economic Education",
    "description": "Economic and personal finance education resources and professional development for Minnesota educators.",
    "use": "This resource can help me develop lessons relevant to Minnesota students and state standards.",
    "discipline": "Economics",
    "path": "economics.html#resource-1"
  },
  {
    "name": "OpenStax — Principles of Economics 3e",
    "description": "An open-access introductory textbook covering microeconomics, macroeconomics and international economics.",
    "use": "I could strengthen my content knowledge and select readings for advanced high school students.",
    "discipline": "Economics",
    "path": "economics.html#resource-2"
  },
  {
    "name": "Bureau of Labor Statistics — Student Resources",
    "description": "Federal economic data and educational resources concerning employment, wages, prices and careers.",
    "use": "Students can investigate economic questions using authentic data and connect economic concepts to their future employment.",
    "discipline": "Economics",
    "path": "economics.html#resource-3"
  },
  {
    "name": "World Bank — Open Data",
    "description": "International data on economic development, population, poverty and other indicators.",
    "use": "Students could compare economic conditions across countries and investigate relationships between growth and quality of life.",
    "discipline": "Economics",
    "path": "economics.html#resource-4"
  },
  {
    "name": "Federal Reserve Education",
    "description": "Educational materials about economics, money and personal finance, including classroom activities.",
    "use": "These materials can help make abstract economic concepts accessible through real-world examples.",
    "discipline": "Economics",
    "path": "economics.html#resource-5"
  },
  {
    "name": "EconEdLink",
    "description": "K–12 economics and personal finance instructional resources from the Council for Economic Education.",
    "use": "I could adapt these activities to teach opportunity cost, markets, decision-making and financial literacy.",
    "discipline": "Economics",
    "path": "economics.html#resource-6"
  },
  {
    "name": "iCivics — Resource Library",
    "description": "Civic education games, simulations, lesson plans and instructional materials about government and citizenship.",
    "use": "Interactive learning can help students understand governmental processes and gain confidence participating in democracy.",
    "discipline": "Civics / American Government",
    "path": "civics.html#resource-1"
  },
  {
    "name": "Teaching Civics",
    "description": "K–12 lesson plans addressing government, law and civic participation.",
    "use": "I could adapt lessons to Minnesota social studies standards and the developmental needs of different students.",
    "discipline": "Civics / American Government",
    "path": "civics.html#resource-2"
  },
  {
    "name": "National Constitution Center — Classroom Resource Library",
    "description": "Constitutional education resources, historical documents and activities examining constitutional issues.",
    "use": "Students could examine competing interpretations of constitutional principles and support their conclusions with evidence.",
    "discipline": "Civics / American Government",
    "path": "civics.html#resource-3"
  },
  {
    "name": "Annenberg Classroom",
    "description": "Videos and instructional materials about constitutional government, rights and landmark court cases.",
    "use": "Combining video and text can make complex legal and governmental concepts more accessible to diverse learners.",
    "discipline": "Civics / American Government",
    "path": "civics.html#resource-4"
  },
  {
    "name": "Civics Renewal Network",
    "description": "A collaborative collection of civic education materials from educational and nonprofit organizations.",
    "use": "I could draw on a variety of approaches to inquiry, classroom discussion and civic participation.",
    "discipline": "Civics / American Government",
    "path": "civics.html#resource-5"
  },
  {
    "name": "C-SPAN Classroom",
    "description": "Video-based resources concerning American government, public policy and current events.",
    "use": "Students can examine authentic examples of democratic processes and relate governmental structures to contemporary issues.",
    "discipline": "Civics / American Government",
    "path": "civics.html#resource-6"
  },
  {
    "name": "Minnesota Alliance for Geographic Education — Classroom Resources",
    "description": "A geographic education resource hub for teachers.",
    "use": "I could explore the materials for geography lesson ideas and ways to incorporate spatial inquiry.",
    "discipline": "World Geography",
    "path": "world-geography.html#resource-1"
  },
  {
    "name": "National Geographic — Geography",
    "description": "An introductory educational article explaining the field of geography and its major branches.",
    "use": "This reading could establish shared vocabulary before students investigate physical and human geography.",
    "discipline": "World Geography",
    "path": "world-geography.html#resource-2"
  },
  {
    "name": "Minnesota Department of Education — Geographic Information Systems",
    "description": "Information about geographic information systems and their educational applications in Minnesota.",
    "use": "I could use this resource to investigate ways of incorporating geospatial technology into classroom inquiry.",
    "discipline": "World Geography",
    "path": "world-geography.html#resource-3"
  },
  {
    "name": "Crash Course Geography",
    "description": "Educational videos introducing concepts in physical and human geography.",
    "use": "Short video segments could activate prior knowledge or supplement readings for students who benefit from visual explanations.",
    "discipline": "World Geography",
    "path": "world-geography.html#resource-4"
  },
  {
    "name": "Gapminder — Teaching",
    "description": "Data visualizations and educational materials exploring global population, health and development.",
    "use": "Students could use data to test assumptions about countries and investigate geographic and socioeconomic relationships.",
    "discipline": "World Geography",
    "path": "world-geography.html#resource-5"
  },
  {
    "name": "Google Earth Education",
    "description": "Geographic exploration tools, virtual tours, mapping activities and teaching guides.",
    "use": "Students can investigate the relationships between physical geography, human settlement and cultural development through interactive exploration.",
    "discipline": "World Geography",
    "path": "world-geography.html#resource-6"
  },
  {
    "name": "Bdote Memory Map — Mnisota Makoce",
    "description": "An interactive exploration of Minnesota as a Dakota homeland through stories, maps, language and culturally significant places.",
    "use": "Students can examine Minnesota history from Dakota perspectives and consider relationships between land, identity and historical narratives.",
    "discipline": "Minnesota History",
    "path": "minnesota-history.html#resource-1"
  },
  {
    "name": "Why Treaties Matter",
    "description": "Educational materials about treaties, tribal sovereignty and Dakota and Ojibwe history.",
    "use": "Students can examine treaties as agreements between sovereign nations and consider their continuing significance.",
    "discipline": "Minnesota History",
    "path": "minnesota-history.html#resource-2"
  },
  {
    "name": "Minnesota Historical Society — U.S.–Dakota War of 1862",
    "description": "Teacher resources concerning the U.S.–Dakota War of 1862 and its historical context.",
    "use": "These materials provide opportunities to investigate differing historical accounts and how events are remembered.",
    "discipline": "Minnesota History",
    "path": "minnesota-history.html#resource-3"
  },
  {
    "name": "Historic Fort Snelling — Educator Resources",
    "description": "Educational materials concerning Fort Snelling and the history of its surrounding region.",
    "use": "Students could compare the significance of a single geographic location to different communities, including through the Bdote Memory Map.",
    "discipline": "Minnesota History",
    "path": "minnesota-history.html#resource-4"
  },
  {
    "name": "Minnesota DNR — Maps",
    "description": "Maps and geographic tools related to Minnesota’s landscapes, waterways and natural resources.",
    "use": "Students could compare current and historical maps to investigate relationships between geography, settlement and land use.",
    "discipline": "Minnesota History",
    "path": "minnesota-history.html#resource-5"
  },
  {
    "name": "MNopedia",
    "description": "Minnesota Historical Society’s online encyclopedia of significant people, places, events and topics in state history.",
    "use": "This is a versatile starting point for student research and for developing my own Minnesota history content knowledge.",
    "discipline": "Minnesota History",
    "path": "minnesota-history.html#resource-6"
  },
  {
    "name": "Foundations of American Education: A Critical Lens",
    "description": "Open textbook on the foundations of education.",
    "use": "Useful for reflecting on educational philosophy and professional practice.",
    "discipline": "Teaching Strategies & Professional Development",
    "path": "supplemental.html#resource-1"
  },
  {
    "name": "CASEL",
    "description": "Resources on social and emotional learning.",
    "use": "Useful for considering classroom relationships and student well-being.",
    "discipline": "Teaching Strategies & Professional Development",
    "path": "supplemental.html#resource-2"
  },
  {
    "name": "University of Delaware — Social Studies Teaching Strategies",
    "description": "A collection of approaches to social studies instruction.",
    "use": "Useful when planning student-centered activities and structured discussion.",
    "discipline": "Teaching Strategies & Professional Development",
    "path": "supplemental.html#resource-3"
  },
  {
    "name": "National Council for the Social Studies",
    "description": "Professional organization for social studies educators.",
    "use": "Useful for professional learning and connecting with developments in the field.",
    "discipline": "Teaching Strategies & Professional Development",
    "path": "supplemental.html#resource-4"
  },
  {
    "name": "Digital Inquiry Group — Structured Academic Controversy",
    "description": "Historical lessons structured around examining competing interpretations.",
    "use": "Useful for planning evidence-based dialogue and collaborative reasoning.",
    "discipline": "Teaching Strategies & Professional Development",
    "path": "supplemental.html#resource-5"
  },
  {
    "name": "OpenStax — World History Recommended Resources",
    "description": "A curated directory of world history resources.",
    "use": "Useful for discovering additional historical sources and teaching materials.",
    "discipline": "Teaching Strategies & Professional Development",
    "path": "supplemental.html#resource-6"
  },
  {
    "name": "OpenStax — Economics References",
    "description": "References supporting the economics textbook.",
    "use": "Useful for locating research and data for future lessons.",
    "discipline": "Teaching Strategies & Professional Development",
    "path": "supplemental.html#resource-7"
  },
  {
    "name": "OpenStax — Psychology References",
    "description": "Bibliography supporting an introductory psychology textbook.",
    "use": "A starting point for future psychology course preparation.",
    "discipline": "Teaching Strategies & Professional Development",
    "path": "supplemental.html#resource-8"
  },
  {
    "name": "OpenStax — Sociology Chapter 1 References",
    "description": "References for the introductory sociology chapter.",
    "use": "A starting point for future sociology course preparation.",
    "discipline": "Teaching Strategies & Professional Development",
    "path": "supplemental.html#resource-9"
  },
  {
    "name": "Bdote Memory Map — Learn More",
    "description": "Additional reading and resource leads from the Bdote Memory Map project.",
    "use": "Useful for finding further perspectives and resources; older external links may require updating.",
    "discipline": "Teaching Strategies & Professional Development",
    "path": "supplemental.html#resource-10"
  },
  {
    "name": "Saved World History Encyclopedia map",
    "description": "A saved historical map image.",
    "use": "Preserved as a visual teaching bookmark; consult the original context before classroom use.",
    "discipline": "Teaching Strategies & Professional Development",
    "path": "supplemental.html#resource-11"
  },
  {
    "name": "Saved YouTube playlist",
    "description": "A previously saved video bookmark; content not yet verified.",
    "use": "Retained for later review rather than counted as a required resource.",
    "discipline": "Teaching Strategies & Professional Development",
    "path": "supplemental.html#resource-12"
  },
  {
    "name": "Library of Congress — Baseball Across a Changing Nation",
    "description": "Primary sources exploring baseball in the context of American society and historical change.",
    "use": "I used this collection to design a Socratic seminar connecting baseball to broader historical developments.",
    "discipline": "American History",
    "path": "american-history.html#resource-7"
  },
  {
    "name": "The American Yawp Reader",
    "description": "Primary-source companion to the open American history textbook.",
    "use": "I could pair these documents with textbook excerpts to support historical literacy and vocabulary development.",
    "discipline": "American History",
    "path": "american-history.html#resource-8"
  },
  {
    "name": "TCI",
    "description": "Social studies curriculum and interactive instructional tools.",
    "use": "I observed how digital annotations can help a teacher monitor reading comprehension; access may require a school subscription.",
    "discipline": "Teaching Strategies & Professional Development",
    "path": "supplemental.html#resource-13"
  },
  {
    "name": "Shanahan and Shanahan — Teaching Disciplinary Literacy to Adolescents",
    "description": "Research on the distinct literacy practices of academic disciplines.",
    "use": "This informs my approach to explicitly modeling how historians interpret evidence.",
    "discipline": "Teaching Strategies & Professional Development",
    "path": "supplemental.html#resource-14"
  },
  {
    "name": "Masyada and Spinale — Teaching Current Events During a Contentious Time",
    "description": "Professional reading on teaching current events in contentious contexts.",
    "use": "I could draw on this reading when planning classroom discussions of controversial issues.",
    "discipline": "Teaching Strategies & Professional Development",
    "path": "supplemental.html#resource-15"
  },
  {
    "name": "Kahoot!",
    "description": "Game-based quizzes and classroom review.",
    "use": "I could use short quizzes to check understanding and identify misconceptions.",
    "discipline": "Teaching Strategies & Professional Development",
    "path": "supplemental.html#resource-16"
  },
  {
    "name": "Gimkit",
    "description": "Game-based review and practice.",
    "use": "I could reinforce vocabulary and foundational content before deeper analysis.",
    "discipline": "Teaching Strategies & Professional Development",
    "path": "supplemental.html#resource-17"
  },
  {
    "name": "Blooket",
    "description": "Classroom review games using question sets.",
    "use": "I could provide varied low-stakes practice opportunities.",
    "discipline": "Teaching Strategies & Professional Development",
    "path": "supplemental.html#resource-18"
  },
  {
    "name": "Pear Deck",
    "description": "Interactive presentation and student-response tools.",
    "use": "I could collect individual responses during instruction rather than relying only on volunteers.",
    "discipline": "Teaching Strategies & Professional Development",
    "path": "supplemental.html#resource-19"
  },
  {
    "name": "Google Forms",
    "description": "Digital forms and quizzes.",
    "use": "I could collect exit tickets and use responses to plan reteaching.",
    "discipline": "Teaching Strategies & Professional Development",
    "path": "supplemental.html#resource-20"
  },
  {
    "name": "Mentimeter",
    "description": "Interactive polling and presentation tools.",
    "use": "I could gather student perspectives and activate prior knowledge.",
    "discipline": "Teaching Strategies & Professional Development",
    "path": "supplemental.html#resource-21"
  },
  {
    "name": "Poll Everywhere",
    "description": "Live classroom polling tools.",
    "use": "I could check understanding and encourage participation from quieter students.",
    "discipline": "Teaching Strategies & Professional Development",
    "path": "supplemental.html#resource-22"
  },
  {
    "name": "Quizlet",
    "description": "Digital study sets and practice tools.",
    "use": "I could support independent vocabulary review and retrieval practice.",
    "discipline": "Teaching Strategies & Professional Development",
    "path": "supplemental.html#resource-23"
  },
  {
    "name": "AllSides — Classroom Resources",
    "description": "Media literacy and dialogue teaching materials.",
    "use": "I could adapt activities to help students evaluate news coverage and engage in respectful conversation.",
    "discipline": "Teaching Strategies & Professional Development",
    "path": "supplemental.html#resource-24"
  },
  {
    "name": "AllSides Media Bias Chart",
    "description": "A comparison of news outlets using AllSides’ political-bias ratings.",
    "use": "Students can compare coverage and critically examine the ratings themselves rather than treating them as definitive.",
    "discipline": "Civics / American Government",
    "path": "civics.html#resource-7"
  },
  {
    "name": "ProCon",
    "description": "Background and opposing arguments on public questions.",
    "use": "I could use these materials as starting points for structured academic controversy, while checking evidence independently.",
    "discipline": "Civics / American Government",
    "path": "civics.html#resource-8"
  },
  {
    "name": "Lower Sioux Indian Community — Constitution",
    "description": "A tribal constitution provided by the Lower Sioux Indian Community.",
    "use": "Students can compare governing structures and rights with the U.S. Constitution while recognizing tribal sovereignty.",
    "discipline": "Civics / American Government",
    "path": "civics.html#resource-9"
  },
  {
    "name": "National Archives — Declaration of Independence",
    "description": "The founding document and related historical context.",
    "use": "I could connect the principles of the Declaration to contemporary news and evidence-based classroom discussion.",
    "discipline": "Civics / American Government",
    "path": "civics.html#resource-10"
  },
  {
    "name": "Leech Lake Band of Ojibwe — History",
    "description": "Historical information from the Leech Lake Band of Ojibwe.",
    "use": "I could pair this with tribal and federal documents to examine sovereignty and historical perspectives.",
    "discipline": "Minnesota History",
    "path": "minnesota-history.html#resource-7"
  },
  {
    "name": "Minnesota Historical Society — Collections Online",
    "description": "Searchable photographs, objects, maps and oral histories.",
    "use": "Students can practice visual inquiry using historical photographs and investigate Minnesota migration and community history.",
    "discipline": "Minnesota History",
    "path": "minnesota-history.html#resource-8"
  },
  {
    "name": "Minnesota Digital Library — Primary Source Sets",
    "description": "Thematic Minnesota history collections with inquiry prompts.",
    "use": "These are useful companion materials for the primary-source lessons I have developed.",
    "discipline": "Minnesota History",
    "path": "minnesota-history.html#resource-9"
  }
];
const input=document.querySelector('#search');
if(input){input.addEventListener('input',()=>{const q=input.value.trim().toLowerCase();const results=document.querySelector('#results');results.replaceChildren();const status=document.querySelector('#status');if(!q){status.textContent='';return;}const matches=resources.filter(r=>q.split(/\s+/).every(w=>[r.name,r.description,r.use,r.discipline].join(' ').toLowerCase().includes(w)));status.textContent=`${matches.length} matching resources`;for(const r of matches){const a=document.createElement('a');a.href=r.path;a.className='result';a.textContent=r.name;const s=document.createElement('small');s.textContent=r.discipline;a.append(s);results.append(a);}});}
