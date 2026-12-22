/**
 * ENGLISH STUDY WEBSITE — QUESTION & ANSWER DATABASE
 * Extracted exclusively from:
 * 1. Questions PDF: "STUDY QUESTION COLLECTION - Collected questions from the lecture PowerPoint files"
 * 2. Answers PDF: "STUDY QUESTION COLLECTION - Answer key extracted from the original PowerPoint slides"
 *
 * Preserves original wording, order, options, and slide explanations without external inventions.
 */

const LECTURES_DATA = [
  {
    id: "ambiguity",
    order: 1,
    title: "Ambiguity",
    shortDesc: "Sentence and word ambiguity, referential ambiguity, and AI natural language processing.",
    badge: "01",
    icon: "layers"
  },
  {
    id: "collocations",
    order: 2,
    title: "Collocations",
    shortDesc: "Natural word combinations, common pairs, verb collocations, and matching exercises.",
    badge: "02",
    icon: "link-2"
  },
  {
    id: "presentations",
    order: 3,
    title: "Presentations",
    shortDesc: "Audience engagement, vocal delivery, slide transitions, timing, and error correction.",
    badge: "03",
    icon: "mic"
  },
  {
    id: "working-life",
    order: 4,
    title: "Working Life",
    shortDesc: "Vocabulary for job descriptions, workplace emotions, and matching definitions.",
    badge: "04",
    icon: "briefcase"
  },
  {
    id: "writing-a-cv",
    order: 5,
    title: "Writing a CV",
    shortDesc: "Curriculum Vitae structure, section ordering, dos and don'ts, and professional advice.",
    badge: "05",
    icon: "file-text"
  }
];

const QUESTIONS_DATA = [
  // ==========================================
  // LECTURE 01: AMBIGUITY
  // ==========================================
  {
    id: "ambiguity-01",
    lectureId: "ambiguity",
    lectureTitle: "Ambiguity",
    slide: "Slide 8 — Choose",
    type: "multiple-choice",
    question: "1. ………… sentences have multiple meanings.",
    options: [
      "a. ambiguous",
      "b. ambivalent",
      "c. strong",
      "d. long"
    ],
    correctAnswer: "a. ambiguous",
    explanation: null,
    hasVerifiedAnswer: true
  },
  {
    id: "ambiguity-02",
    lectureId: "ambiguity",
    lectureTitle: "Ambiguity",
    slide: "Slide 8 — Choose",
    type: "multiple-choice",
    question: "2. When a sentence, a word or a phrase have more than one meaning, this is called ….",
    options: [
      "a. interpretation",
      "b. ambiguity",
      "c. interaction",
      "d. understanding"
    ],
    correctAnswer: "b. ambiguity",
    explanation: null,
    hasVerifiedAnswer: true
  },
  {
    id: "ambiguity-03",
    lectureId: "ambiguity",
    lectureTitle: "Ambiguity",
    slide: "Slide 8 — Choose",
    type: "multiple-choice",
    question: "3. Ambiguity occurs with …..",
    options: [
      "a. words",
      "b. sentences",
      "c. phrases",
      "d. All of the previous"
    ],
    correctAnswer: "d. All of the previous",
    explanation: null,
    hasVerifiedAnswer: true
  },
  {
    id: "ambiguity-04",
    lectureId: "ambiguity",
    lectureTitle: "Ambiguity",
    slide: "Slide 9 — Choose (continued)",
    type: "multiple-choice",
    question: "4. Humans can understand the meaning of ambiguous sentences through …..",
    options: [
      "a. AI",
      "b. the sounds of letters",
      "c. the codes",
      "d. common sense"
    ],
    correctAnswer: "d. common sense",
    explanation: null,
    hasVerifiedAnswer: true
  },
  {
    id: "ambiguity-05",
    lectureId: "ambiguity",
    lectureTitle: "Ambiguity",
    slide: "Slide 9 — Choose (continued)",
    type: "multiple-choice",
    question: "5. …….. and common sense help human beings to understand the intended meaning.",
    options: [
      "a. context",
      "b. contract",
      "c. reference",
      "d. All of the previous"
    ],
    correctAnswer: "a. context",
    explanation: null,
    hasVerifiedAnswer: true
  },
  {
    id: "ambiguity-06",
    lectureId: "ambiguity",
    lectureTitle: "Ambiguity",
    slide: "Slide 15",
    type: "open-response",
    question: "What are the different meanings of “book” and “light”?",
    options: null,
    correctAnswer: null,
    explanation: "The slide poses the question but does not provide the answer.",
    hasVerifiedAnswer: false
  },
  {
    id: "ambiguity-07",
    lectureId: "ambiguity",
    lectureTitle: "Ambiguity",
    slide: "Slide 16",
    type: "open-response",
    question: "e.g. “Visiting relatives can be annoying” has two different meanings. Can you guess them?",
    options: null,
    correctAnswer: "1. Relatives who visit us can be annoying.\n2. Going to relatives can be annoying.",
    explanation: "Slide answer:\n1. Relatives who visit us can be annoying.\n2. Going to relatives can be annoying.",
    hasVerifiedAnswer: true
  },
  {
    id: "ambiguity-08",
    lectureId: "ambiguity",
    lectureTitle: "Ambiguity",
    slide: "Slide 17",
    type: "open-response",
    question: "Take another example…\nOld men and women are happy",
    options: null,
    correctAnswer: null,
    explanation: "The slide shows the example without explaining its two interpretations.",
    hasVerifiedAnswer: false
  },
  {
    id: "ambiguity-09",
    lectureId: "ambiguity",
    lectureTitle: "Ambiguity",
    slide: "Slide 18 — Referential ambiguity",
    type: "open-response",
    question: "e.g. “Mary told Alice that she won the prize.”\nWhere is the ambiguity in this sentence? i.e. Who does “she” refer to?",
    options: null,
    correctAnswer: "1. Mary won the prize.\n2. Alice won the prize.",
    explanation: "Slide answer:\n1. Mary won the prize.\n2. Alice won the prize.",
    hasVerifiedAnswer: true
  },
  {
    id: "ambiguity-10",
    lectureId: "ambiguity",
    lectureTitle: "Ambiguity",
    slide: "Slide 19",
    type: "open-response",
    question: "Take another example…\nWhen I banged my arm into the glass door, I broke it.\nWhere is the ambiguity here?",
    options: null,
    correctAnswer: null,
    explanation: "The slide asks the question but does not provide an answer.",
    hasVerifiedAnswer: false
  },
  {
    id: "ambiguity-11",
    lectureId: "ambiguity",
    lectureTitle: "Ambiguity",
    slide: "Slide 20",
    type: "multiple-choice",
    question: "6. The different meanings “light” include the all of the following except…",
    options: [
      "a. opposite of heavy",
      "b. opposite of dark",
      "c. a device used to produce flames",
      "d. a carpet on the floor"
    ],
    correctAnswer: "d. a carpet on the floor",
    explanation: null,
    hasVerifiedAnswer: true
  },
  {
    id: "ambiguity-12",
    lectureId: "ambiguity",
    lectureTitle: "Ambiguity",
    slide: "Slide 26",
    type: "multiple-choice",
    question: "1. Machine learning takes place through the interaction with …..",
    options: [
      "a. context",
      "b. human beings",
      "c. deep meanings"
    ],
    correctAnswer: "b. human beings",
    explanation: null,
    hasVerifiedAnswer: true
  },
  {
    id: "ambiguity-13",
    lectureId: "ambiguity",
    lectureTitle: "Ambiguity",
    slide: "Slide 26",
    type: "multiple-choice",
    question: "2. Language ambiguity is handled by AI by ….",
    options: [
      "a. decoding the different parts of sentences.",
      "b. understanding how human brains function.",
      "c. refusing to look for the meaning."
    ],
    correctAnswer: "a. decoding the different parts of sentences.",
    explanation: null,
    hasVerifiedAnswer: true
  },
  {
    id: "ambiguity-14",
    lectureId: "ambiguity",
    lectureTitle: "Ambiguity",
    slide: "Slide 27",
    type: "multiple-choice",
    question: "3. …….. and ……are among the processes which AI uses to “learn” information about an ambiguous meaning.",
    options: [
      "Plagiarism detecting and Cyber security",
      "AI and artificial intelligence",
      "Context analysis and user interaction"
    ],
    correctAnswer: "Context analysis and user interaction",
    explanation: null,
    hasVerifiedAnswer: true
  },
  {
    id: "ambiguity-15",
    lectureId: "ambiguity",
    lectureTitle: "Ambiguity",
    slide: "Slide 27",
    type: "multiple-choice",
    question: "4. To understand the meaning of “bank” in “I met my friend at the bank.”, the AI examines the ……….text.",
    options: [
      "a. surrounding",
      "b. ambiguous",
      "c. clear"
    ],
    correctAnswer: "a. surrounding",
    explanation: null,
    hasVerifiedAnswer: true
  },
  {
    id: "ambiguity-16",
    lectureId: "ambiguity",
    lectureTitle: "Ambiguity",
    slide: "Slide 27",
    type: "multiple-choice",
    question: "5. The AI provides accurate results based on its …….",
    options: [
      "a. academic status",
      "b. user’s responses",
      "c. understanding"
    ],
    correctAnswer: "b. user’s responses",
    explanation: null,
    hasVerifiedAnswer: true
  },

  // ==========================================
  // LECTURE 02: COLLOCATIONS
  // ==========================================
  {
    id: "collocations-01",
    lectureId: "collocations",
    lectureTitle: "Collocations",
    slide: "Slide 7–8 — Choose",
    type: "multiple-choice",
    question: "1. Collocations sound \"right\" to native English speakers because they………",
    options: [
      "a. sound unnatural",
      "b. are rarely used",
      "c. are often used"
    ],
    correctAnswer: "c. are often used",
    explanation: null,
    hasVerifiedAnswer: true
  },
  {
    id: "collocations-02",
    lectureId: "collocations",
    lectureTitle: "Collocations",
    slide: "Slide 7–8 — Choose",
    type: "multiple-choice",
    question: "2. If you learn and use many collocations, your English will sound……………",
    options: [
      "a. more unusual",
      "b. more grammatical",
      "c. more natural"
    ],
    correctAnswer: "c. more natural",
    explanation: null,
    hasVerifiedAnswer: true
  },
  {
    id: "collocations-03",
    lectureId: "collocations",
    lectureTitle: "Collocations",
    slide: "Slide 8 — Choose",
    type: "multiple-choice",
    question: "3. Which is a very common collocation?",
    options: [
      "a. quick food",
      "b. fast food",
      "c. rapid food"
    ],
    correctAnswer: "b. fast food",
    explanation: null,
    hasVerifiedAnswer: true
  },
  {
    id: "collocations-04",
    lectureId: "collocations",
    lectureTitle: "Collocations",
    slide: "Slide 8 — Choose",
    type: "multiple-choice",
    question: "4. Complete the collocation: \"I was running late so I only had time for a _____ shower.\"",
    options: [
      "a. short",
      "b. quick",
      "c. fast"
    ],
    correctAnswer: "b. quick",
    explanation: null,
    hasVerifiedAnswer: true
  },
  {
    id: "collocations-05",
    lectureId: "collocations",
    lectureTitle: "Collocations",
    slide: "Slide 9–10 — Choose the most appropriate answer",
    type: "choose",
    question: "1. We need to (take a break – have a break).",
    options: [
      "take a break",
      "have a break"
    ],
    correctAnswer: "take a break",
    explanation: null,
    hasVerifiedAnswer: true
  },
  {
    id: "collocations-06",
    lectureId: "collocations",
    lectureTitle: "Collocations",
    slide: "Slide 9–10 — Choose the most appropriate answer",
    type: "choose",
    question: "2. Tell students not to (make a mess – do a mess).",
    options: [
      "make a mess",
      "do a mess"
    ],
    correctAnswer: "make a mess",
    explanation: null,
    hasVerifiedAnswer: true
  },
  {
    id: "collocations-07",
    lectureId: "collocations",
    lectureTitle: "Collocations",
    slide: "Slide 9–10 — Choose the most appropriate answer",
    type: "choose",
    question: "3. Let’s (do an exercise – make an exercise ) on collocation.",
    options: [
      "do an exercise",
      "make an exercise"
    ],
    correctAnswer: "do an exercise",
    explanation: null,
    hasVerifiedAnswer: true
  },
  {
    id: "collocations-08",
    lectureId: "collocations",
    lectureTitle: "Collocations",
    slide: "Slide 10 — Continued",
    type: "choose",
    question: "4. Egyptians like (heavy tea – strong tea) with sugar.",
    options: [
      "heavy tea",
      "strong tea"
    ],
    correctAnswer: "strong tea",
    explanation: null,
    hasVerifiedAnswer: true
  },
  {
    id: "collocations-09",
    lectureId: "collocations",
    lectureTitle: "Collocations",
    slide: "Slide 10 — Continued",
    type: "choose",
    question: "5. Please leave the class (quietly- silently). Students are having an exam.",
    options: [
      "leave quietly",
      "leave silently"
    ],
    correctAnswer: "leave quietly",
    acceptedAnswers: ["leave quietly", "quietly"],
    explanation: null,
    hasVerifiedAnswer: true
  },
  {
    id: "collocations-10",
    lectureId: "collocations",
    lectureTitle: "Collocations",
    slide: "Slide 10 — Continued",
    type: "choose",
    question: "6. Israelis are told to (cease – stop) fire on Gaza.",
    options: [
      "cease fire",
      "stop fire"
    ],
    correctAnswer: "cease fire",
    acceptedAnswers: ["cease fire", "cease"],
    explanation: null,
    hasVerifiedAnswer: true
  },
  {
    id: "collocations-11",
    lectureId: "collocations",
    lectureTitle: "Collocations",
    slide: "Slide 11 — Match",
    type: "matching",
    question: "Match the words/phrases to make correct collocations.",
    pairs: [
      { left: "do", right: "the work" },
      { left: "ease", right: "the pain" },
      { left: "pitch", right: "black" },
      { left: "have", right: "access" },
      { left: "fast", right: "car" },
      { left: "strictly", right: "forbidden" },
      { left: "get", right: "in one’s way" },
      { left: "learn", right: "the hard way" }
    ],
    correctAnswer: "do the work, ease the pain, pitch black, have access, fast car, strictly forbidden, get in one’s way, learn the hard way",
    explanation: "Correct pairings from slide:\n• do the work\n• ease the pain\n• pitch black\n• have access\n• fast car\n• strictly forbidden\n• get in one’s way\n• learn the hard way",
    hasVerifiedAnswer: true
  },
  {
    id: "collocations-12",
    lectureId: "collocations",
    lectureTitle: "Collocations",
    slide: "Slide 14 — Class Activity",
    type: "open-response",
    question: "Each collocation has its definition in front of it. Use the given words to complete the missing part in each collocation:\nallocate / delegate / on with / get / within / meet / ahead of / on / up / behind",
    options: null,
    correctAnswer: null,
    explanation: "The answer key is not shown in the PowerPoint slides; this is left unanswered.",
    hasVerifiedAnswer: false
  },

  // ==========================================
  // LECTURE 03: PRESENTATIONS
  // ==========================================
  {
    id: "presentations-01",
    lectureId: "presentations",
    lectureTitle: "Presentations",
    slide: "Slide 4–5 — Exercise A",
    type: "multiple-choice",
    question: "Exercise A - Match Melanie's thought (1) to the presenter advice:\n1-Why is he yelling like that? The room's not that big!",
    options: [
      "A — Start on time. Don't wait for latecomers",
      "C — Don't labor a particular point.",
      "D — Don't digress, unless you have a particular purpose in mind",
      "E — Finish on time. Don't run over. It looks bad if you don't have time to finish all your points and answer questions.",
      "F — Project your voice to the back of the room, but don't shout. Don't ask if people at the back can hear. Check the volume of your voice beforehand.",
      "G — Use a microphone if you need one. Don't hold it too close to your mouth.",
      "H — Speak in a natural tone of voice. Don't speak in a monotone. Vary the pitch of your voice."
    ],
    correctAnswer: "F — Project your voice to the back of the room, but don't shout. Don't ask if people at the back can hear. Check the volume of your voice beforehand.",
    explanation: "Answer: F — Project your voice to the back of the room, but don't shout. Don't ask if people at the back can hear. Check the volume of your voice beforehand.",
    hasVerifiedAnswer: true
  },
  {
    id: "presentations-02",
    lectureId: "presentations",
    lectureTitle: "Presentations",
    slide: "Slide 4–5 — Exercise A",
    type: "multiple-choice",
    question: "Exercise A - Match Melanie's thought (2) to the presenter advice:\n2-He's already said that three times",
    options: [
      "A — Start on time. Don't wait for latecomers",
      "C — Don't labor a particular point.",
      "D — Don't digress, unless you have a particular purpose in mind",
      "E — Finish on time. Don't run over. It looks bad if you don't have time to finish all your points and answer questions.",
      "F — Project your voice to the back of the room, but don't shout. Don't ask if people at the back can hear. Check the volume of your voice beforehand.",
      "G — Use a microphone if you need one. Don't hold it too close to your mouth.",
      "H — Speak in a natural tone of voice. Don't speak in a monotone. Vary the pitch of your voice."
    ],
    correctAnswer: "C — Don't labor a particular point.",
    explanation: "Answer: C — Don't labor a particular point.",
    hasVerifiedAnswer: true
  },
  {
    id: "presentations-03",
    lectureId: "presentations",
    lectureTitle: "Presentations",
    slide: "Slide 4–5 — Exercise A",
    type: "multiple-choice",
    question: "Exercise A - Match Melanie's thought (3) to the presenter advice:\n3-I know there are people who want to ask questions, and there won't be time",
    options: [
      "A — Start on time. Don't wait for latecomers",
      "C — Don't labor a particular point.",
      "D — Don't digress, unless you have a particular purpose in mind",
      "E — Finish on time. Don't run over. It looks bad if you don't have time to finish all your points and answer questions.",
      "F — Project your voice to the back of the room, but don't shout. Don't ask if people at the back can hear. Check the volume of your voice beforehand.",
      "G — Use a microphone if you need one. Don't hold it too close to your mouth.",
      "H — Speak in a natural tone of voice. Don't speak in a monotone. Vary the pitch of your voice."
    ],
    correctAnswer: "E — Finish on time. Don't run over. It looks bad if you don't have time to finish all your points and answer questions.",
    explanation: "Answer: E — Finish on time. Don't run over. It looks bad if you don't have time to finish all your points and answer questions.",
    hasVerifiedAnswer: true
  },
  {
    id: "presentations-04",
    lectureId: "presentations",
    lectureTitle: "Presentations",
    slide: "Slide 4–5 — Exercise A",
    type: "multiple-choice",
    question: "Exercise A - Match Melanie's thought (4) to the presenter advice:\n4-He's really droning on: there's no life in his voice and everyone's asleep",
    options: [
      "A — Start on time. Don't wait for latecomers",
      "C — Don't labor a particular point.",
      "D — Don't digress, unless you have a particular purpose in mind",
      "E — Finish on time. Don't run over. It looks bad if you don't have time to finish all your points and answer questions.",
      "F — Project your voice to the back of the room, but don't shout. Don't ask if people at the back can hear. Check the volume of your voice beforehand.",
      "G — Use a microphone if you need one. Don't hold it too close to your mouth.",
      "H — Speak in a natural tone of voice. Don't speak in a monotone. Vary the pitch of your voice."
    ],
    correctAnswer: "H — Speak in a natural tone of voice. Don't speak in a monotone. Vary the pitch of your voice.",
    explanation: "Answer: H — Speak in a natural tone of voice. Don't speak in a monotone. Vary the pitch of your voice.",
    hasVerifiedAnswer: true
  },
  {
    id: "presentations-05",
    lectureId: "presentations",
    lectureTitle: "Presentations",
    slide: "Slide 4–5 — Exercise A",
    type: "multiple-choice",
    question: "Exercise A - Match Melanie's thought (5) to the presenter advice:\n5-The sound of his breath in the microphone is really annoying",
    options: [
      "A — Start on time. Don't wait for latecomers",
      "C — Don't labor a particular point.",
      "D — Don't digress, unless you have a particular purpose in mind",
      "E — Finish on time. Don't run over. It looks bad if you don't have time to finish all your points and answer questions.",
      "F — Project your voice to the back of the room, but don't shout. Don't ask if people at the back can hear. Check the volume of your voice beforehand.",
      "G — Use a microphone if you need one. Don't hold it too close to your mouth.",
      "H — Speak in a natural tone of voice. Don't speak in a monotone. Vary the pitch of your voice."
    ],
    correctAnswer: "G — Use a microphone if you need one. Don't hold it too close to your mouth.",
    explanation: "Answer: G — Use a microphone if you need one. Don't hold it too close to your mouth.",
    hasVerifiedAnswer: true
  },
  {
    id: "presentations-06",
    lectureId: "presentations",
    lectureTitle: "Presentations",
    slide: "Slide 4–5 — Exercise A",
    type: "multiple-choice",
    question: "Exercise A - Match Melanie's thought (6) to the presenter advice:\n6-I don't see what this has got to do with what he's trying to say",
    options: [
      "A — Start on time. Don't wait for latecomers",
      "C — Don't labor a particular point.",
      "D — Don't digress, unless you have a particular purpose in mind",
      "E — Finish on time. Don't run over. It looks bad if you don't have time to finish all your points and answer questions.",
      "F — Project your voice to the back of the room, but don't shout. Don't ask if people at the back can hear. Check the volume of your voice beforehand.",
      "G — Use a microphone if you need one. Don't hold it too close to your mouth.",
      "H — Speak in a natural tone of voice. Don't speak in a monotone. Vary the pitch of your voice."
    ],
    correctAnswer: "D — Don't digress, unless you have a particular purpose in mind",
    explanation: "Answer: D — Don't digress, unless you have a particular purpose in mind",
    hasVerifiedAnswer: true
  },
  {
    id: "presentations-07",
    lectureId: "presentations",
    lectureTitle: "Presentations",
    slide: "Slide 4–5 — Exercise A",
    type: "multiple-choice",
    question: "Exercise A - Match Melanie's thought (7) to the presenter advice:\n7-Get on with it! If people turn up late, that's their problem",
    options: [
      "A — Start on time. Don't wait for latecomers",
      "C — Don't labor a particular point.",
      "D — Don't digress, unless you have a particular purpose in mind",
      "E — Finish on time. Don't run over. It looks bad if you don't have time to finish all your points and answer questions.",
      "F — Project your voice to the back of the room, but don't shout. Don't ask if people at the back can hear. Check the volume of your voice beforehand.",
      "G — Use a microphone if you need one. Don't hold it too close to your mouth.",
      "H — Speak in a natural tone of voice. Don't speak in a monotone. Vary the pitch of your voice."
    ],
    correctAnswer: "A — Start on time. Don't wait for latecomers",
    explanation: "Answer: A — Start on time. Don't wait for latecomers",
    hasVerifiedAnswer: true
  },
  {
    id: "presentations-08",
    lectureId: "presentations",
    lectureTitle: "Presentations",
    slide: "Slide 8–9 — Exercise B",
    type: "text-correction",
    question: "Exercise B - Correct the mistake in this sentence:\n1-Ok. For begin, let we look for the most basic product in our range.",
    options: null,
    correctAnswer: "Ok to begin, let's look at",
    acceptedAnswers: [
      "Ok to begin, let's look at",
      "Ok to begin let's look at",
      "to begin, let's look at",
      "to begin let's look at"
    ],
    explanation: "Answer from slide: Ok to begin, let's look at",
    hasVerifiedAnswer: true
  },
  {
    id: "presentations-09",
    lectureId: "presentations",
    lectureTitle: "Presentations",
    slide: "Slide 8–9 — Exercise B",
    type: "text-correction",
    question: "Exercise B - Correct the mistake in this sentence:\n2-Of course, related with product specifications of our basic model is the issue of product performance.",
    options: null,
    correctAnswer: "related to",
    acceptedAnswers: [
      "related to"
    ],
    explanation: "Answer from slide: related to",
    hasVerifiedAnswer: true
  },
  {
    id: "presentations-10",
    lectureId: "presentations",
    lectureTitle: "Presentations",
    slide: "Slide 8–9 — Exercise B",
    type: "text-correction",
    question: "Exercise B - Correct the mistake in this sentence:\n3-But I'm a digression : let's get back on the product specifications themselves.",
    options: null,
    correctAnswer: "I am digressing; let's get back to",
    acceptedAnswers: [
      "I am digressing; let's get back to",
      "I am digressing, let's get back to",
      "I'm digressing; let's get back to",
      "I'm digressing, let's get back to"
    ],
    explanation: "Answer from slide: I am digressing; let's get back to",
    hasVerifiedAnswer: true
  },
  {
    id: "presentations-11",
    lectureId: "presentations",
    lectureTitle: "Presentations",
    slide: "Slide 8–9 — Exercise B",
    type: "text-correction",
    question: "Exercise B - Correct the mistake in this sentence:\n4-That's all I'm having time for on product specifications. Let's moving on to our mid-range model.",
    options: null,
    correctAnswer: "That's all I have time for, so let's move on",
    acceptedAnswers: [
      "That's all I have time for, so let's move on",
      "That's all I have time for so let's move on",
      "have time for, so let's move on"
    ],
    explanation: "Answer from slide: That's all I have time for, so let's move on",
    hasVerifiedAnswer: true
  },
  {
    id: "presentations-12",
    lectureId: "presentations",
    lectureTitle: "Presentations",
    slide: "Slide 8–9 — Exercise B",
    type: "text-correction",
    question: "Exercise B - Correct the mistake in this sentence:\n5- As you can be seeing on this transparency, there are two features I want to talk about in relative to our mid-range model.",
    options: null,
    correctAnswer: "As you can see — in relation to",
    acceptedAnswers: [
      "As you can see — in relation to",
      "As you can see - in relation to",
      "As you can see, in relation to",
      "As you can see in relation to"
    ],
    explanation: "Answer from slide: As you can see — in relation to",
    hasVerifiedAnswer: true
  },
  {
    id: "presentations-13",
    lectureId: "presentations",
    lectureTitle: "Presentations",
    slide: "Slide 8–9 — Exercise B",
    type: "text-correction",
    question: "Exercise B - Correct the mistake in this sentence:\n6-I think that covers up everything on our mid-range model.",
    options: null,
    correctAnswer: "covers everything on",
    acceptedAnswers: [
      "covers everything on",
      "covers everything"
    ],
    explanation: "Answer from slide: covers everything on",
    hasVerifiedAnswer: true
  },
  {
    id: "presentations-14",
    lectureId: "presentations",
    lectureTitle: "Presentations",
    slide: "Slide 8–9 — Exercise B",
    type: "text-correction",
    question: "Exercise B - Correct the mistake in this sentence:\n7- Time is moved on, so let's turn up to our top-of-the-range product.",
    options: null,
    correctAnswer: "Time is moving on, so let's turn to",
    acceptedAnswers: [
      "Time is moving on, so let's turn to",
      "Time is moving on so let's turn to",
      "moving on, so let's turn to"
    ],
    explanation: "Answer from slide: Time is moving on, so let's turn to",
    hasVerifiedAnswer: true
  },
  {
    id: "presentations-15",
    lectureId: "presentations",
    lectureTitle: "Presentations",
    slide: "Slide 10–11 — Exercise C",
    type: "choose",
    question: "1. Waiting for latecomers (shows respect to the audience – wastes the time of your presentation)",
    options: [
      "shows respect to the audience",
      "wastes the time of your presentation"
    ],
    correctAnswer: "wastes the time of your presentation",
    explanation: null,
    hasVerifiedAnswer: true
  },
  {
    id: "presentations-16",
    lectureId: "presentations",
    lectureTitle: "Presentations",
    slide: "Slide 10–11 — Exercise C",
    type: "choose",
    question: "2. Timing your presentation is (not important – in favor of your presentation)",
    options: [
      "not important",
      "in favor of your presentation"
    ],
    correctAnswer: "in favor of your presentation",
    explanation: null,
    hasVerifiedAnswer: true
  },
  {
    id: "presentations-17",
    lectureId: "presentations",
    lectureTitle: "Presentations",
    slide: "Slide 10–11 — Exercise C",
    type: "choose",
    question: "3. Don't labor or digress in your presentation; otherwise, you'll (lose the audience's attention – need to explain some ideas)",
    options: [
      "lose the audience's attention",
      "need to explain some ideas"
    ],
    correctAnswer: "lose the audience's attention",
    explanation: null,
    hasVerifiedAnswer: true
  },
  {
    id: "presentations-18",
    lectureId: "presentations",
    lectureTitle: "Presentations",
    slide: "Slide 10–11 — Exercise C",
    type: "choose",
    question: "4. If you don't have time to finish all your points and answer questions, (your topic must be serious – this means you ran over.)",
    options: [
      "your topic must be serious",
      "this means you ran over"
    ],
    correctAnswer: "this means you ran over",
    explanation: null,
    hasVerifiedAnswer: true
  },
  {
    id: "presentations-19",
    lectureId: "presentations",
    lectureTitle: "Presentations",
    slide: "Slide 11 — Exercise C (continued)",
    type: "true-false",
    question: "5. If you can shout, don't use a microphone. This statement is (true – false)",
    options: [
      "True",
      "False"
    ],
    correctAnswer: "False",
    explanation: "Answer: False",
    hasVerifiedAnswer: true
  },
  {
    id: "presentations-20",
    lectureId: "presentations",
    lectureTitle: "Presentations",
    slide: "Slide 11 — Exercise C (continued)",
    type: "multiple-choice",
    question: "6. “Being monotonous helps the audience follow your presentation.” This statement is…",
    options: [
      "False, because monotone makes the audience bored",
      "True, because varying the pitch of your voice will distract the audience"
    ],
    correctAnswer: "False, because monotone makes the audience bored",
    explanation: "Answer: False, because monotone makes the audience bored",
    hasVerifiedAnswer: true
  },
  {
    id: "presentations-21",
    lectureId: "presentations",
    lectureTitle: "Presentations",
    slide: "Slide 11 — Exercise C (continued)",
    type: "true-false",
    question: "7. Rapport with the audience is as important as the topic. (true – false)",
    options: [
      "True",
      "False"
    ],
    correctAnswer: "True",
    explanation: "Answer: True",
    hasVerifiedAnswer: true
  },
  {
    id: "presentations-22",
    lectureId: "presentations",
    lectureTitle: "Presentations",
    slide: "Slide 6 (Question PDF) / Slide 10–11 — Exercise C",
    type: "choose",
    question: "8. If you start your presentation with an anecdote, you'll (forget the theme of the presentation – gain the audience's attention)",
    options: [
      "forget the theme of the presentation",
      "gain the audience's attention"
    ],
    correctAnswer: "gain the audience's attention",
    explanation: null,
    hasVerifiedAnswer: true
  },

  // ==========================================
  // LECTURE 04: WORKING LIFE
  // ==========================================
  {
    id: "working-life-01",
    lectureId: "working-life",
    lectureTitle: "Working Life",
    slide: "Slide 3–5 — Match the words to definitions",
    type: "multiple-choice",
    question: "Match the definition to the word from the list:\n1- a good thing to do:……..",
    options: ["worthwhile", "dull", "demanding", "challenging", "Fun", "glamorous", "routine", "depressing", "varied", "stressful", "rewarding"],
    correctAnswer: "worthwhile",
    explanation: "Word list: Fun – varied – challenging – routine – depressing – stressful – glamorous – worthwhile – rewarding – dull – demanding",
    hasVerifiedAnswer: true
  },
  {
    id: "working-life-02",
    lectureId: "working-life",
    lectureTitle: "Working Life",
    slide: "Slide 3–5 — Match the words to definitions",
    type: "multiple-choice",
    question: "Match the definition to the word from the list:\n2-boring:",
    options: ["worthwhile", "dull", "demanding", "challenging", "Fun", "glamorous", "routine", "depressing", "varied", "stressful", "rewarding"],
    correctAnswer: "dull",
    explanation: "Word list: Fun – varied – challenging – routine – depressing – stressful – glamorous – worthwhile – rewarding – dull – demanding",
    hasVerifiedAnswer: true
  },
  {
    id: "working-life-03",
    lectureId: "working-life",
    lectureTitle: "Working Life",
    slide: "Slide 3–5 — Match the words to definitions",
    type: "multiple-choice",
    question: "Match the definition to the word from the list:\n3- needing all our effort and attention:…",
    options: ["worthwhile", "dull", "demanding", "challenging", "Fun", "glamorous", "routine", "depressing", "varied", "stressful", "rewarding"],
    correctAnswer: "demanding",
    explanation: "Word list: Fun – varied – challenging – routine – depressing – stressful – glamorous – worthwhile – rewarding – dull – demanding",
    hasVerifiedAnswer: true
  },
  {
    id: "working-life-04",
    lectureId: "working-life",
    lectureTitle: "Working Life",
    slide: "Slide 3–5 — Match the words to definitions",
    type: "multiple-choice",
    question: "Match the definition to the word from the list:\n4- difficult in satisfying way:…",
    options: ["worthwhile", "dull", "demanding", "challenging", "Fun", "glamorous", "routine", "depressing", "varied", "stressful", "rewarding"],
    correctAnswer: "challenging",
    explanation: "Word list: Fun – varied – challenging – routine – depressing – stressful – glamorous – worthwhile – rewarding – dull – demanding",
    hasVerifiedAnswer: true
  },
  {
    id: "working-life-05",
    lectureId: "working-life",
    lectureTitle: "Working Life",
    slide: "Slide 3–5 — Match the words to definitions",
    type: "multiple-choice",
    question: "Match the definition to the word from the list:\n5-lively and enjoyable:….",
    options: ["worthwhile", "dull", "demanding", "challenging", "Fun", "glamorous", "routine", "depressing", "varied", "stressful", "rewarding"],
    correctAnswer: "Fun",
    acceptedAnswers: ["Fun", "fun"],
    explanation: "Word list: Fun – varied – challenging – routine – depressing – stressful – glamorous – worthwhile – rewarding – dull – demanding",
    hasVerifiedAnswer: true
  },
  {
    id: "working-life-06",
    lectureId: "working-life",
    lectureTitle: "Working Life",
    slide: "Slide 3–5 — Match the words to definitions",
    type: "multiple-choice",
    question: "Match the definition to the word from the list:\n6-looks attractive from the outside:….",
    options: ["worthwhile", "dull", "demanding", "challenging", "Fun", "glamorous", "routine", "depressing", "varied", "stressful", "rewarding"],
    correctAnswer: "glamorous",
    explanation: "Word list: Fun – varied – challenging – routine – depressing – stressful – glamorous – worthwhile – rewarding – dull – demanding",
    hasVerifiedAnswer: true
  },
  {
    id: "working-life-07",
    lectureId: "working-life",
    lectureTitle: "Working Life",
    slide: "Slide 3–5 — Match the words to definitions",
    type: "multiple-choice",
    question: "Match the definition to the word from the list:\n7- predictable, the same every day:…..",
    options: ["worthwhile", "dull", "demanding", "challenging", "Fun", "glamorous", "routine", "depressing", "varied", "stressful", "rewarding"],
    correctAnswer: "routine",
    explanation: "Word list: Fun – varied – challenging – routine – depressing – stressful – glamorous – worthwhile – rewarding – dull – demanding",
    hasVerifiedAnswer: true
  },
  {
    id: "working-life-08",
    lectureId: "working-life",
    lectureTitle: "Working Life",
    slide: "Slide 3–5 — Match the words to definitions",
    type: "multiple-choice",
    question: "Match the definition to the word from the list:\n8-makes us feel unhappy:…..",
    options: ["worthwhile", "dull", "demanding", "challenging", "Fun", "glamorous", "routine", "depressing", "varied", "stressful", "rewarding"],
    correctAnswer: "depressing",
    explanation: "Word list: Fun – varied – challenging – routine – depressing – stressful – glamorous – worthwhile – rewarding – dull – demanding",
    hasVerifiedAnswer: true
  },
  {
    id: "working-life-09",
    lectureId: "working-life",
    lectureTitle: "Working Life",
    slide: "Slide 3–5 — Match the words to definitions",
    type: "multiple-choice",
    question: "Match the definition to the word from the list:\n9-Different not always the same:…..",
    options: ["worthwhile", "dull", "demanding", "challenging", "Fun", "glamorous", "routine", "depressing", "varied", "stressful", "rewarding"],
    correctAnswer: "varied",
    explanation: "Word list: Fun – varied – challenging – routine – depressing – stressful – glamorous – worthwhile – rewarding – dull – demanding",
    hasVerifiedAnswer: true
  },
  {
    id: "working-life-10",
    lectureId: "working-life",
    lectureTitle: "Working Life",
    slide: "Slide 3–5 — Match the words to definitions",
    type: "multiple-choice",
    question: "Match the definition to the word from the list:\n10-makes us feel worried and anxious:…..",
    options: ["worthwhile", "dull", "demanding", "challenging", "Fun", "glamorous", "routine", "depressing", "varied", "stressful", "rewarding"],
    correctAnswer: "stressful",
    explanation: "Word list: Fun – varied – challenging – routine – depressing – stressful – glamorous – worthwhile – rewarding – dull – demanding",
    hasVerifiedAnswer: true
  },
  {
    id: "working-life-11",
    lectureId: "working-life",
    lectureTitle: "Working Life",
    slide: "Slide 3–5 — Match the words to definitions",
    type: "multiple-choice",
    question: "Match the definition to the word from the list:\n11-makes us feel good:…..",
    options: ["worthwhile", "dull", "demanding", "challenging", "Fun", "glamorous", "routine", "depressing", "varied", "stressful", "rewarding"],
    correctAnswer: "rewarding",
    explanation: "Word list: Fun – varied – challenging – routine – depressing – stressful – glamorous – worthwhile – rewarding – dull – demanding",
    hasVerifiedAnswer: true
  },

  // ==========================================
  // LECTURE 05: WRITING A CV
  // ==========================================
  {
    id: "cv-01",
    lectureId: "writing-a-cv",
    lectureTitle: "Writing a CV",
    slide: "Slide 2 / 3 — Question 3",
    type: "matching",
    question: "3] Read the CV. Match section headings a-f to sections 1-6 in the CV.\nHeadings: Education | Additional personal skills | Personal information | Objective | References | Work Experience",
    pairs: [
      { left: "Section 1", right: "d (Objective)" },
      { left: "Section 2", right: "c (Personal information)" },
      { left: "Section 3", right: "a (Education)" },
      { left: "Section 4", right: "f (Work Experience)" },
      { left: "Section 5", right: "b (Additional personal skills)" },
      { left: "Section 6", right: "e (References)" }
    ],
    correctAnswer: "1/d • 2/c • 3/a • 4/f • 5/b • 6/e",
    explanation: "Slide answer: 1/d • 2/c • 3/a • 4/f • 5/b • 6/e",
    hasVerifiedAnswer: true
  },
  {
    id: "cv-02",
    lectureId: "writing-a-cv",
    lectureTitle: "Writing a CV",
    slide: "Slide 4 — Question 4",
    type: "open-response",
    question: "4] 1. Do you think the sections are in the correct order? Why/Why not?",
    options: null,
    correctAnswer: "Some people might prefer to put their work experience before their education — this would also be acceptable and would most likely depend on what is more relevant for the job the person is applying for — the more relevant information should come first.",
    explanation: "Answer from slide:\nSome people might prefer to put their work experience before their education — this would also be acceptable and would most likely depend on what is more relevant for the job the person is applying for — the more relevant information should come first.",
    hasVerifiedAnswer: true
  },
  {
    id: "cv-03",
    lectureId: "writing-a-cv",
    lectureTitle: "Writing a CV",
    slide: "Slide 4 — Question 4",
    type: "open-response",
    question: "4] 2. What else might you include?",
    options: null,
    correctAnswer: "You could include interests and hobbies as well.",
    explanation: "Answer from slide:\nYou could include interests and hobbies as well.",
    hasVerifiedAnswer: true
  },
  {
    id: "cv-04",
    lectureId: "writing-a-cv",
    lectureTitle: "Writing a CV",
    slide: "Slide 5–7 — Question 5 (CV advice)",
    type: "choose",
    question: "CV Advice 1: Include all of your employment history, even summer jobs or part-time jobs. Do you agree with this statement?",
    options: [
      "Agree",
      "Disagree"
    ],
    correctAnswer: "Disagree",
    explanation: "Answer: Disagree. To help save space, part-time and temporary jobs are probably the first thing that can be left out, unless they are particularly relevant.",
    hasVerifiedAnswer: true
  },
  {
    id: "cv-05",
    lectureId: "writing-a-cv",
    lectureTitle: "Writing a CV",
    slide: "Slide 5–7 — Question 5 (CV advice)",
    type: "choose",
    question: "CV Advice 2: List all of your qualifications. Do you agree with this statement?",
    options: [
      "Agree",
      "Disagree"
    ],
    correctAnswer: "Disagree",
    explanation: "Answer: Disagree. If a qualification supersedes another, then the less important could be left out. e.g. Scoring in an IELTS test supersedes attending its preparation course.",
    hasVerifiedAnswer: true
  },
  {
    id: "cv-06",
    lectureId: "writing-a-cv",
    lectureTitle: "Writing a CV",
    slide: "Slide 5–7 — Question 5 (CV advice)",
    type: "choose",
    question: "CV Advice 3: Don't be afraid to exaggerate your achievements. Do you agree with this statement?",
    options: [
      "Agree",
      "Disagree"
    ],
    correctAnswer: "Disagree",
    explanation: "Answer: Disagree. It is recommended not to do so.",
    hasVerifiedAnswer: true
  },
  {
    id: "cv-07",
    lectureId: "writing-a-cv",
    lectureTitle: "Writing a CV",
    slide: "Slide 5–7 — Question 5 (CV advice)",
    type: "choose",
    question: "CV Advice 4: Keep it short, easy to read, and attractive. Do you agree with this statement?",
    options: [
      "Agree",
      "Disagree"
    ],
    correctAnswer: "Agree",
    explanation: "Answer: Agree. Remember that the employer will probably receive hundreds if not thousands of CVs. They will not have time to read through page after page, so it's a good idea to keep it short, clear and easy to follow",
    hasVerifiedAnswer: true
  },
  {
    id: "cv-08",
    lectureId: "writing-a-cv",
    lectureTitle: "Writing a CV",
    slide: "Slide 5–7 — Question 5 (CV advice)",
    type: "choose",
    question: "CV Advice 5: Keep everything in chronological order. Do you agree with this statement?",
    options: [
      "Agree",
      "Disagree (Use reversed chronological order)"
    ],
    correctAnswer: "Disagree (Use reversed chronological order)",
    acceptedAnswers: ["Disagree (Use reversed chronological order)", "Disagree", "reversed chronological order"],
    explanation: "Answer: Yes; keep it in a reversed chronological order: the most recent comes first",
    hasVerifiedAnswer: true
  },
  {
    id: "cv-09",
    lectureId: "writing-a-cv",
    lectureTitle: "Writing a CV",
    slide: "Slide 5–7 — Question 5 (CV advice)",
    type: "choose",
    question: "CV Advice 6: Try to keep it all on one sheet of paper. Do you agree with this statement?",
    options: [
      "Agree",
      "Disagree"
    ],
    correctAnswer: "Disagree",
    explanation: "Answer: Disagree. No specific number of pages",
    hasVerifiedAnswer: true
  },
  {
    id: "cv-10",
    lectureId: "writing-a-cv",
    lectureTitle: "Writing a CV",
    slide: "Slide 5–7 — Question 5 (CV advice)",
    type: "choose",
    question: "CV Advice 7: Make sure you put the heading CV or Curriculum Vitae at the top. Do you agree with this statement?",
    options: [
      "Agree",
      "Disagree"
    ],
    correctAnswer: "Disagree",
    explanation: "Answer: Disagree. There's no need to do this",
    hasVerifiedAnswer: true
  },
  {
    id: "cv-11",
    lectureId: "writing-a-cv",
    lectureTitle: "Writing a CV",
    slide: "Slide 5–7 — Question 5 (CV advice)",
    type: "choose",
    question: "CV Advice 8: Have different CVs for different types of jobs. Do you agree with this statement?",
    options: [
      "Agree",
      "Disagree"
    ],
    correctAnswer: "Agree",
    explanation: "Answer: Agree. This is a very good idea if you are applying for varied jobs",
    hasVerifiedAnswer: true
  },
  {
    id: "cv-12",
    lectureId: "writing-a-cv",
    lectureTitle: "Writing a CV",
    slide: "Slide 5–7 — Question 5 (CV advice)",
    type: "choose",
    question: "CV Advice 9: Include a photograph. Do you agree with this statement?",
    options: [
      "Agree",
      "Disagree"
    ],
    correctAnswer: "Disagree",
    explanation: "Answer: Disagree. In the UK this is generally not necessary, unless the job you are applying for specifically asks for it",
    hasVerifiedAnswer: true
  }
];


// ==========================================
// NEW: MID-TERM EXAMS DATA (60 QUESTIONS)
// ==========================================
const MIDTERM_EXAMS_DATA = [
  {
    "id": "midterm-exam-1",
    "title": "Mid-Term Exam 1",
    "badge": "Exam 1",
    "shortDesc": "Official Mid-Term Exam 1 (Time: 1 hour) • 10 True/False & 10 MCQs with verified answer key.",
    "icon": "file-check",
    "questionCount": 20
  },
  {
    "id": "midterm-exam-2",
    "title": "Mid-Term Exam 2",
    "badge": "Exam 2",
    "shortDesc": "Official Mid-Term Exam 2 (Time: 1 hour) • 10 True/False & 10 MCQs with verified answer key.",
    "icon": "file-check",
    "questionCount": 20
  },
  {
    "id": "midterm-exam-3",
    "title": "Mid-Term Exam 3",
    "badge": "Exam 3",
    "shortDesc": "Official Mid-Term Exam 3 (Time: 1 hour) • 10 True/False & 10 MCQs with verified answer key.",
    "icon": "file-check",
    "questionCount": 20
  }
];

const MIDTERM_QUESTIONS_DATA = [
  {
    "id": "mte1-a-01",
    "lectureId": "midterm-exam-1",
    "lectureTitle": "Mid-Term Exam 1",
    "slide": "Mid-Term Exam 1 — Part A: True/False",
    "type": "true-false",
    "question": "1. The collocation \"Catch up\" means to get back to the original schedule.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "True",
    "explanation": "Verified Answer Key: True",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte1-a-02",
    "lectureId": "midterm-exam-1",
    "lectureTitle": "Mid-Term Exam 1",
    "slide": "Mid-Term Exam 1 — Part A: True/False",
    "type": "true-false",
    "question": "2. Syntactic ambiguity occurs when one word has multiple meanings.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "False",
    "explanation": "Verified Answer Key: False",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte1-a-03",
    "lectureId": "midterm-exam-1",
    "lectureTitle": "Mid-Term Exam 1",
    "slide": "Mid-Term Exam 1 — Part A: True/False",
    "type": "true-false",
    "question": "3. The adjective \"Worthwhile\" means a good thing to do.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "True",
    "explanation": "Verified Answer Key: True",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte1-a-04",
    "lectureId": "midterm-exam-1",
    "lectureTitle": "Mid-Term Exam 1",
    "slide": "Mid-Term Exam 1 — Part A: True/False",
    "type": "true-false",
    "question": "4. The cultural expectations of the audience are of no particular interest to the speaker.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "False",
    "explanation": "Verified Answer Key: False",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte1-a-05",
    "lectureId": "midterm-exam-1",
    "lectureTitle": "Mid-Term Exam 1",
    "slide": "Mid-Term Exam 1 — Part A: True/False",
    "type": "true-false",
    "question": "5. Machine learning includes many techniques such as user interaction and context analysis.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "True",
    "explanation": "Verified Answer Key: True",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte1-a-06",
    "lectureId": "midterm-exam-1",
    "lectureTitle": "Mid-Term Exam 1",
    "slide": "Mid-Term Exam 1 — Part A: True/False",
    "type": "true-false",
    "question": "6. The word \"Actually\" is used as a polite way to contradict someone, and it means at the moment or right now.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "False",
    "explanation": "Verified Answer Key: False",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte1-a-07",
    "lectureId": "midterm-exam-1",
    "lectureTitle": "Mid-Term Exam 1",
    "slide": "Mid-Term Exam 1 — Part A: True/False",
    "type": "true-false",
    "question": "7. It is advisable to answer the questions of the audience in a presentation.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "True",
    "explanation": "Verified Answer Key: True",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte1-a-08",
    "lectureId": "midterm-exam-1",
    "lectureTitle": "Mid-Term Exam 1",
    "slide": "Mid-Term Exam 1 — Part A: True/False",
    "type": "true-false",
    "question": "8. Covering letter is used in the UK, while cover letter is used in the USA.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "True",
    "explanation": "Verified Answer Key: True",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte1-a-09",
    "lectureId": "midterm-exam-1",
    "lectureTitle": "Mid-Term Exam 1",
    "slide": "Mid-Term Exam 1 — Part A: True/False",
    "type": "true-false",
    "question": "9. If you learn many collocations, your English will sound more unusual and unnatural.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "False",
    "explanation": "Verified Answer Key: False",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte1-a-10",
    "lectureId": "midterm-exam-1",
    "lectureTitle": "Mid-Term Exam 1",
    "slide": "Mid-Term Exam 1 — Part A: True/False",
    "type": "true-false",
    "question": "10. A company may recruit employees directly by using the services of recruitment agencies.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "True",
    "explanation": "Verified Answer Key: True",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte1-b-01",
    "lectureId": "midterm-exam-1",
    "lectureTitle": "Mid-Term Exam 1",
    "slide": "Mid-Term Exam 1 — Part B: MCQ",
    "type": "multiple-choice",
    "question": "1. He had to ........... the lesson the hard way.",
    "options": [
      "a. do",
      "b. teach",
      "c. learn",
      "d. study"
    ],
    "correctAnswer": "c. learn",
    "explanation": "Verified Answer Key: c. learn",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte1-b-02",
    "lectureId": "midterm-exam-1",
    "lectureTitle": "Mid-Term Exam 1",
    "slide": "Mid-Term Exam 1 — Part B: MCQ",
    "type": "multiple-choice",
    "question": "2. Concerning your voice in a presentation, you should speak in ...........",
    "options": [
      "a. the same tone",
      "b. a monotone",
      "c. formal tone",
      "d. natural tone"
    ],
    "correctAnswer": "d. natural tone",
    "explanation": "Verified Answer Key: d. natural tone",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte1-b-03",
    "lectureId": "midterm-exam-1",
    "lectureTitle": "Mid-Term Exam 1",
    "slide": "Mid-Term Exam 1 — Part B: MCQ",
    "type": "multiple-choice",
    "question": "3. I think that ........... everything ........... our mid-range model.",
    "options": [
      "a. covers – on",
      "b. covers up – up",
      "c. covers on – up",
      "d. covers – to"
    ],
    "correctAnswer": "a. covers – on",
    "explanation": "Verified Answer Key: a. covers – on",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte1-b-04",
    "lectureId": "midterm-exam-1",
    "lectureTitle": "Mid-Term Exam 1",
    "slide": "Mid-Term Exam 1 — Part B: MCQ",
    "type": "multiple-choice",
    "question": "4. Humans use ........... and context to understand ambiguous sentences.",
    "options": [
      "a. AI",
      "b. Common sense",
      "c. Machine learning",
      "d. None"
    ],
    "correctAnswer": "b. Common sense",
    "explanation": "Verified Answer Key: b. Common sense",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte1-b-05",
    "lectureId": "midterm-exam-1",
    "lectureTitle": "Mid-Term Exam 1",
    "slide": "Mid-Term Exam 1 — Part B: MCQ",
    "type": "multiple-choice",
    "question": "5. When \"She\" has more than one reference, it is ........... ambiguity.",
    "options": [
      "a. Syntactic",
      "b. Lexical",
      "c. Referential",
      "d. Both a & b"
    ],
    "correctAnswer": "c. Referential",
    "explanation": "Verified Answer Key: c. Referential",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte1-b-06",
    "lectureId": "midterm-exam-1",
    "lectureTitle": "Mid-Term Exam 1",
    "slide": "Mid-Term Exam 1 — Part B: MCQ",
    "type": "multiple-choice",
    "question": "6. An astronaut's job is highly ..........., it needs all his effort and attention.",
    "options": [
      "a. Challenging",
      "b. Demanding",
      "c. Stressful",
      "d. All"
    ],
    "correctAnswer": "b. Demanding",
    "explanation": "Verified Answer Key: b. Demanding",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte1-b-07",
    "lectureId": "midterm-exam-1",
    "lectureTitle": "Mid-Term Exam 1",
    "slide": "Mid-Term Exam 1 — Part B: MCQ",
    "type": "multiple-choice",
    "question": "7. \"I need the mouse urgently.\" By human common sense, the word mouse in this sentence means ...........",
    "options": [
      "a. the opening in the face",
      "b. electronic device",
      "c. rat",
      "d. Both a & b"
    ],
    "correctAnswer": "b. electronic device",
    "explanation": "Verified Answer Key: b. electronic device",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte1-b-08",
    "lectureId": "midterm-exam-1",
    "lectureTitle": "Mid-Term Exam 1",
    "slide": "Mid-Term Exam 1 — Part B: MCQ",
    "type": "multiple-choice",
    "question": "8. Our team is working overtime to ........... the project's deadline.",
    "options": [
      "a. meet",
      "b. miss",
      "c. extend",
      "d. make"
    ],
    "correctAnswer": "a. meet",
    "explanation": "Verified Answer Key: a. meet",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte1-b-09",
    "lectureId": "midterm-exam-1",
    "lectureTitle": "Mid-Term Exam 1",
    "slide": "Mid-Term Exam 1 — Part B: MCQ",
    "type": "multiple-choice",
    "question": "9. .......... means makes us feel worried and anxious.",
    "options": [
      "a. Routine",
      "b. Depressing",
      "c. Stressful",
      "d. Demanding"
    ],
    "correctAnswer": "c. Stressful",
    "explanation": "Verified Answer Key: c. Stressful",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte1-b-10",
    "lectureId": "midterm-exam-1",
    "lectureTitle": "Mid-Term Exam 1",
    "slide": "Mid-Term Exam 1 — Part B: MCQ",
    "type": "multiple-choice",
    "question": "10. When preparing for a presentation you should not ...........",
    "options": [
      "a. Wait for latecomers",
      "b. Labor",
      "c. Digress",
      "d. All"
    ],
    "correctAnswer": "d. All",
    "explanation": "Verified Answer Key: d. All",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte2-a-01",
    "lectureId": "midterm-exam-2",
    "lectureTitle": "Mid-Term Exam 2",
    "slide": "Mid-Term Exam 2 — Part A: True/False",
    "type": "true-false",
    "question": "1. Ambiguity means that a word, phrase, or sentence has more than one meaning.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "True",
    "explanation": "Verified Answer Key: True",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte2-a-02",
    "lectureId": "midterm-exam-2",
    "lectureTitle": "Mid-Term Exam 2",
    "slide": "Mid-Term Exam 2 — Part A: True/False",
    "type": "true-false",
    "question": "2. \"Bank\" (financial institution / side of a river) is an example of lexical ambiguity.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "True",
    "explanation": "Verified Answer Key: True",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte2-a-03",
    "lectureId": "midterm-exam-2",
    "lectureTitle": "Mid-Term Exam 2",
    "slide": "Mid-Term Exam 2 — Part A: True/False",
    "type": "true-false",
    "question": "3. \"Visiting relatives can be annoying\" is an example of referential ambiguity.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "False",
    "explanation": "Verified Answer Key: False",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte2-a-04",
    "lectureId": "midterm-exam-2",
    "lectureTitle": "Mid-Term Exam 2",
    "slide": "Mid-Term Exam 2 — Part A: True/False",
    "type": "true-false",
    "question": "4. AI can learn the intended meaning by asking the user for clarification.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "True",
    "explanation": "Verified Answer Key: True",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte2-a-05",
    "lectureId": "midterm-exam-2",
    "lectureTitle": "Mid-Term Exam 2",
    "slide": "Mid-Term Exam 2 — Part A: True/False",
    "type": "true-false",
    "question": "5. Collocations follow strict grammar rules that explain why certain words go together.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "False",
    "explanation": "Verified Answer Key: False",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte2-a-06",
    "lectureId": "midterm-exam-2",
    "lectureTitle": "Mid-Term Exam 2",
    "slide": "Mid-Term Exam 2 — Part A: True/False",
    "type": "true-false",
    "question": "6. Collocations are still understood even when they are used in a wrong combination.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "True",
    "explanation": "Verified Answer Key: True",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte2-a-07",
    "lectureId": "midterm-exam-2",
    "lectureTitle": "Mid-Term Exam 2",
    "slide": "Mid-Term Exam 2 — Part A: True/False",
    "type": "true-false",
    "question": "7. In a presentation, you should always wait for latecomers before you start.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "False",
    "explanation": "Verified Answer Key: False",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte2-a-08",
    "lectureId": "midterm-exam-2",
    "lectureTitle": "Mid-Term Exam 2",
    "slide": "Mid-Term Exam 2 — Part A: True/False",
    "type": "true-false",
    "question": "8. Telling an anecdote or mentioning a surprising statistic can gain the audience's attention.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "True",
    "explanation": "Verified Answer Key: True",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte2-a-09",
    "lectureId": "midterm-exam-2",
    "lectureTitle": "Mid-Term Exam 2",
    "slide": "Mid-Term Exam 2 — Part A: True/False",
    "type": "true-false",
    "question": "9. In the UK, it is necessary to include a photograph in your CV.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "False",
    "explanation": "Verified Answer Key: False",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte2-a-10",
    "lectureId": "midterm-exam-2",
    "lectureTitle": "Mid-Term Exam 2",
    "slide": "Mid-Term Exam 2 — Part A: True/False",
    "type": "true-false",
    "question": "10. In a CV, the most recent job or qualification should come first.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "True",
    "explanation": "Verified Answer Key: True",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte2-b-01",
    "lectureId": "midterm-exam-2",
    "lectureTitle": "Mid-Term Exam 2",
    "slide": "Mid-Term Exam 2 — Part B: MCQ",
    "type": "multiple-choice",
    "question": "1. \"Mary told Alice that she won the prize.\" This sentence has ........... ambiguity.",
    "options": [
      "a. Lexical",
      "b. Syntactic",
      "c. Referential",
      "d. None"
    ],
    "correctAnswer": "c. Referential",
    "explanation": "Verified Answer Key: c. Referential",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte2-b-02",
    "lectureId": "midterm-exam-2",
    "lectureTitle": "Mid-Term Exam 2",
    "slide": "Mid-Term Exam 2 — Part B: MCQ",
    "type": "multiple-choice",
    "question": "2. Which is a very common collocation?",
    "options": [
      "a. fast food",
      "b. quick food",
      "c. rapid food",
      "d. swift food"
    ],
    "correctAnswer": "a. fast food",
    "explanation": "Verified Answer Key: a. fast food",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte2-b-03",
    "lectureId": "midterm-exam-2",
    "lectureTitle": "Mid-Term Exam 2",
    "slide": "Mid-Term Exam 2 — Part B: MCQ",
    "type": "multiple-choice",
    "question": "3. Finish ........... schedule = finish before the planned date.",
    "options": [
      "a. behind",
      "b. ahead of",
      "c. on with",
      "d. within"
    ],
    "correctAnswer": "b. ahead of",
    "explanation": "Verified Answer Key: b. ahead of",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte2-b-04",
    "lectureId": "midterm-exam-2",
    "lectureTitle": "Mid-Term Exam 2",
    "slide": "Mid-Term Exam 2 — Part B: MCQ",
    "type": "multiple-choice",
    "question": "4. Fall ........... schedule = make slow progress.",
    "options": [
      "a. within",
      "b. ahead of",
      "c. on",
      "d. behind"
    ],
    "correctAnswer": "d. behind",
    "explanation": "Verified Answer Key: d. behind",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte2-b-05",
    "lectureId": "midterm-exam-2",
    "lectureTitle": "Mid-Term Exam 2",
    "slide": "Mid-Term Exam 2 — Part B: MCQ",
    "type": "multiple-choice",
    "question": "5. Egyptians like ........... tea with sugar.",
    "options": [
      "a. strong",
      "b. heavy",
      "c. big",
      "d. hard"
    ],
    "correctAnswer": "a. strong",
    "explanation": "Verified Answer Key: a. strong",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte2-b-06",
    "lectureId": "midterm-exam-2",
    "lectureTitle": "Mid-Term Exam 2",
    "slide": "Mid-Term Exam 2 — Part B: MCQ",
    "type": "multiple-choice",
    "question": "6. If a speaker talks in a monotone, the audience will most likely ...........",
    "options": [
      "a. enjoy the talk",
      "b. be bored",
      "c. gain more energy",
      "d. ask more questions"
    ],
    "correctAnswer": "b. be bored",
    "explanation": "Verified Answer Key: b. be bored",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte2-b-07",
    "lectureId": "midterm-exam-2",
    "lectureTitle": "Mid-Term Exam 2",
    "slide": "Mid-Term Exam 2 — Part B: MCQ",
    "type": "multiple-choice",
    "question": "7. \"I'm digressing\" means that the speaker is ...........",
    "options": [
      "a. ending the presentation",
      "b. repeating the same point",
      "c. talking about things unrelated to the subject",
      "d. asking a question"
    ],
    "correctAnswer": "c. talking about things unrelated to the subject",
    "explanation": "Verified Answer Key: c. talking about things unrelated to the subject",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte2-b-08",
    "lectureId": "midterm-exam-2",
    "lectureTitle": "Mid-Term Exam 2",
    "slide": "Mid-Term Exam 2 — Part B: MCQ",
    "type": "multiple-choice",
    "question": "8. \"Available upon request\" usually appears in the ........... section of a CV.",
    "options": [
      "a. Objective",
      "b. Education",
      "c. Personal information",
      "d. References"
    ],
    "correctAnswer": "d. References",
    "explanation": "Verified Answer Key: d. References",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte2-b-09",
    "lectureId": "midterm-exam-2",
    "lectureTitle": "Mid-Term Exam 2",
    "slide": "Mid-Term Exam 2 — Part B: MCQ",
    "type": "multiple-choice",
    "question": "9. Stay ........... budget = spend the right amount of money.",
    "options": [
      "a. behind",
      "b. up",
      "c. within",
      "d. on with"
    ],
    "correctAnswer": "c. within",
    "explanation": "Verified Answer Key: c. within",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte2-b-10",
    "lectureId": "midterm-exam-2",
    "lectureTitle": "Mid-Term Exam 2",
    "slide": "Mid-Term Exam 2 — Part B: MCQ",
    "type": "multiple-choice",
    "question": "10. \"Of course, related ........... product specifications is the issue of performance.\"",
    "options": [
      "a. with",
      "b. to",
      "c. for",
      "d. of"
    ],
    "correctAnswer": "b. to",
    "explanation": "Verified Answer Key: b. to",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte3-a-01",
    "lectureId": "midterm-exam-3",
    "lectureTitle": "Mid-Term Exam 3",
    "slide": "Mid-Term Exam 3 — Part A: True/False",
    "type": "true-false",
    "question": "1. Referential ambiguity occurs when a pronoun has an unclear reference.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "True",
    "explanation": "Verified Answer Key: True",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte3-a-02",
    "lectureId": "midterm-exam-3",
    "lectureTitle": "Mid-Term Exam 3",
    "slide": "Mid-Term Exam 3 — Part A: True/False",
    "type": "true-false",
    "question": "2. Machine learning can decode ambiguity without any context or user interaction.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "False",
    "explanation": "Verified Answer Key: False",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte3-a-03",
    "lectureId": "midterm-exam-3",
    "lectureTitle": "Mid-Term Exam 3",
    "slide": "Mid-Term Exam 3 — Part A: True/False",
    "type": "true-false",
    "question": "3. \"Strictly forbidden\" is a correct collocation.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "True",
    "explanation": "Verified Answer Key: True",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte3-a-04",
    "lectureId": "midterm-exam-3",
    "lectureTitle": "Mid-Term Exam 3",
    "slide": "Mid-Term Exam 3 — Part A: True/False",
    "type": "true-false",
    "question": "4. \"Quick\" and \"fast\" can always replace each other in any collocation.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "False",
    "explanation": "Verified Answer Key: False",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte3-a-05",
    "lectureId": "midterm-exam-3",
    "lectureTitle": "Mid-Term Exam 3",
    "slide": "Mid-Term Exam 3 — Part A: True/False",
    "type": "true-false",
    "question": "5. It is a good idea to have different CVs for different types of jobs.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "True",
    "explanation": "Verified Answer Key: True",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte3-a-06",
    "lectureId": "midterm-exam-3",
    "lectureTitle": "Mid-Term Exam 3",
    "slide": "Mid-Term Exam 3 — Part A: True/False",
    "type": "true-false",
    "question": "6. Running over time looks good because it shows you have a lot to say.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "False",
    "explanation": "Verified Answer Key: False",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte3-a-07",
    "lectureId": "midterm-exam-3",
    "lectureTitle": "Mid-Term Exam 3",
    "slide": "Mid-Term Exam 3 — Part A: True/False",
    "type": "true-false",
    "question": "7. When using a microphone, you should not hold it too close to your mouth.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "True",
    "explanation": "Verified Answer Key: True",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte3-a-08",
    "lectureId": "midterm-exam-3",
    "lectureTitle": "Mid-Term Exam 3",
    "slide": "Mid-Term Exam 3 — Part A: True/False",
    "type": "true-false",
    "question": "8. A CV should include every summer or part-time job, even if it is irrelevant.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "False",
    "explanation": "Verified Answer Key: False",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte3-a-09",
    "lectureId": "midterm-exam-3",
    "lectureTitle": "Mid-Term Exam 3",
    "slide": "Mid-Term Exam 3 — Part A: True/False",
    "type": "true-false",
    "question": "9. The word \"light\" can mean both the opposite of heavy and the opposite of dark.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "True",
    "explanation": "Verified Answer Key: True",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte3-a-10",
    "lectureId": "midterm-exam-3",
    "lectureTitle": "Mid-Term Exam 3",
    "slide": "Mid-Term Exam 3 — Part A: True/False",
    "type": "true-false",
    "question": "10. \"Pitch black\" is a collocation that means very dark.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "True",
    "explanation": "Verified Answer Key: True",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte3-b-01",
    "lectureId": "midterm-exam-3",
    "lectureTitle": "Mid-Term Exam 3",
    "slide": "Mid-Term Exam 3 — Part B: MCQ",
    "type": "multiple-choice",
    "question": "1. \"Old men and women are happy.\" This sentence has ........... ambiguity.",
    "options": [
      "a. Referential",
      "b. Lexical",
      "c. Syntactic",
      "d. None"
    ],
    "correctAnswer": "c. Syntactic",
    "explanation": "Verified Answer Key: c. Syntactic",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte3-b-02",
    "lectureId": "midterm-exam-3",
    "lectureTitle": "Mid-Term Exam 3",
    "slide": "Mid-Term Exam 3 — Part B: MCQ",
    "type": "multiple-choice",
    "question": "2. AI examines the surrounding text to understand the meaning of \"bank\". This technique is called ...........",
    "options": [
      "a. user interaction",
      "b. cyber security",
      "c. plagiarism detecting",
      "d. context analysis"
    ],
    "correctAnswer": "d. context analysis",
    "explanation": "Verified Answer Key: d. context analysis",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte3-b-03",
    "lectureId": "midterm-exam-3",
    "lectureTitle": "Mid-Term Exam 3",
    "slide": "Mid-Term Exam 3 — Part B: MCQ",
    "type": "multiple-choice",
    "question": "3. User: \"Where can I buy a bat?\" AI: \"Do you mean the animal or the sports tool?\" This is an example of ...........",
    "options": [
      "a. user interaction",
      "b. context analysis",
      "c. common sense",
      "d. None"
    ],
    "correctAnswer": "a. user interaction",
    "explanation": "Verified Answer Key: a. user interaction",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte3-b-04",
    "lectureId": "midterm-exam-3",
    "lectureTitle": "Mid-Term Exam 3",
    "slide": "Mid-Term Exam 3 — Part B: MCQ",
    "type": "multiple-choice",
    "question": "4. ........... tasks = give people different responsibilities.",
    "options": [
      "a. meet",
      "b. get",
      "c. catch",
      "d. delegate"
    ],
    "correctAnswer": "d. delegate",
    "explanation": "Verified Answer Key: d. delegate",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte3-b-05",
    "lectureId": "midterm-exam-3",
    "lectureTitle": "Mid-Term Exam 3",
    "slide": "Mid-Term Exam 3 — Part B: MCQ",
    "type": "multiple-choice",
    "question": "5. ........... the deadline = finish on time.",
    "options": [
      "a. meet",
      "b. fall",
      "c. stay",
      "d. get"
    ],
    "correctAnswer": "a. meet",
    "explanation": "Verified Answer Key: a. meet",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte3-b-06",
    "lectureId": "midterm-exam-3",
    "lectureTitle": "Mid-Term Exam 3",
    "slide": "Mid-Term Exam 3 — Part B: MCQ",
    "type": "multiple-choice",
    "question": "6. Don't ........... a particular point, i.e. don't spend too long on it.",
    "options": [
      "a. project",
      "b. vary",
      "c. labor",
      "d. check"
    ],
    "correctAnswer": "c. labor",
    "explanation": "Verified Answer Key: c. labor",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte3-b-07",
    "lectureId": "midterm-exam-3",
    "lectureTitle": "Mid-Term Exam 3",
    "slide": "Mid-Term Exam 3 — Part B: MCQ",
    "type": "multiple-choice",
    "question": "7. \"Project your voice\" means ...........",
    "options": [
      "a. shout",
      "b. speak loudly enough to be heard at the back without shouting",
      "c. whisper",
      "d. speak on the same level all the time"
    ],
    "correctAnswer": "b. speak loudly enough to be heard at the back without shouting",
    "explanation": "Verified Answer Key: b. speak loudly enough to be heard at the back without shouting",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte3-b-08",
    "lectureId": "midterm-exam-3",
    "lectureTitle": "Mid-Term Exam 3",
    "slide": "Mid-Term Exam 3 — Part B: MCQ",
    "type": "multiple-choice",
    "question": "8. \"Time is moving on, so let's ........... the third area.\"",
    "options": [
      "a. turn up",
      "b. turn to",
      "c. turning",
      "d. turn on"
    ],
    "correctAnswer": "b. turn to",
    "explanation": "Verified Answer Key: b. turn to",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte3-b-09",
    "lectureId": "midterm-exam-3",
    "lectureTitle": "Mid-Term Exam 3",
    "slide": "Mid-Term Exam 3 — Part B: MCQ",
    "type": "multiple-choice",
    "question": "9. Languages spoken, computer skills, and a driving licence belong in the ........... section of a CV.",
    "options": [
      "a. Objective",
      "b. References",
      "c. Additional personal skills",
      "d. Education"
    ],
    "correctAnswer": "c. Additional personal skills",
    "explanation": "Verified Answer Key: c. Additional personal skills",
    "hasVerifiedAnswer": true
  },
  {
    "id": "mte3-b-10",
    "lectureId": "midterm-exam-3",
    "lectureTitle": "Mid-Term Exam 3",
    "slide": "Mid-Term Exam 3 — Part B: MCQ",
    "type": "multiple-choice",
    "question": "10. \"Experienced and ambitious business professional seeking a challenging new role\" is the ........... of a CV.",
    "options": [
      "a. References",
      "b. Education",
      "c. Work experience",
      "d. Objective"
    ],
    "correctAnswer": "d. Objective",
    "explanation": "Verified Answer Key: d. Objective",
    "hasVerifiedAnswer": true
  }
];


// Append Mid-Term Questions to the master question bank
MIDTERM_QUESTIONS_DATA.forEach(q => QUESTIONS_DATA.push(q));


// ==========================================
// NEW: AFTER MID EXAM LECTURES (68 QUESTIONS)
// ==========================================
const AFTER_MID_LECTURES_DATA = [
  {
    "id": "ai-recruiter",
    "title": "How to Deal with an AI Recruiter?",
    "category": "Reading",
    "badge": "PDF 01",
    "shortDesc": "Understanding AI recruiters, Dos & Don'ts, keyword & metric optimization, and model interview responses.",
    "pdfCount": 8,
    "expCount": 10
  },
  {
    "id": "job-interviewing",
    "title": "Job Interviewing",
    "category": "Communication Skills",
    "badge": "PDF 02",
    "shortDesc": "5 interview types, preparation, dress code, timing, rapport, body language, tough/money/boss questions, and Assignment 1.",
    "pdfCount": 40,
    "expCount": 10
  }
];

const AFTER_MID_QUESTIONS_DATA = [
  {
    "id": "ai-rec-pdf-01",
    "lectureId": "ai-recruiter",
    "lectureTitle": "How to Deal with an AI Recruiter?",
    "slide": "PDF Exercises — Q1",
    "sourceOrigin": "pdf",
    "type": "multiple-choice",
    "question": "1. Please introduce yourself.",
    "options": [
      "a) “Hi, I’m fun, creative, and I love social media.”",
      "b) “I am a digital marketing specialist with five years of experience in campaign management, content creation, and analytics.”",
      "c) “I’ve used Instagram a lot for my personal account, so I know what people like.”"
    ],
    "correctAnswer": "b) “I am a digital marketing specialist with five years of experience in campaign management, content creation, and analytics.”",
    "explanation": "Uses specific keywords (“campaign management,” “analytics”) and avoids vague adjectives.",
    "hasVerifiedAnswer": true
  },
  {
    "id": "ai-rec-pdf-02",
    "lectureId": "ai-recruiter",
    "lectureTitle": "How to Deal with an AI Recruiter?",
    "slide": "PDF Exercises — Q2",
    "sourceOrigin": "pdf",
    "type": "multiple-choice",
    "question": "2. Why are you interested in this position?",
    "options": [
      "a) “Because I like social media and I think this job looks fun.”",
      "b) “I want to join your company because I admire your innovative digital campaigns and I can apply my skills in influencer outreach and paid advertising.”",
      "c) “I need a job and this one pays well.”"
    ],
    "correctAnswer": "b) “I want to join your company because I admire your innovative digital campaigns and I can apply my skills in influencer outreach and paid advertising.”",
    "explanation": "Links personal skills directly to company goals and uses industry keywords.",
    "hasVerifiedAnswer": true
  },
  {
    "id": "ai-rec-pdf-03",
    "lectureId": "ai-recruiter",
    "lectureTitle": "How to Deal with an AI Recruiter?",
    "slide": "PDF Exercises — Q3",
    "sourceOrigin": "pdf",
    "type": "multiple-choice",
    "question": "3. Which motivation statement is least likely to pass AI screening?",
    "options": [
      "a) “I admire your strong online presence and believe I can contribute by applying my skills in paid advertising and content strategy.”",
      "b) “I think this job would be fun because I enjoy social media and I use it every day.”",
      "c) “I want to join your company to help expand its reach through analytics-driven campaigns and targeted audience growth.”"
    ],
    "correctAnswer": "b) “I think this job would be fun because I enjoy social media and I use it every day.”",
    "explanation": "Sounds casual and lacks job-specific keywords or professional value.",
    "hasVerifiedAnswer": true
  },
  {
    "id": "ai-rec-pdf-04",
    "lectureId": "ai-recruiter",
    "lectureTitle": "How to Deal with an AI Recruiter?",
    "slide": "PDF Exercises — Q4",
    "sourceOrigin": "pdf",
    "type": "multiple-choice",
    "question": "4. Which campaign description is most AI-friendly?",
    "options": [
      "a) “I managed Instagram and LinkedIn ads, increased engagement by 30%, and added 2,000 new followers in three months.”",
      "b) “I ran several campaigns, and people seemed to really like the posts.”",
      "c) “I improved social media for my company by trying new things and adjusting when necessary.”"
    ],
    "correctAnswer": "a) “I managed Instagram and LinkedIn ads, increased engagement by 30%, and added 2,000 new followers in three months.”",
    "explanation": "Hits the sweet spot: keywords + metrics (30%, 2,000 followers, 3 months) + clarity.",
    "hasVerifiedAnswer": true
  },
  {
    "id": "ai-rec-pdf-05",
    "lectureId": "ai-recruiter",
    "lectureTitle": "How to Deal with an AI Recruiter?",
    "slide": "PDF Exercises — Q5",
    "sourceOrigin": "pdf",
    "type": "multiple-choice",
    "question": "5. Which statement about success measurement might confuse AI?",
    "options": [
      "a) “I measure success using KPIs such as ROI, click-through rate, and engagement.”",
      "b) “When people comment positively and my manager says it’s good, I know it worked.”",
      "c) “I use data to track impressions, conversions, and audience growth over time.”"
    ],
    "correctAnswer": "b) “When people comment positively and my manager says it’s good, I know it worked.”",
    "explanation": "Lacks specifics and measurable outcomes (KPIs / metrics).",
    "hasVerifiedAnswer": true
  },
  {
    "id": "ai-rec-pdf-06",
    "lectureId": "ai-recruiter",
    "lectureTitle": "How to Deal with an AI Recruiter?",
    "slide": "PDF Exercises — Q6",
    "sourceOrigin": "pdf",
    "type": "multiple-choice",
    "question": "6. Which problem-solving answer would likely be rejected by AI?",
    "options": [
      "a) “We had low engagement on LinkedIn. I solved it by adjusting posting times and creating thought-leadership articles, which doubled engagement.”",
      "b) “One-time, social media was tough, but I stayed motivated and kept posting until it got better.”",
      "c) “We faced low interaction. I used audience analysis and targeted content, improving the click-through rate by 25%.”"
    ],
    "correctAnswer": "b) “One-time, social media was tough, but I stayed motivated and kept posting until it got better.”",
    "explanation": "Avoids technical terms and relies on subjective feedback, which AI may not recognize.",
    "hasVerifiedAnswer": true
  },
  {
    "id": "ai-rec-pdf-07",
    "lectureId": "ai-recruiter",
    "lectureTitle": "How to Deal with an AI Recruiter?",
    "slide": "PDF Exercises — Q7",
    "sourceOrigin": "pdf",
    "type": "multiple-choice",
    "question": "7. Which tool answer is most precise?",
    "options": [
      "a) “I usually post directly from my phone, but I can learn new tools if necessary.”",
      "b) “I use Canva for design, Hootsuite for scheduling, and Google Analytics for tracking performance.”",
      "c) “I don’t really rely on tools because I’m creative enough to post without them.”"
    ],
    "correctAnswer": "b) “I use Canva for design, Hootsuite for scheduling, and Google Analytics for tracking performance.”",
    "explanation": "Lists recognized industry tools that AI systems look for in applications.",
    "hasVerifiedAnswer": true
  },
  {
    "id": "ai-rec-pdf-08",
    "lectureId": "ai-recruiter",
    "lectureTitle": "How to Deal with an AI Recruiter?",
    "slide": "PDF Exercises — Q8",
    "sourceOrigin": "pdf",
    "type": "multiple-choice",
    "question": "8. Which final statement is most persuasive for AI screening?",
    "options": [
      "a) “Because I need this job and I’ll work harder than anyone else.”",
      "b) “Because I combine creativity with data-driven strategy, increasing engagement by 30% in my last role.”",
      "c) “Because I am passionate about social media and I’ve always been good at it.”"
    ],
    "correctAnswer": "b) “Because I combine creativity with data-driven strategy, increasing engagement by 30% in my last role.”",
    "explanation": "Combines keywords (creativity, data-driven strategy, engagement) and measurable achievement (30%).",
    "hasVerifiedAnswer": true
  },
  {
    "id": "ai-rec-exp-01",
    "lectureId": "ai-recruiter",
    "lectureTitle": "How to Deal with an AI Recruiter?",
    "slide": "From Explanation — Page 1",
    "sourceOrigin": "explanation",
    "type": "true-false",
    "question": "Unlike a human recruiter, an AI recruiter follows strict rules & algorithms and is not influenced by emotions.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "True",
    "explanation": "From Page 1: AI follows strict rules & algorithms and is not influenced by emotions.",
    "hasVerifiedAnswer": true
  },
  {
    "id": "ai-rec-exp-02",
    "lectureId": "ai-recruiter",
    "lectureTitle": "How to Deal with an AI Recruiter?",
    "slide": "From Explanation — Page 1",
    "sourceOrigin": "explanation",
    "type": "true-false",
    "question": "AI recruiters can easily understand subtle explanations, humor, and long personal stories.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "False",
    "explanation": "From Page 1: It cannot understand subtle explanations or personal stories, and you should not use humor.",
    "hasVerifiedAnswer": true
  },
  {
    "id": "ai-rec-exp-03",
    "lectureId": "ai-recruiter",
    "lectureTitle": "How to Deal with an AI Recruiter?",
    "slide": "From Explanation — Page 1–2",
    "sourceOrigin": "explanation",
    "type": "true-false",
    "question": "Even if the AI seems robotic, your answers are recorded and reviewed later by a human manager, so you must stay professional.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "True",
    "explanation": "From Page 1 (Dos #4): Stay professional. Your answers are recorded & reviewed later by a human manager.",
    "hasVerifiedAnswer": true
  },
  {
    "id": "ai-rec-exp-04",
    "lectureId": "ai-recruiter",
    "lectureTitle": "How to Deal with an AI Recruiter?",
    "slide": "From Explanation — Page 2",
    "sourceOrigin": "explanation",
    "type": "multiple-choice",
    "question": "According to the lesson, the best answers in an AI interview hit the sweet spot of:",
    "options": [
      "a) Humor + personal stories + length",
      "b) Keywords + metrics (numbers) + clarity",
      "c) Slang + idioms + complex sentences",
      "d) Vague adjectives + enthusiasm + casual tone"
    ],
    "correctAnswer": "b) Keywords + metrics (numbers) + clarity",
    "explanation": "From Page 2: 'The best answers hit the sweet spot: keywords + metrics (numbers) + clarity'.",
    "hasVerifiedAnswer": true
  },
  {
    "id": "ai-rec-exp-05",
    "lectureId": "ai-recruiter",
    "lectureTitle": "How to Deal with an AI Recruiter?",
    "slide": "From Explanation — Page 1 (Dos #2)",
    "sourceOrigin": "explanation",
    "type": "multiple-choice",
    "question": "If a job description asks for “project management,” what should you do for an AI recruiter?",
    "options": [
      "a) Avoid using that phrase so you don't sound repetitive",
      "b) Make sure the exact term “project management” appears in your résumé or answers",
      "c) Replace it with a long vague story about planning",
      "d) Use slang or idioms instead"
    ],
    "correctAnswer": "b) Make sure the exact term “project management” appears in your résumé or answers",
    "explanation": "From Page 1 (Dos #2): Match keywords — make sure the exact term appears in your résumé or answers.",
    "hasVerifiedAnswer": true
  },
  {
    "id": "ai-rec-exp-06",
    "lectureId": "ai-recruiter",
    "lectureTitle": "How to Deal with an AI Recruiter?",
    "slide": "From Explanation — Page 1–2 (Don'ts)",
    "sourceOrigin": "explanation",
    "type": "multiple-choice",
    "question": "Which of the following is listed under 'Don'ts' when preparing for an AI interview?",
    "options": [
      "a) Use clear & simple language",
      "b) Practice with simulations on online platforms",
      "c) Use slang, idioms, humor, or long complex sentences",
      "d) Provide specific examples, metrics, results & tools"
    ],
    "correctAnswer": "c) Use slang, idioms, humor, or long complex sentences",
    "explanation": "From Page 1 (Don'ts): Don't use slang, idioms, long complex sentences, humor, or be vague/subjective.",
    "hasVerifiedAnswer": true
  },
  {
    "id": "ai-rec-exp-07",
    "lectureId": "ai-recruiter",
    "lectureTitle": "How to Deal with an AI Recruiter?",
    "slide": "From Explanation — Important Vocabulary",
    "sourceOrigin": "explanation",
    "type": "multiple-choice",
    "question": "In the Important Vocabulary table, what does 'Algorithm' mean?",
    "options": [
      "a) An automated system that screens candidates",
      "b) Set of rules a computer follows",
      "c) An important word that triggers AI recognition",
      "d) Quantitative measures of business numbers"
    ],
    "correctAnswer": "b) Set of rules a computer follows",
    "explanation": "Vocabulary table (Page 4): Algorithm = set of rules a computer follows.",
    "hasVerifiedAnswer": true
  },
  {
    "id": "ai-rec-exp-08",
    "lectureId": "ai-recruiter",
    "lectureTitle": "How to Deal with an AI Recruiter?",
    "slide": "From Explanation — Important Vocabulary",
    "sourceOrigin": "explanation",
    "type": "multiple-choice",
    "question": "In the Important Vocabulary table, what does 'Metrics' mean?",
    "options": [
      "a) Unclear or indirect explanations",
      "b) Set of rules a computer follows",
      "c) Quantitative measures that show important information about your business numbers, data, profit margin, cost, etc.",
      "d) Informal idioms used in interviews"
    ],
    "correctAnswer": "c) Quantitative measures that show important information about your business numbers, data, profit margin, cost, etc.",
    "explanation": "Vocabulary table (Page 4): Metrics = quantitative measures that show important information about your business numbers...",
    "hasVerifiedAnswer": true
  },
  {
    "id": "ai-rec-exp-09",
    "lectureId": "ai-recruiter",
    "lectureTitle": "How to Deal with an AI Recruiter?",
    "slide": "From Explanation — Important Vocabulary",
    "sourceOrigin": "explanation",
    "type": "multiple-choice",
    "question": "In the Important Vocabulary table, what does 'Subtle' mean?",
    "options": [
      "a) Clear and direct",
      "b) Unclear",
      "c) Automated",
      "d) Measurable"
    ],
    "correctAnswer": "b) Unclear",
    "explanation": "Vocabulary table (Page 4): Subtle = unclear.",
    "hasVerifiedAnswer": true
  },
  {
    "id": "ai-rec-exp-10",
    "lectureId": "ai-recruiter",
    "lectureTitle": "How to Deal with an AI Recruiter?",
    "slide": "From Explanation — Important Vocabulary",
    "sourceOrigin": "explanation",
    "type": "multiple-choice",
    "question": "In the Important Vocabulary table, what is a 'Keyword'?",
    "options": [
      "a) An automated system that screens candidates",
      "b) An important word that triggers AI recognition",
      "c) A personal story about teamwork",
      "d) A casual phrase used on social media"
    ],
    "correctAnswer": "b) An important word that triggers AI recognition",
    "explanation": "Vocabulary table (Page 4): Keyword = important word that triggers AI recognition.",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-pdf-01",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Questions — Page 8 (Q1)",
    "sourceOrigin": "pdf",
    "type": "multiple-choice",
    "question": "1-What should you NOT do to prepare for an interview?",
    "options": [
      "A. Research the company.",
      "B. Learn the company's concerns and problems.",
      "C. Practice top interview questions and answers.",
      "D. Memorize key answers to interview questions."
    ],
    "correctAnswer": "D. Memorize key answers to interview questions.",
    "explanation": "Answer Key (Page 11): 1. d",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-pdf-02",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Questions — Page 8 (Q2)",
    "sourceOrigin": "pdf",
    "type": "multiple-choice",
    "question": "2-Other than your responses, you need also to pay close attention to:",
    "options": [
      "a) Your body language.",
      "b) Your eye contact.",
      "c) Both a and b."
    ],
    "correctAnswer": "c) Both a and b.",
    "explanation": "Answer Key (Page 11): 2. c",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-pdf-03",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Questions — Page 8 (Q3)",
    "sourceOrigin": "pdf",
    "type": "multiple-choice",
    "question": "3-What’s the safest thing to wear to an interview?",
    "options": [
      "a) A suit.",
      "b) A collared shirt and khakis.",
      "c) A comfortable t-shirt and jeans.",
      "d) The company’s dress code"
    ],
    "correctAnswer": "d) The company’s dress code",
    "explanation": "Answer Key (Page 11): 3. d",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-pdf-04",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Questions — Page 8 (Q4)",
    "sourceOrigin": "pdf",
    "type": "multiple-choice",
    "question": "4-During the interview, where should you focus your eyes?",
    "options": [
      "a) On the interviewer's eyes.",
      "b) Somewhere around the end of the interviewer's nose.",
      "C) On the floor."
    ],
    "correctAnswer": "a) On the interviewer's eyes.",
    "explanation": "Answer Key (Page 11): 4. a",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-pdf-05",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Questions — Page 8 (Q5)",
    "sourceOrigin": "pdf",
    "type": "multiple-choice",
    "question": "5- What should you do with your hands?",
    "options": [
      "a) Fold them together in your lap.",
      "b) Wave them around expressively as you speak.",
      "c) Sit on them."
    ],
    "correctAnswer": "a) Fold them together in your lap.",
    "explanation": "Answer Key (Page 11): 5. a",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-pdf-06",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Questions — Page 8 (Q6)",
    "sourceOrigin": "pdf",
    "type": "multiple-choice",
    "question": "6-Should you smile at the interviewer?",
    "options": [
      "a) Yes, as much as possible.",
      "b) No - you want to appear serious and responsible.",
      "c) Occasionally."
    ],
    "correctAnswer": "c) Occasionally.",
    "explanation": "Answer Key (Page 11): 6. c",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-pdf-07",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Questions — Page 9 (Q7)",
    "sourceOrigin": "pdf",
    "type": "multiple-choice",
    "question": "7. A ______allows potential employers to see if you meet the minimum qualifications for the job.",
    "options": [
      "a) Screening interview",
      "b) Group interview",
      "c) Stress interview"
    ],
    "correctAnswer": "a) Screening interview",
    "explanation": "Answer Key (Page 11): 7. a",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-pdf-08",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Questions — Page 9 (Q8)",
    "sourceOrigin": "pdf",
    "type": "multiple-choice",
    "question": "8-Should you bring up pay in a job interview?",
    "options": [
      "a) Of course. It's got to come up at some point in time. Why not now?",
      "b) Its better if you don't bring it up until the interviewer mentions it."
    ],
    "correctAnswer": "b) Its better if you don't bring it up until the interviewer mentions it.",
    "explanation": "Answer Key (Page 11): 8. b",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-pdf-09",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Questions — Page 9 (Q9)",
    "sourceOrigin": "pdf",
    "type": "multiple-choice",
    "question": "9. What is the best way to greet the person interviewing you?",
    "options": [
      "a) A hug and a kiss on the cheek, just as you would greet a close relative.",
      "b) A firm handshake.",
      "c) A hesitant wave from a distance of 15 feet."
    ],
    "correctAnswer": "b) A firm handshake.",
    "explanation": "Answer Key (Page 11): 9. b",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-pdf-10",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Questions — Page 9 (Q10)",
    "sourceOrigin": "pdf",
    "type": "multiple-choice",
    "question": "10. Your job interview is scheduled for 9 a.m. What time should you arrive?",
    "options": [
      "a) 1 minute before the interview begins.",
      "b) 30 minutes before the interview begins.",
      "c) 45 minutes before the interview begins.",
      "d) 10 minutes before the interview begins."
    ],
    "correctAnswer": "d) 10 minutes before the interview begins.",
    "explanation": "Answer Key (Page 11): 10. d",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-pdf-11",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Questions — Page 9 (Q11)",
    "sourceOrigin": "pdf",
    "type": "multiple-choice",
    "question": "11. You’re asked a really difficult question. You don’t know the answer off the top of your head, so you:",
    "options": [
      "a) Answer, “That’s a tough question. I’m really not sure.”",
      "b) Say the first thing that comes to mind.",
      "c) Take a deep breath and think of an answer while paraphrasing the question."
    ],
    "correctAnswer": "c) Take a deep breath and think of an answer while paraphrasing the question.",
    "explanation": "Answer Key (Page 11): 11. c",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-pdf-12",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Questions — Page 9 (Q12)",
    "sourceOrigin": "pdf",
    "type": "multiple-choice",
    "question": "12. You’re asked what your biggest weakness is. How do you answer?",
    "options": [
      "a) “I can sometimes be disorganized. I have been trying to become more organized by creating a calendar for myself and categorizing things in folders. So far, these methods seem to be working.”",
      "b) “Honestly, I don’t really have one.”",
      "c) “I’m a perfectionist. As a result, I often work very hard, perhaps even too hard. I’m usually at the office for more hours than the average employee.”"
    ],
    "correctAnswer": "a) “I can sometimes be disorganized. I have been trying to become more organized by creating a calendar for myself and categorizing things in folders. So far, these methods seem to be working.”",
    "explanation": "Answer Key (Page 11): 12. a",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-pdf-13",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Questions — Page 10 (Q13)",
    "sourceOrigin": "pdf",
    "type": "multiple-choice",
    "question": "13. Your interviewer asks you what you think about your previous boss. You didn’t get along with your previous boss. You answer:",
    "options": [
      "a) “He was a good leader and really kept the team focused and on-task.”",
      "b) “He was alright, but we weren’t that close.”",
      "c) “We didn’t exactly get along because he made a lot of impossible demands and was constantly on the phone.”"
    ],
    "correctAnswer": "a) “He was a good leader and really kept the team focused and on-task.”",
    "explanation": "Answer Key (Page 11): 13. a",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-pdf-14",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Questions — Page 10 (Q14)",
    "sourceOrigin": "pdf",
    "type": "multiple-choice",
    "question": "14. Your interviewer asks you what your greatest strengths are. How do you respond?",
    "options": [
      "a) By listing five or ten qualities you think are your best ones.",
      "b) Give two or three strengths and concrete examples of them.",
      "c) Say all the qualities and requirements that were listed on the job description."
    ],
    "correctAnswer": "b) Give two or three strengths and concrete examples of them.",
    "explanation": "Answer Key (Page 11): 14. b",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-pdf-15",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Questions — Page 10 (Q15)",
    "sourceOrigin": "pdf",
    "type": "multiple-choice",
    "question": "15. The purpose of an interview is:",
    "options": [
      "a) To match employees with the employer that best suits them, and vice versa.",
      "b) For the job candidate to talk about his achievements.",
      "c) For the employer to test the interviewee by asking tricky questions"
    ],
    "correctAnswer": "a) To match employees with the employer that best suits them, and vice versa.",
    "explanation": "Answer Key (Page 11): 15. a",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-pdf-16",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Questions — Page 10 (Q16)",
    "sourceOrigin": "pdf",
    "type": "multiple-choice",
    "question": "16. What should you do research on before the interview?",
    "options": [
      "a) The company you’re interviewing for.",
      "b) The industry you hope to work in.",
      "c) Both a and b."
    ],
    "correctAnswer": "a) The company you’re interviewing for.",
    "explanation": "Answer Key (Page 11): 16. a",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-pdf-17",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Questions — Page 10 (Q17)",
    "sourceOrigin": "pdf",
    "type": "multiple-choice",
    "question": "17. If you’re asked to discuss your current boss, whom you dislike, you should tell the truth about him",
    "options": [
      "a. True",
      "b. False",
      "c. None of the above"
    ],
    "correctAnswer": "b. False",
    "explanation": "Answer Key (Page 11): 17. b",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-pdf-18",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Questions — Page 10 (Q18)",
    "sourceOrigin": "pdf",
    "type": "multiple-choice",
    "question": "18. Which of the following is Not one of the suggested strategies for preparing for your job interview?",
    "options": [
      "a) Conduct research on the company/industry",
      "b) Prepare answers to possible interview questions",
      "c) Plan to ask about salary and benefits at the beginning of the interview",
      "d) All of the above."
    ],
    "correctAnswer": "c) Plan to ask about salary and benefits at the beginning of the interview",
    "explanation": "Answer Key (Page 11): 18. c",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-pdf-19",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Questions — Page 11 (Q19)",
    "sourceOrigin": "pdf",
    "type": "true-false",
    "question": "19. Wear your best perfume or after-shave to the interview.",
    "options": [
      "a) True",
      "b) False"
    ],
    "correctAnswer": "b) False",
    "explanation": "Answer Key (Page 11): 19. b",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-pdf-20",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Questions — Page 11 (Q20)",
    "sourceOrigin": "pdf",
    "type": "multiple-choice",
    "question": "20. When asked about pay never give a fixed number always give a range.",
    "options": [
      "a) True",
      "b) False",
      "c) None of the above."
    ],
    "correctAnswer": "a) True",
    "explanation": "Answer Key (Page 11): 20. a",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-assign-01",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Assignment 1 — Page 12 (Q1)",
    "sourceOrigin": "pdf",
    "type": "true-false",
    "question": "1- A job interview is mainly an opportunity for the employer to talk about the company.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "False",
    "explanation": "Page 1: A job interview is your chance to show an employer what he or she will get if you're hired.",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-assign-02",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Assignment 1 — Page 12 (Q2)",
    "sourceOrigin": "pdf",
    "type": "true-false",
    "question": "2-A screening interview is usually conducted by someone from human resources.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "True",
    "explanation": "Page 1: Screening interview = an interview with someone in human resources.",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-assign-03",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Assignment 1 — Page 12 (Q3)",
    "sourceOrigin": "pdf",
    "type": "true-false",
    "question": "3- In a screening interview, the interviewer’s main goal is to test your personality.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "False",
    "explanation": "Page 1: Screening interview verifies resume info & minimum qualifications. Selection interview checks personality.",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-assign-04",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Assignment 1 — Page 12 (Q4)",
    "sourceOrigin": "pdf",
    "type": "true-false",
    "question": "4-The selection interview focuses on whether the candidate fits the company culture.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "True",
    "explanation": "Page 2: Selection interview checks if you have the personality necessary to 'fit in'.",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-assign-05",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Assignment 1 — Page 12 (Q5)",
    "sourceOrigin": "pdf",
    "type": "true-false",
    "question": "5-In a group interview, candidates are interviewed one by one in separate rooms.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "False",
    "explanation": "Page 2: A group interview is an interview with several job candidates at once.",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-assign-06",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Assignment 1 — Page 12 (Q6)",
    "sourceOrigin": "pdf",
    "type": "true-false",
    "question": "6- Group interviews help employers identify leadership and teamwork skills.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "True",
    "explanation": "Page 2: Tries to separate leaders from followers & find out if you are a 'Team player'.",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-assign-07",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Assignment 1 — Page 12 (Q7)",
    "sourceOrigin": "pdf",
    "type": "true-false",
    "question": "7-A panel interview involves being interviewed by several people at the same time.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "True",
    "explanation": "Page 2: Candidate is interviewed by several people at once.",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-assign-08",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Assignment 1 — Page 12 (Q8)",
    "sourceOrigin": "pdf",
    "type": "true-false",
    "question": "8-During a panel interview, it is best to focus your eye contact on only one interviewer.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "False",
    "explanation": "Page 2: Make eye contact with each member of the panel as you answer the questions.",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-assign-09",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Assignment 1 — Page 12 (Q9)",
    "sourceOrigin": "pdf",
    "type": "true-false",
    "question": "9- Stress interviews aim to evaluate what the candidate answers rather than how they answer.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "False",
    "explanation": "Page 3: To determine how the job candidate answers, but not what the candidate answers.",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-assign-10",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Assignment 1 — Page 12 (Q10)",
    "sourceOrigin": "pdf",
    "type": "true-false",
    "question": "10-Asking strange or rapid-fire questions is common in stress interviews.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "True",
    "explanation": "Page 3: Interviewer asks questions so quickly or asks weird questions.",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-assign-11",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Assignment 1 — Page 12 (Q11)",
    "sourceOrigin": "pdf",
    "type": "true-false",
    "question": "11-Researching the employer should be done after choosing interview clothes.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "False",
    "explanation": "Page 3 Note: Gather information about the employer BEFORE you begin to think about how you will dress.",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-assign-12",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Assignment 1 — Page 12 (Q12)",
    "sourceOrigin": "pdf",
    "type": "true-false",
    "question": "12- Rehearsing interview answers word-for-word makes you appear more confident.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "False",
    "explanation": "Page 3: Rehearse, not exactly on what you will say, but how you will say it.",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-assign-13",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Assignment 1 — Page 12 (Q13)",
    "sourceOrigin": "pdf",
    "type": "true-false",
    "question": "13- Practicing in front of a video camera can help improve body language and eye contact.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "True",
    "explanation": "Page 3: A great method is to rehearse in front of a video camera.",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-assign-14",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Assignment 1 — Page 12 (Q14)",
    "sourceOrigin": "pdf",
    "type": "true-false",
    "question": "14- It is recommended to dress more casually than the employees at the workplace.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "False",
    "explanation": "Page 4: Match your dress to employees in the workplace and probably take it up a notch.",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-assign-15",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Assignment 1 — Page 12 (Q15)",
    "sourceOrigin": "pdf",
    "type": "true-false",
    "question": "15- Heavy perfume or strong scents are advised to make a strong impression.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "False",
    "explanation": "Page 4: Perfume should be avoided as some people find certain scents offensive.",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-assign-16",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Assignment 1 — Page 12 (Q16)",
    "sourceOrigin": "pdf",
    "type": "true-false",
    "question": "16- Arriving exactly one minute before the interview is considered ideal.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "False",
    "explanation": "Page 4: Arriving 1 minute might not give you enough time to get settled; arrive at least 10 minutes early.",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-assign-17",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Assignment 1 — Page 12 (Q17)",
    "sourceOrigin": "pdf",
    "type": "true-false",
    "question": "17-Waiting for the interviewer to offer a handshake first helps avoid awkwardness.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "True",
    "explanation": "Page 5: Wait for the interviewer to offer his hand first, because nothing is as awkward as having it not returned.",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-assign-18",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Assignment 1 — Page 12 (Q18)",
    "sourceOrigin": "pdf",
    "type": "true-false",
    "question": "18- Folding your arms across your chest is a sign of open and inviting body language.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "False",
    "explanation": "Page 5: Don't fold arms across your chest. Resting hands casually in your lap is more inviting.",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-assign-19",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Assignment 1 — Page 12 (Q19)",
    "sourceOrigin": "pdf",
    "type": "true-false",
    "question": "19- Pausing briefly before answering difficult questions can improve your response.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "True",
    "explanation": "Page 5: Pause before you answer — your answers will seem less rehearsed and it gives you a chance to collect your thoughts.",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-assign-20",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "PDF Assignment 1 — Page 12 (Q20)",
    "sourceOrigin": "pdf",
    "type": "true-false",
    "question": "20- When discussing salary expectations, giving a range is better than stating one fixed number.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "True",
    "explanation": "Page 6: Always give a range, not an exact number.",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-exp-01",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "From Explanation — Page 1",
    "sourceOrigin": "explanation",
    "type": "multiple-choice",
    "question": "Which of the following is NOT one of the 5 basic types of job interviews listed in the lesson?",
    "options": [
      "a) Screening interview",
      "b) Panel interview",
      "c) Stress interview",
      "d) Exit interview"
    ],
    "correctAnswer": "d) Exit interview",
    "explanation": "The 5 basic types (Page 1) are: Screening, Selection, Group, Panel, and Stress.",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-exp-02",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "From Explanation — Page 2",
    "sourceOrigin": "explanation",
    "type": "multiple-choice",
    "question": "According to the lesson, what is the single best advice to pass a Group interview?",
    "options": [
      "a) Speak faster than other candidates",
      "b) Act naturally",
      "c) Memorize your answers word-for-word",
      "d) Ask about salary immediately"
    ],
    "correctAnswer": "b) Act naturally",
    "explanation": "Page 2 (Group interview - To pass it): 'There is nothing more to do than act naturally.'",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-exp-03",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "From Explanation — Page 2",
    "sourceOrigin": "explanation",
    "type": "multiple-choice",
    "question": "Which three actions are recommended to pass a Panel interview?",
    "options": [
      "a) Speak loudly, fold arms, focus on the senior member only",
      "b) Remain calm, establish rapport with each member, and make eye contact with each member",
      "c) Arrive 30 minutes early, wear perfume, and list 10 strengths",
      "d) Skip tough questions, give an exact salary, and criticize old bosses"
    ],
    "correctAnswer": "b) Remain calm, establish rapport with each member, and make eye contact with each member",
    "explanation": "Page 2 (Panel interview - To pass it): 1- Remain calm, 2- Establish rapport with each member, 3- Make eye contact with each member.",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-exp-04",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "From Explanation — Page 4 (Timing)",
    "sourceOrigin": "explanation",
    "type": "multiple-choice",
    "question": "What does the lesson say about arriving 30 minutes prior to the job interview?",
    "options": [
      "a) It is the minimum required time",
      "b) It is unnecessary",
      "c) It is ideal for every candidate",
      "d) It is considered late"
    ],
    "correctAnswer": "b) It is unnecessary",
    "explanation": "Page 4 (Timing): 'Arriving 30 minutes prior to the interview is unnecessary.' Arrive at least 10 minutes early.",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-exp-05",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "From Explanation — Page 5 (Rapport)",
    "sourceOrigin": "explanation",
    "type": "multiple-choice",
    "question": "When does establishing rapport with the interviewer begin?",
    "options": [
      "a) When discussing salary",
      "b) After the first tough question",
      "c) The instant you walk in the door",
      "d) At the end of the interview"
    ],
    "correctAnswer": "c) The instant you walk in the door",
    "explanation": "Page 5 (Section E): 'You must establish rapport with the person interviewing you. That begins the instant you walk in the door.'",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-exp-06",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "From Explanation — Page 5 (Answer Questions)",
    "sourceOrigin": "explanation",
    "type": "multiple-choice",
    "question": "In Section G (How to Answer questions), why should you pause before answering a question?",
    "options": [
      "a) To force the interviewer to repeat the question",
      "b) So your answers seem less rehearsed and you get a chance to collect your thoughts",
      "c) To check notes on your phone",
      "d) To shorten the interview"
    ],
    "correctAnswer": "b) So your answers seem less rehearsed and you get a chance to collect your thoughts",
    "explanation": "Page 5 (Section G): 'Your answers will seem less rehearsed and it will give you a chance to collect your thoughts.'",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-exp-07",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "From Explanation — Page 6 (Money Questions)",
    "sourceOrigin": "explanation",
    "type": "multiple-choice",
    "question": "Why should you give a salary range rather than an exact number?",
    "options": [
      "a) So the interviewer doesn't think you are prepared",
      "b) To keep from pricing yourself out of a job or seeming like a cheap commodity",
      "c) Because exact numbers are illegal in interviews",
      "d) To avoid researching what others earn"
    ],
    "correctAnswer": "b) To keep from pricing yourself out of a job or seeming like a cheap commodity",
    "explanation": "Page 6: Gives you room so the employer neither thinks they can't afford you nor thinks you are a cheap commodity.",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-exp-08",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "From Explanation — Page 7 (Strengths)",
    "sourceOrigin": "explanation",
    "type": "multiple-choice",
    "question": "Why is it important to expound on your strengths rather than simply listing them?",
    "options": [
      "a) It makes your answer concrete and memorable",
      "b) It fills up time so fewer questions are asked",
      "c) It hides your weaknesses",
      "d) It replaces the need for a résumé"
    ],
    "correctAnswer": "a) It makes your answer concrete and memorable",
    "explanation": "Page 7: 'It's important to expound on your strengths as this makes your answer concrete and memorable.'",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-exp-09",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "From Explanation — Page 4 (Dress Code)",
    "sourceOrigin": "explanation",
    "type": "true-false",
    "question": "If the workplace dress is very casual, women should wear skirts and blouses or pants and shirts.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": "True",
    "explanation": "Page 4 (Section C): 'If dress is very casual, wear pants and shirts or skirts and blouses (Women).'",
    "hasVerifiedAnswer": true
  },
  {
    "id": "job-int-exp-10",
    "lectureId": "job-interviewing",
    "lectureTitle": "Job Interviewing",
    "slide": "From Explanation — Page 7 (After the Interview)",
    "sourceOrigin": "explanation",
    "type": "multiple-choice",
    "question": "What should you do after completing a job interview (Section H)?",
    "options": [
      "a) Forget about it and never review your performance",
      "b) Learn from your experience and think through what you did well and what you could have done better",
      "c) Call HR immediately to ask for a higher salary",
      "d) Speak negatively about the panel"
    ],
    "correctAnswer": "b) Learn from your experience and think through what you did well and what you could have done better",
    "explanation": "Page 7 (Section H): Learn from your experience; think through what you did well and what you could have done better.",
    "hasVerifiedAnswer": true
  }
];

// Append After Mid Questions to the master question bank
AFTER_MID_QUESTIONS_DATA.forEach(q => QUESTIONS_DATA.push(q));

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { LECTURES_DATA, QUESTIONS_DATA };
}
