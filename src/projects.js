export const projects = [
  {
    id: "tuition",
    tab: "Tuition management",
    title: "Tuition management",
    category: "Education",
    format: "React web app",
    summary:
      "Tutors can take attendance, review homework and record marks in one place. Students can check their results and see what’s due before the next class.",
    screens: [
      {
        label: "Homework", title: "Homework review", image: "joy-tutor",
        alt: "Tutor homework screen with due dates, student submissions and grading controls.",
        caption: "Tutors can set a deadline, check submissions and grade each response from the same assignment.",
      },
      {
        label: "Register", title: "Class attendance", image: "school-teacher",
        alt: "Attendance register with class and student filters and daily attendance records.",
        caption: "Tutors can filter the register by class or student and correct a record when someone arrives late.",
      },
      {
        label: "Results", title: "Exam results", image: "school-student",
        alt: "Student marks page showing subject scores, average grade and exam history.",
        caption: "Students can compare individual subject marks with their overall average and review each exam in detail.",
      },
      {
        label: "Mobile", title: "Coursework on mobile", image: "joy-phone", mobile: true,
        alt: "Student dashboard on a phone showing homework, attendance and marks.",
        caption: "Students can check pending homework and open lesson notes on their phones between classes.",
      },
    ],
  },
  {
    id: "flow",
    tab: "Agentic workflows",
    title: "From inquiry to reply",
    category: "Applied AI",
    format: "Illustrative walkthrough",
    summary:
      "Follow a school inquiry through a tool-assisted workflow. The agent checks a timetable, drafts a reply, and hands the result to a staff member.",
    features: ["Tool use", "Grounded drafting", "Human review"],
    roles: [
      [
        "Intake",
        "A parent asks when the next science revision class takes place.",
      ],
      [
        "Lookup",
        "The agent looks up the next matching class in the school timetable.",
      ],
      [
        "Draft",
        "The agent prepares a reply with the class name, day, and time.",
      ],
      [
        "Review",
        "A coordinator can check the source and edit the draft before sending it.",
      ],
    ],
  },
  {
    id: "speech",
    tab: "Speech to text",
    title: "Speech to text",
    category: "Applied AI",
    format: "Transcription API",
    summary:
      "A Python service that gives applications a simple way to transcribe recorded speech. It accepts an audio file and returns text through a Flask API.",
    features: ["Whisper", "Python and Flask", "JSON transcripts"],
    roles: [
      ["Initialize", "The application initializes the Whisper model."],
      ["Upload", "The transcription endpoint receives an uploaded audio file."],
      ["Result", "The service returns the recognized text as JSON."],
    ],
  },
];
