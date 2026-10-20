export type AnswerLength = "short" | "medium" | "detailed";

export interface Profile {
  fullName: string;
  college: string;
  degree: string;
  graduationYear: string;
  skills: string;
  projects: string;
  certifications: string;
  internships: string;
  careerGoal: string;
  answerLength: AnswerLength;
  additionalInfo: string;
}

export interface AnswerResult {
  question_category: string;
  question_meaning_telugu: string;
  english_answer: string;
  answer_meaning_telugu: string;
  follow_up_questions: string[];
}

export interface SavedAnswer {
  id: string;
  question: string;
  category: string;
  answer: string;
  questionMeaning: string;
  answerMeaning: string;
  savedAt: number;
}

export const SAMPLE_PROFILE: Profile = {
  fullName: "Tanmai",
  college: "Geethanjali Institute of Science & Technology",
  degree: "B.Tech Artificial Intelligence and Machine Learning",
  graduationYear: "2028",
  skills: "Python, HTML, CSS, JavaScript, React, SQL, Git and GitHub",
  projects: "",
  certifications: "",
  internships: "",
  careerGoal: "Software Developer",
  answerLength: "short",
  additionalInfo: "Preferred answer style: Simple English, short answers.",
};

export const EMPTY_PROFILE: Profile = {
  fullName: "",
  college: "",
  degree: "",
  graduationYear: "",
  skills: "",
  projects: "",
  certifications: "",
  internships: "",
  careerGoal: "",
  answerLength: "short",
  additionalInfo: "",
};
