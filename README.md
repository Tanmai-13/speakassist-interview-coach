# SpeakAssist Interview Coach

# Build SpeakAssist AI — A Working Mobile-Friendly Interview Assistant

Build a fully functional, responsive web app called **SpeakAssist AI**. It must work well on Android mobile browsers and desktop browsers.

**Tagline:** Understand the Question. Find Your Answer. Speak with Confidence.

## 1. Main Goal

Create an AI-powered interview assistant for internship and job interviews. When a user enters an HR or technical interview question, the app should:

1. Understand the question.
2. Show its meaning in simple Roman Telugu (Telugu written using English letters).
3. Generate a short, simple English answer based on the user's saved profile.
4. Show the Telugu meaning of the answer.
5. Allow the user to edit, regenerate, copy, and save answers.
6. Provide a practice mode for common interview questions.

The user will read the answer and speak themselves. Do not make the app automatically answer calls.

## 2. Design Requirements

Create a premium, modern, mobile-first UI.

- Dark navy background with cyan and blue accents.
- Clean cards, subtle glow, rounded corners, and readable typography.
- Large text for questions and answers.
- Responsive layout for Android phones, tablets, and desktops.
- Bottom navigation on mobile: Home, Assistant, Practice, Profile.
- Accessible buttons, loading states, empty states, and helpful error messages.
- Avoid clutter and unnecessary animations.
- Do not use fake testimonials or fake statistics.

## 3. Home Screen

Display:
- SpeakAssist AI logo/title.
- Welcome message.
- Start Assistant button.
- Practice Interview button.
- My Profile card.
- Recently saved answers.
- Online/offline status indicator.

## 4. Personal Profile

Create an editable profile form with these fields:

- Full name
- College name
- Degree and specialization
- Graduation year
- Technical skills
- Projects and descriptions
- Certifications
- Internship experience
- Career goal
- Preferred answer length
- Additional information

Pre-fill the following sample profile, but allow the user to edit everything:

Name: Tanmai  
Degree: B.Tech Artificial Intelligence and Machine Learning  
College: Geethanjali Institute of Science & Technology  
Graduation year: 2028  
Skills: Python, HTML, CSS, JavaScript, React, SQL, Git and GitHub  
Career goal: Software Developer  
Preferred answer style: Simple English, short answers.

Use only details the user has entered or confirmed. Never invent experience, achievements, project results, or certifications.

Save the profile locally using localStorage. Add Save Profile, Edit Profile, and Clear Profile controls. Ask for confirmation before deleting saved data.

## 5. Interview Assistant Screen

Create a large question input box with the placeholder:

“Enter the HR or technical interview question here…”

Include:
- Generate Answer
- Clear Question
- Use Sample Question
- Copy Answer
- Edit Answer
- Generate Another Answer
- Save Answer
- Next Question

When the user submits a question, display these sections:

### A. Detected Question
Show the original question exactly as entered.

### B. Telugu Meaning
Explain the question in simple Roman Telugu.

### C. Suggested Answer — Simple English
Generate a natural, concise answer in 2–5 sentences.

### D. Answer Meaning — Roman Telugu
Explain the suggested English answer in simple Roman Telugu.

### E. Answer Editing
Allow the user to edit the English answer and save the corrected version.

### F. Answer Quality
Display a simple reminder to verify that the answer accurately reflects the user's actual experience.

## 6. AI Integration

Implement a real AI service integration using a secure server-side endpoint.

Create an API route such as `/api/generate-answer` that accepts:
- Interview question
- User profile
- Preferred answer length
- Requested output language

The AI must return structured JSON containing:
- `question_category`
- `question_meaning_telugu`
- `english_answer`
- `answer_meaning_telugu`
- `follow_up_questions`

Use a configurable AI provider. Store API keys only in server-side environment variables. Never expose secret API keys in frontend code.

Use this instruction for the AI:

“You are SpeakAssist AI, a friendly interview preparation assistant. Understand the interview question and generate an accurate, natural, short answer using only the user's profile and confirmed information. Use simple spoken English. Explain the question and answer in Roman Telugu. Never invent personal experience or qualifications. If profile information is missing, ask the user for it or provide an honest general answer. Return valid structured JSON.”

If no AI API key is configured, show a clear demo-mode notice and use local sample answers for supported questions. Do not pretend that a real AI API was called.

## 7. Practice Mode

Create a working practice section with categories:

- HR Introduction
- Strengths and Weaknesses
- Internship Questions
- Python Questions
- HTML and CSS
- JavaScript
- React
- SQL
- Project Explanation
- Career Goals

Each question should show:
- Question text
- Show Telugu Meaning
- Reveal Sample Answer
- Reveal Telugu Answer Meaning
- Next Question
- Mark as Practiced

Include at least 20 sample questions with truthful, generic sample answers. Do not claim that the user has experience they have not confirmed.

Save practice progress locally.

## 8. Saved Answers

Create a Saved Answers page where users can:
- View saved questions and answers.
- Search saved answers.
- Filter by category.
- Edit an answer.
- Delete an answer.
- Copy an answer.

Persist data locally across browser refreshes.

## 9. Offline Support

Implement a basic offline mode.

When internet is unavailable:
- The app must still open if previously cached.
- The saved profile must remain accessible.
- Saved answers must remain accessible.
- Practice questions and local sample answers must work.
- Profile editing and saved-answer editing must work.

Use a service worker and web app manifest if supported by the chosen framework. Display a clear status message when cloud AI features are unavailable.

Do not claim that new cloud AI answers can be generated offline unless an actual on-device AI model has been implemented.

## 10. Speech Input — Optional Prototype Feature

Add a microphone button for dictating a question using browser speech recognition when supported.

- Request microphone permission only after the user taps the button.
- Display a clear message if speech recognition is unavailable.
- Include manual text entry as a fallback.
- Do not continuously record audio.
- Do not record or upload audio without explicit user action.

## 11. Real Cellular Call Limitations

Do not claim the website can automatically hear normal Jio cellular calls.

A browser app cannot reliably access another app's cellular-call audio. Android restricts call-audio capture. Keep the prototype focused on manual question entry, speech dictation when supported, AI answers, saved profile, and practice mode.

Do not request call-log, SMS, or accessibility permissions for this website.

Keep the code modular so a future native Android app can be evaluated separately for permitted audio capture options.

## 12. Privacy and Security

- Save profile data locally by default.
- Provide a clear option to delete all local data.
- Do not send profile details to an AI service unless the user triggers answer generation.
- Explain that cloud AI processing sends the question and relevant profile context to the configured provider.
- Never store API keys in localStorage.
- Do not add unnecessary analytics or trackers.

## 13. Technical Requirements

Use the builder's supported stack, preferably React with TypeScript and clean component structure.

Create reusable components for:
- Navigation
- Profile form
- Question input
- Answer card
- Telugu meaning card
- Saved answer list
- Practice question card
- Loading indicator
- Error and offline messages

Use appropriate validation and error handling. Prevent empty questions from being submitted. Handle invalid AI responses safely.

## 14. Testing and Completion

Before declaring the app complete, verify:

1. The app opens on a mobile-sized screen.
2. The user can edit and save the profile.
3. Refreshing the browser does not erase saved profile data.
4. Entering “Tell me about yourself” displays a question meaning, English answer, and Roman Telugu answer meaning.
5. The user can edit, copy, and save an answer.
6. Practice mode supports next question and progress tracking.
7. Saved answers remain after refresh.
8. Missing API configuration shows demo mode instead of a fake AI response.
9. Empty inputs and API failures show helpful error messages.
10. The offline screen works for previously cached content when supported.

Build the complete working prototype now. Do not stop at a design mockup or a static landing page. Implement real interactions, local persistence, sample questions, and a clearly separated AI integration. Show setup instructions and identify any features that still require API configuration or native Android development.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/9b0a420f-67de-4fc1-9aa2-ffae1ef2d72a).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
