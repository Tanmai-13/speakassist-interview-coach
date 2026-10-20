import type { AnswerResult, Profile } from "./types";

export const CATEGORIES = [
  "HR Introduction",
  "Strengths and Weaknesses",
  "Internship Questions",
  "Python Questions",
  "HTML and CSS",
  "JavaScript",
  "React",
  "SQL",
  "Project Explanation",
  "Career Goals",
] as const;

export interface PracticeQuestion {
  id: string;
  category: (typeof CATEGORIES)[number];
  question: string;
  meaning: string;
  answer: string;
  answerMeaning: string;
}

// Generic, truthful sample answers. Placeholders in [brackets] must be filled with real details.
export const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  { id: "hr1", category: "HR Introduction", question: "Tell me about yourself.",
    meaning: "Mee gurinchi cheppandi — mee peru, chaduvu, skills, goal short ga cheppali.",
    answer: "My name is [your name]. I am studying [your degree] at [your college]. I have learned skills like [your main skills]. My goal is to become a [career goal], and I am looking for an opportunity to learn and grow.",
    answerMeaning: "Naa peru ___. Nenu ___ college lo ___ chaduvutunnanu. Naaku ___ skills vachu. Naa goal ___ avvadam, nerchukovadaniki opportunity kosam chustunnanu." },
  { id: "hr2", category: "HR Introduction", question: "Why should we hire you?",
    meaning: "Memu mimmalni enduku select cheyyali? Meeru company ki ela help avutaru?",
    answer: "I am eager to learn and I take my work seriously. I have basic knowledge in [your skills], and I am ready to improve quickly with guidance. I will work hard to add value to the team.",
    answerMeaning: "Naaku nerchukovalani chala interest undi, pani ni seriously chestanu. ___ lo basic knowledge undi, guidance tho fast ga improve avutanu. Team ki value add cheyyadaniki kashtapadatanu." },
  { id: "hr3", category: "HR Introduction", question: "Why do you want to join our company?",
    meaning: "Maa company lo enduku join avvalanukuntunnaru?",
    answer: "I want to join a company where I can learn real-world skills and work on meaningful projects. Your company gives freshers a chance to grow, and that matches my goals.",
    answerMeaning: "Real-world skills nerchukoni manchi projects meeda pani chese company lo join avvalanukuntunnanu. Mee company freshers ki grow ayye chance istundi, adi naa goals ki match avutundi." },
  { id: "sw1", category: "Strengths and Weaknesses", question: "What are your strengths?",
    meaning: "Mee strong points enti? Meeru baaga chese vishayalu enti?",
    answer: "My strengths are that I learn quickly and I am consistent. When I do not know something, I search, practice, and try until I understand it.",
    answerMeaning: "Nenu fast ga nerchukuntanu, consistent ga untanu. Edaina teliyakapothe search chesi, practice chesi, ardham ayye varaku try chestanu." },
  { id: "sw2", category: "Strengths and Weaknesses", question: "What is your weakness?",
    meaning: "Mee weakness enti? Meeru improve avvalsina vishayam enti?",
    answer: "Sometimes I spend too much time trying to make my work perfect. I am improving this by setting time limits and focusing on finishing tasks first.",
    answerMeaning: "Konni sarlu pani ni perfect ga cheyyalani ekkuva time teesukuntanu. Time limits pettukoni, mundu task finish cheyyadam meeda focus chesi improve avutunnanu." },
  { id: "in1", category: "Internship Questions", question: "Why do you want this internship?",
    meaning: "Ee internship meeku enduku kavali?",
    answer: "I want this internship to apply what I learned in college to real work. I also want to learn how professional teams build software and improve my skills.",
    answerMeaning: "College lo nerchukunnadi real work lo use cheyyadaniki ee internship kavali. Professional teams software ela build chestaro nerchukoni naa skills improve cheskovali." },
  { id: "in2", category: "Internship Questions", question: "Do you have any prior internship experience?",
    meaning: "Inthaku mundu emaina internship chesara?",
    answer: "I have not done a formal internship yet. I have been learning through college coursework and self-practice, and I am excited to get my first real work experience.",
    answerMeaning: "Inka formal internship cheyyaledu. College subjects and self-practice dwara nerchukuntunnanu, first real work experience kosam excited ga unnanu." },
  { id: "py1", category: "Python Questions", question: "What is the difference between a list and a tuple in Python?",
    meaning: "Python lo list ki tuple ki theda enti?",
    answer: "A list is mutable, so we can change, add, or remove items. A tuple is immutable, so it cannot be changed after creation. Lists use square brackets and tuples use round brackets.",
    answerMeaning: "List ni marchavachu — items add, remove cheyyochu. Tuple create chesaka marchalemu. List ki [ ] brackets, tuple ki ( ) brackets vadatam." },
  { id: "py2", category: "Python Questions", question: "What is a function in Python?",
    meaning: "Python lo function ante enti?",
    answer: "A function is a reusable block of code that performs a specific task. We define it using the def keyword, and we can call it many times with different inputs.",
    answerMeaning: "Function ante oka specific pani chese code block, malli malli use cheyyochu. def keyword tho define chestam, different inputs tho chala sarlu call cheyyochu." },
  { id: "py3", category: "Python Questions", question: "What is a dictionary in Python?",
    meaning: "Python lo dictionary ante enti?",
    answer: "A dictionary stores data as key-value pairs. We can quickly get a value using its key. It is written with curly braces.",
    answerMeaning: "Dictionary data ni key-value pairs ga store chestundi. Key tho value ni fast ga teeskovachu. Curly braces { } tho rastam." },
  { id: "hc1", category: "HTML and CSS", question: "What is the difference between HTML and CSS?",
    meaning: "HTML ki CSS ki theda enti?",
    answer: "HTML gives the structure and content of a web page, like headings and paragraphs. CSS controls the design, like colors, fonts, and layout.",
    answerMeaning: "HTML web page structure and content istundi — headings, paragraphs laantivi. CSS design ni control chestundi — colors, fonts, layout." },
  { id: "hc2", category: "HTML and CSS", question: "What is the CSS box model?",
    meaning: "CSS box model ante enti?",
    answer: "The box model says every element is a box with content, padding, border, and margin. Padding is space inside the border and margin is space outside it.",
    answerMeaning: "Prathi element oka box — content, padding, border, margin untayi. Padding border lopala space, margin border bayata space." },
  { id: "js1", category: "JavaScript", question: "What is the difference between let, const, and var?",
    meaning: "JavaScript lo let, const, var madhya theda enti?",
    answer: "var is function-scoped and older. let and const are block-scoped. let can be reassigned, but const cannot be reassigned after it is set.",
    answerMeaning: "var function-scope, paatha style. let, const block-scope. let ni malli assign cheyyochu, const ni cheyyalemu." },
  { id: "js2", category: "JavaScript", question: "What is the difference between == and ===?",
    meaning: "JavaScript lo == ki === ki theda enti?",
    answer: "== compares values after converting their types. === compares both value and type without conversion, so it is safer to use.",
    answerMeaning: "== type convert chesi values compare chestundi. === value and type rendu convert cheyyakunda compare chestundi, kabatti adi safe." },
  { id: "rc1", category: "React", question: "What is React?",
    meaning: "React ante enti?",
    answer: "React is a JavaScript library for building user interfaces. It uses reusable components and updates the page efficiently when data changes.",
    answerMeaning: "React user interfaces build cheyyadaniki JavaScript library. Reusable components vadutundi, data marinappudu page ni efficient ga update chestundi." },
  { id: "rc2", category: "React", question: "What are props and state in React?",
    meaning: "React lo props and state ante enti?",
    answer: "Props are data passed from a parent component to a child, and they are read-only. State is data managed inside a component, and changing it re-renders the component.",
    answerMeaning: "Props parent nunchi child ki pampe data, vaatini marchalemu. State component lopala manage chese data, adi marithe component malli render avutundi." },
  { id: "sq1", category: "SQL", question: "What is a primary key?",
    meaning: "SQL lo primary key ante enti?",
    answer: "A primary key is a column that uniquely identifies each row in a table. It cannot have duplicate or null values.",
    answerMeaning: "Primary key table lo prathi row ni unique ga identify chese column. Daaniki duplicate leda null values undakudadu." },
  { id: "sq2", category: "SQL", question: "What is the difference between WHERE and HAVING?",
    meaning: "SQL lo WHERE ki HAVING ki theda enti?",
    answer: "WHERE filters rows before grouping. HAVING filters groups after GROUP BY, usually with aggregate functions like COUNT or SUM.",
    answerMeaning: "WHERE grouping mundu rows ni filter chestundi. HAVING GROUP BY tarvata groups ni filter chestundi, COUNT, SUM laanti functions tho." },
  { id: "pj1", category: "Project Explanation", question: "Explain one of your projects.",
    meaning: "Meeru chesina oka project gurinchi explain cheyyandi.",
    answer: "One project I worked on is [project name]. It is a [type of app] that helps [who / what problem]. I built it using [technologies]. My role was [what you did], and I learned [what you learned].",
    answerMeaning: "Nenu chesina oka project ___. Adi ___ problem ki help chese ___ app. ___ technologies tho build chesanu. Naa role ___, nenu ___ nerchukunnanu." },
  { id: "pj2", category: "Project Explanation", question: "What challenges did you face in your project?",
    meaning: "Mee project lo emaina problems/challenges vachaya? Ela solve chesaru?",
    answer: "One challenge was [describe the real problem]. I solved it by [what you actually did]. This taught me to break problems into smaller steps.",
    answerMeaning: "Oka challenge ___. Daanni ___ chesi solve chesanu. Problems ni chinna steps ga break cheyyadam nerchukunnanu." },
  { id: "cg1", category: "Career Goals", question: "Where do you see yourself in five years?",
    meaning: "Inko aidu samvatsarallo meeru ekkada undalanukuntunnaru?",
    answer: "In five years, I see myself as a skilled [career goal] who works on real products. I want to keep learning and take on more responsibility in my team.",
    answerMeaning: "Aidu years lo real products meeda pani chese skilled ___ ga undalanukuntunnanu. Nerchukuntu, team lo ekkuva responsibility teeskovali." },
  { id: "cg2", category: "Career Goals", question: "What are your career goals?",
    meaning: "Mee career goals enti?",
    answer: "My short-term goal is to get a good internship or job and build strong practical skills. My long-term goal is to become a [career goal] who builds useful software.",
    answerMeaning: "Short-term goal manchi internship leda job techukoni practical skills penchukovadam. Long-term goal useful software build chese ___ avvadam." },
];

export const SAMPLE_QUESTIONS = [
  "Tell me about yourself.",
  "What are your strengths?",
  "Why should we hire you?",
  "What is the difference between a list and a tuple in Python?",
  "What is React?",
  "Where do you see yourself in five years?",
];

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, " ").trim();

/** Local demo answer used when cloud AI is not configured or offline. Returns null if unsupported. */
export function demoAnswer(question: string, profile: Profile): AnswerResult | null {
  const q = norm(question);
  if (q.includes("tell me about yourself") || q.includes("introduce yourself")) {
    const parts: string[] = [];
    parts.push(profile.fullName ? `My name is ${profile.fullName}.` : "Thank you for this opportunity.");
    if (profile.degree)
      parts.push(`I am pursuing ${profile.degree}${profile.college ? ` at ${profile.college}` : ""}${profile.graduationYear ? `, graduating in ${profile.graduationYear}` : ""}.`);
    if (profile.skills) parts.push(`I have learned ${profile.skills}.`);
    if (profile.careerGoal) parts.push(`My goal is to become a ${profile.careerGoal}, and I am eager to learn and grow.`);
    const te: string[] = [];
    if (profile.fullName) te.push(`Naa peru ${profile.fullName}.`);
    if (profile.degree) te.push(`Nenu ${profile.college || "college"} lo ${profile.degree} chaduvutunnanu.`);
    if (profile.skills) te.push(`Naaku ${profile.skills} vachu.`);
    if (profile.careerGoal) te.push(`Naa goal ${profile.careerGoal} avvadam, nerchukoni grow avvalanukuntunnanu.`);
    return {
      question_category: "HR Introduction",
      question_meaning_telugu: "Mee gurinchi cheppandi — mee peru, chaduvu, skills, goal short ga cheppali.",
      english_answer: parts.join(" "),
      answer_meaning_telugu: te.join(" ") || "Mee profile details add cheyyandi.",
      follow_up_questions: ["What are your strengths?", "Why should we hire you?"],
    };
  }
  const match = PRACTICE_QUESTIONS.find((p) => norm(p.question) === q || q.includes(norm(p.question)));
  if (!match) return null;
  return {
    question_category: match.category,
    question_meaning_telugu: match.meaning,
    english_answer: match.answer.replace(/\[career goal\]/g, profile.careerGoal || "[career goal]"),
    answer_meaning_telugu: match.answerMeaning,
    follow_up_questions: [],
  };
}
