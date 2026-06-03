export const SCENARIO_CATEGORIES = [
  { id: "school", label: "School", emoji: "🏫", color: "#FF6B6B" },
  { id: "home", label: "Home", emoji: "🏠", color: "#4ECDC4" },
  { id: "family_trip", label: "Family Trip", emoji: "✈️", color: "#FFE66D" },
  { id: "extracurricular", label: "Extracurricular", emoji: "⚽", color: "#A8E6CF" },
];

export const SCENARIOS = [
  // SCHOOL
  {
    id: "s1",
    category: "school",
    title: "The Late Bus Problem",
    story:
      "Your school bus has been arriving late every single day. Students are missing morning assembly and the first class. Teachers are frustrated, and everyone is annoyed but nobody is doing anything about it.",
    question: "What do you do?",
    options: [
      { text: "Adjust my own routine — leave home earlier, inform classmates, and quietly help manage the situation without making a big deal.", archetype: "executor" },
      { text: "Come up with practical fixes — track the route, suggest an alternate pickup system, or talk to the driver about timing.", archetype: "builder" },
      { text: "Get students together, form a group, and collectively raise the issue with school management so everyone's voice is heard.", archetype: "orchestrator" },
      { text: "Dig into why the delay is actually happening — traffic? route planning? timing? — and present a structured long-term solution to the school.", archetype: "strategist" },
    ],
  },
  {
    id: "s2",
    category: "school",
    title: "The Chaotic Class Chat",
    story:
      "Your class WhatsApp group is a mess — memes, random forwards, jokes flooding in constantly. Finding an important update from a teacher is like searching for a needle in a haystack. Exams are near.",
    question: "What's your move?",
    options: [
      { text: "Ignore the chaos, focus on my work, and quietly help others find important messages when they ask.", archetype: "executor" },
      { text: "Suggest creating a separate group just for academics, or propose simple posting rules to keep things organized.", archetype: "builder" },
      { text: "Talk to classmates directly, build agreement on better behavior, and make sure everyone actually follows the new rules.", archetype: "orchestrator" },
      { text: "Think about the root cause — why students misuse the group — and recommend a structured digital communication policy for the whole class.", archetype: "strategist" },
    ],
  },
  {
    id: "s3",
    category: "school",
    title: "Annual Day Chaos",
    story:
      "Annual Day is three weeks away. Your class is preparing a performance but nobody knows who's doing what, practice timings clash, and half the props are missing. The teacher is counting on students to sort it out.",
    question: "How do you step in?",
    options: [
      { text: "Practice my own part really well, help wherever needed, and support teachers during rehearsals.", archetype: "executor" },
      { text: "Suggest clear role assignments, help design props, or build a simple rehearsal schedule.", archetype: "builder" },
      { text: "Take the lead in coordinating — talk to everyone, assign responsibilities, and make sure students and teachers are on the same page.", archetype: "orchestrator" },
      { text: "Step back and understand the root issues first, then present a complete plan for smooth execution from start to finish.", archetype: "strategist" },
    ],
  },
  {
    id: "s4",
    category: "school",
    title: "The Messy Classroom",
    story:
      "Every day after lunch break, the classroom looks like a hurricane hit it — wrappers, papers, leftover food everywhere. The cleaner can only come once in the afternoon. Teachers have warned the class twice already.",
    question: "What do you do?",
    options: [
      { text: "Start picking up around my desk and quietly encourage my neighbors to do the same without making a scene.", archetype: "executor" },
      { text: "Suggest placing extra dustbins, making reminder posters, or setting up a daily cleaning rotation.", archetype: "builder" },
      { text: "Rally classmates around a shared sense of responsibility and make sure everyone actually participates in keeping it clean.", archetype: "orchestrator" },
      { text: "Think about why students aren't bothering to clean up and propose a long-term awareness campaign to teachers.", archetype: "strategist" },
    ],
  },
  {
    id: "s5",
    category: "school",
    title: "The Sinking Science Project",
    story:
      "Your group's science project deadline is in two days. Two members have barely contributed. The project is half done. If you don't submit, the whole group fails.",
    question: "What do you do right now?",
    options: [
      { text: "Focus on completing my assigned tasks with full quality, and help others if they're stuck on their parts.", archetype: "executor" },
      { text: "Take charge of the critical incomplete parts myself and find fast, practical ways to get the project done.", archetype: "builder" },
      { text: "Have an honest conversation with the whole team, clearly redistribute tasks, and push everyone to pull their weight.", archetype: "orchestrator" },
      { text: "Step back, assess what's actually done vs. what's needed, and redesign the plan to realistically finish in time.", archetype: "strategist" },
    ],
  },

  // HOME
  {
    id: "h1",
    category: "home",
    title: "Screen Time Overload",
    story:
      "Your parents are worried — you and your siblings are glued to phones all day. Studies are slipping, family conversations have disappeared, and mealtimes are silent. Your parents want this to change but aren't sure how.",
    question: "How do you handle it?",
    options: [
      { text: "Cut back on my own screen time and quietly set an example by doing it first, hoping siblings notice.", archetype: "executor" },
      { text: "Come up with a solid system — shared timetable, daily limits per person, or fun offline activities to fill the gap.", archetype: "builder" },
      { text: "Get the whole family talking — discuss concerns together and create a shared agreement everyone commits to.", archetype: "orchestrator" },
      { text: "Research how screen time affects health and focus, then propose a balanced long-term digital wellness plan for the home.", archetype: "strategist" },
    ],
  },
  {
    id: "h2",
    category: "home",
    title: "Family Function Frenzy",
    story:
      "There's a family gathering at your home next weekend. Relatives are visiting from far. Your parents are stressed — too many things to arrange and nobody knows who's responsible for what.",
    question: "How do you contribute?",
    options: [
      { text: "Jump in wherever needed — arrange chairs, help serve guests, assist the elders without waiting to be asked.", archetype: "executor" },
      { text: "Suggest practical improvements — seating plan, food distribution system, or a timeline for the event.", archetype: "builder" },
      { text: "Coordinate between family members — who's doing what, making sure everyone's clear and things don't clash.", archetype: "orchestrator" },
      { text: "Understand the full picture first, then create a clear master plan so the function runs without last-minute panic.", archetype: "strategist" },
    ],
  },
  {
    id: "h3",
    category: "home",
    title: "Sibling Study War",
    story:
      "Your younger sibling absolutely hates studying. Every evening turns into an argument — they avoid homework, distract everyone, and your parents are exhausted. Nothing seems to be working.",
    question: "What's your approach?",
    options: [
      { text: "Sit with my sibling and patiently help them complete their homework step by step, day by day.", archetype: "executor" },
      { text: "Make studying fun — create quizzes, games, reward systems, or study tricks that make learning interesting.", archetype: "builder" },
      { text: "Talk to my sibling and parents, understand all sides, and build a supportive, stress-free environment around studying.", archetype: "orchestrator" },
      { text: "Dig into why studying feels impossible for them — is it stress? difficulty? distraction? — and design a long-term strategy.", archetype: "strategist" },
    ],
  },
  {
    id: "h4",
    category: "home",
    title: "Home Budget Crunch",
    story:
      "Your parents mention that household expenses have gone up significantly this month and things need to be managed better. They're worried, and the stress is visible.",
    question: "What do you do?",
    options: [
      { text: "Become more careful — stop wasting electricity, water, and stop asking for unnecessary things immediately.", archetype: "executor" },
      { text: "Suggest practical money-saving ideas — track expenses on an app, find cheaper alternatives, reduce waste.", archetype: "builder" },
      { text: "Get the whole family together, talk through it openly, and make sure everyone agrees to contribute to saving.", archetype: "orchestrator" },
      { text: "Analyze where money is actually going and propose a proper monthly budget plan with categories and limits.", archetype: "strategist" },
    ],
  },

  // FAMILY TRIP
  {
    id: "ft1",
    category: "family_trip",
    title: "The Confused Trip Plan",
    story:
      "Your family just arrived at a new city for a vacation. Nobody can agree on what to see first — Dad wants history, Mom wants food, and your sibling wants a theme park. The afternoon is ticking away.",
    question: "What do you do?",
    options: [
      { text: "Go with whatever the family decides and be fully helpful and cheerful throughout, making sure no one feels ignored.", archetype: "executor" },
      { text: "Pull up maps and suggest smart combinations — nearby attractions that can cover multiple preferences in one loop.", archetype: "builder" },
      { text: "Listen to everyone's wish and find a plan that genuinely balances all preferences so nobody feels left out.", archetype: "orchestrator" },
      { text: "Check distances, timings, and energy levels, then suggest an efficient itinerary that maximizes what you can actually do.", archetype: "strategist" },
    ],
  },
  {
    id: "ft2",
    category: "family_trip",
    title: "Delayed & Stranded",
    story:
      "Your train is two hours late. The platform is crowded. Your parents are irritated, your sibling is restless, and there's nothing to do but wait. The mood is going downhill fast.",
    question: "What's your role here?",
    options: [
      { text: "Stay calm, manage the luggage, keep the younger ones entertained, and be the steady support the family needs.", archetype: "executor" },
      { text: "Find practical solutions — check if there's an alternate transport, find a good food spot nearby, or a comfortable waiting area.", archetype: "builder" },
      { text: "Keep everyone's spirits up — crack a joke, start a card game, make the wait feel less like waiting.", archetype: "orchestrator" },
      { text: "Assess the full situation — how late exactly, is there a better option, what needs to be rescheduled — and present the revised plan clearly.", archetype: "strategist" },
    ],
  },
  {
    id: "ft3",
    category: "family_trip",
    title: "Lost and Worried",
    story:
      "Your mom can't find her handbag. It has the return tickets, some cash, and her ID. Everyone's panicking. You're at a busy tourist spot and have no idea where it could be.",
    question: "What's your first instinct?",
    options: [
      { text: "Start searching the spots you recently visited, calmly and systematically, following whatever the elders say.", archetype: "executor" },
      { text: "Take quick practical action — call the phone inside the bag, check the last restaurant, contact the tourist helpdesk.", archetype: "builder" },
      { text: "Keep everyone calm and organized — split up into search groups, make sure no one goes alone, keep updating each other.", archetype: "orchestrator" },
      { text: "Think through where it's most likely to be based on the route and activities, and suggest a logical search plan.", archetype: "strategist" },
    ],
  },
  {
    id: "ft4",
    category: "family_trip",
    title: "Shopping vs Sightseeing",
    story:
      "It's the last afternoon of the trip. Half the family wants to explore the famous fort nearby. The other half want to shop for gifts. There's only time for one. The argument is heating up.",
    question: "How do you handle it?",
    options: [
      { text: "Stay out of the argument, support whoever seems more reasonable, and keep things peaceful.", archetype: "executor" },
      { text: "Suggest a creative compromise — quick 45-min shopping run near the fort, or find a spot where both can happen nearby.", archetype: "builder" },
      { text: "Listen to everyone's reasoning, help them understand each other, and guide the family to a decision everyone is okay with.", archetype: "orchestrator" },
      { text: "Analyze both options objectively — time, cost, memories — and suggest the one that actually makes more sense for the group.", archetype: "strategist" },
    ],
  },

  // EXTRACURRICULAR
  {
    id: "ec1",
    category: "extracurricular",
    title: "Team Not Taking Practice Seriously",
    story:
      "You're part of a cricket team. The inter-school tournament is in three weeks. But half the players joke around during practice, show up late, or skip altogether. Your team captain is frustrated.",
    question: "What do you do?",
    options: [
      { text: "Focus hard on my own practice, give 100% every session, and quietly support teammates when I can.", archetype: "executor" },
      { text: "Suggest a structured practice schedule, specific drills targeting weaknesses, or new techniques to sharpen the team's skills.", archetype: "builder" },
      { text: "Have honest conversations with players, fire them up about the tournament, and make sure everyone's committed and aligned.", archetype: "orchestrator" },
      { text: "Study the team's weaknesses, analyze past matches, and bring a clear strategy for what the team actually needs to focus on.", archetype: "strategist" },
    ],
  },
  {
    id: "ec2",
    category: "extracurricular",
    title: "Exam Panic in Tuition",
    story:
      "Board exams are two weeks away. Your tuition class is in chaos — nobody agrees on what's important, revision plans are contradictory, and students are panicking and second-guessing everything.",
    question: "How do you respond?",
    options: [
      { text: "Focus on my own solid revision, stay disciplined, and help classmates with doubts when they come to me.", archetype: "executor" },
      { text: "Create a concise cheat sheet of key topics, share quick revision tricks, and distribute useful notes with the class.", archetype: "builder" },
      { text: "Bring students together for a group study session, create a shared plan, and make sure everyone's working together instead of panicking alone.", archetype: "orchestrator" },
      { text: "Go through the full syllabus, identify the highest-weightage topics mathematically, and present a proper structured revision schedule.", archetype: "strategist" },
    ],
  },
  {
    id: "ec3",
    category: "extracurricular",
    title: "Dance Group Falling Apart",
    story:
      "Your school dance group is performing in two weeks at a cultural competition. But coordination is terrible — people are missing beats, formations are wrong, and energy is low. The group seems ready to give up.",
    question: "What do you do?",
    options: [
      { text: "Put in extra hours practicing my own steps perfectly and help anyone around me who's struggling during rehearsal.", archetype: "executor" },
      { text: "Suggest specific changes to choreography, timing cues, or the formation to make synchronization easier.", archetype: "builder" },
      { text: "Rally the group's energy — make practice fun again, ensure everyone shows up, and keep team spirit alive.", archetype: "orchestrator" },
      { text: "Watch a practice run critically, identify exactly where the gaps are, and lay out a structured improvement plan.", archetype: "strategist" },
    ],
  },
  {
    id: "ec4",
    category: "extracurricular",
    title: "Nobody Shows Up to Volunteer",
    story:
      "You're part of a student volunteer group organizing a neighborhood cleanliness drive. You've done all the prep. But on the day, only 5 people turn up out of 30. The event is supposed to start in an hour.",
    question: "What do you do in this moment?",
    options: [
      { text: "Get straight to work with whoever came — set an example through action and make the most of the people who showed up.", archetype: "executor" },
      { text: "Quickly improvise — redistribute tasks among the 5, focus on the highest-impact areas, and make the event work regardless.", archetype: "builder" },
      { text: "Call and message people personally, explain why today matters, and try to pull a few more in before it's too late.", archetype: "orchestrator" },
      { text: "Think about why so few showed up and document what needs to change for the next event's engagement strategy.", archetype: "strategist" },
    ],
  },
  {
    id: "ec5",
    category: "extracurricular",
    title: "Coaching Class Group Project Meltdown",
    story:
      "Your coaching class assigned a group project. The deadline is in 3 days. Two members dropped out, one isn't responding to messages, and what's done is completely disorganized. Submission is mandatory.",
    question: "What happens now?",
    options: [
      { text: "Take on my piece with full focus and make it the best part of the project — quality over everything.", archetype: "executor" },
      { text: "Identify the most critical unfinished parts, tackle them myself, and find the fastest path to a complete, submittable project.", archetype: "builder" },
      { text: "Get whoever's left on a call, clearly divide work, set hourly check-ins, and make sure nobody disappears again.", archetype: "orchestrator" },
      { text: "Lay out exactly what's done, what's missing, and redesign the entire plan around the 3-day constraint with realistic targets.", archetype: "strategist" },
    ],
  },
];

export const REFLECTION_QUESTIONS = [
  {
    id: "r1",
    question: "If you had complete freedom and unlimited resources, what ONE problem would you want to solve — and why that one?",
    hint: "Think about what pulls you in, not what sounds impressive.",
  },
  {
    id: "r2",
    question: "If you could change ONE thing about your school, home, or neighborhood — what would it be and how would you change it?",
    hint: "Go with the first thing that genuinely bothers you.",
  },
  {
    id: "r3",
    question: "If you were leading a project to help your community, what would be the VERY FIRST thing you'd do?",
    hint: "There's no wrong answer — go with your instinct.",
  },
  {
    id: "r4",
    question: "What kind of work would you do every single day even if nobody asked you to — and why?",
    hint: "Think about activities where time just flies.",
  },
  {
    id: "r5",
    question: "If you had a team of 10 people to help you with anything, what role would YOU naturally take — and why?",
    hint: "Be honest — not what sounds cool, but what feels natural.",
  },
];
