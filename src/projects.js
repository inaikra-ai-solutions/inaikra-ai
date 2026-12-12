export const projects = [
  {
    id: "school",
    tab: "School management",
    title: "School management platform",
    category: "Education",
    format: "Web application",
    summary:
      "The school office, teachers and students share one set of records. Each person sees the part of the school day they need to manage.",
    screens: [
      {
        label: "Office", title: "School overview", image: "school-office",
        alt: "Admin dashboard with enrolment totals, announcements, holidays and attendance.",
        caption: "Office staff can check attendance and pending leave requests alongside school announcements and upcoming holidays.",
      },
      {
        label: "Teacher", title: "Class attendance", image: "school-teacher",
        alt: "Teacher attendance register with class and student filters and daily attendance records.",
        caption: "Teachers can filter the register by class or student and correct a record when someone arrives late.",
      },
      {
        label: "Student", title: "Exam results", image: "school-student",
        alt: "Student marks page showing subject scores, average grade and exam history.",
        caption: "Students can compare individual subject marks with their overall average and review each exam in detail.",
      },
      {
        label: "Mobile", title: "School overview on mobile", image: "school-phone", mobile: true,
        alt: "Mobile admin dashboard with staff, student, class and subject totals.",
        caption: "Away from the desk, administrators can check enrolment and read the latest notices on a phone.",
      },
    ],
  },
  {
    id: "tuition",
    tab: "Tuition management",
    title: "Tuition management app",
    category: "Education",
    format: "React Native app",
    summary:
      "Tutors can see who’s coming to class, mark attendance and track monthly fees on their phone.",
    screens: [
      {
        label: "Home", title: "A tutor’s day", image: "tuition-home", mobile: true,
        alt: "Tuition dashboard with monthly collections, pending fees and today’s three classes.",
        caption: "The home screen shows today’s timetable alongside the fees collected this month and the students who need a reminder.",
      },
      {
        label: "Fees", title: "Monthly fees", image: "tuition-fees", mobile: true,
        alt: "Fee overview with collected and outstanding amounts, class filters and individual balances.",
        caption: "Filter by class or due date to see who paid in full, who paid part of the fee and how much is still due.",
      },
      {
        label: "Classes", title: "Class schedule", image: "tuition-class", mobile: true,
        alt: "Attendance screen grouping classes by schedule, with subjects, grades and lesson times.",
        caption: "Today’s classes appear first. Tutors can open the register for a lesson directly from its schedule.",
      },
      {
        label: "Register", title: "Taking attendance", image: "tuition-attendance", mobile: true,
        alt: "Mathematics register with eight of ten students present and an attendance status beside each name.",
        caption: "Mark everyone present, tap the names of students who are away and check the count before saving.",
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
