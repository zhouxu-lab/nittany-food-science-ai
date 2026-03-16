// =============================================================================
// NITTANY FOOD SCIENCE AI — KNOWLEDGE BASE
// Structured content from the Penn State Food Science Graduate Handbook 2025-2026
// =============================================================================

export const KNOWLEDGE_BASE = [
  // ─── GENERAL DEGREE REQUIREMENTS ─────────────────────────────────────────────
  {
    id: "general-coursework",
    title: "General Coursework Requirements",
    degree: "all",
    stage: "year-1",
    topic: "coursework",
    content: `Students receiving a M.S. or Ph.D. in Food Science must have satisfactorily completed (Grade C or above) FDSC 500A, FDSC 500B, FDSC 500C, FDSC 500D, and FDSC 501. International graduate students must take the Penn State American English Oral Communicative Proficiency Test (AEOCPT) prior to their first semester. The Graduate Program Coordinator registers international students for this exam. Citizens of countries listed on the Fox Graduate School exempt countries webpage are exempt from the AEOCPT. Note: Degrees from exempt countries (including the US) do not exempt students from the AEOCPT.`,
    source: "Handbook p.2"
  },
  {
    id: "teaching-experience",
    title: "Teaching Experience Requirement",
    degree: "all",
    stage: "year-1",
    topic: "teaching",
    content: `All Food Science graduate students must obtain teaching experience. First-year students register for FDSC 602 (Supervised Experience in College Teaching) in preparation for a TA assignment beginning in year two. From year two on, students TA once per year. M.S. students completing in two years TA once; Ph.D. students completing in three years TA twice. Each spring, the Graduate Program Coordinator informs the DGS of eligible students and solicits preferences. The DGS makes assignments based on: (1) Required courses with lab sections take precedence, (2) Student and faculty preferences and undergraduate experience quality, (3) Anticipated graduation date to avoid TA in last semester, (4) Preference that students not TA for their own research advisor. FDSC 602 is 1 credit and cannot count toward the minimum degree credits.`,
    source: "Handbook p.2"
  },
  {
    id: "assistantships-time",
    title: "Assistantships and Time Limitations",
    degree: "all",
    stage: "all",
    topic: "assistantship",
    content: `Department Assistantship appointments are normally half-time (20 hours/week, plus 9-12 credits) and made on an annual basis. Renewal is contingent on satisfactory academic progress. Review policies GCAC-610 (time limitations for Ph.D.) and GCAC-632 (time limitations for M.S.) regarding time limits for successful degree completion.`,
    source: "Handbook p.3"
  },
  {
    id: "gpa-requirement",
    title: "Grade-Point Average Requirement",
    degree: "all",
    stage: "all",
    topic: "academics",
    content: `A minimum grade-point average of 3.0 for work done at the University is required for graduation. See policy GCAC-404 Satisfactory Scholarship.`,
    source: "Handbook p.3"
  },
  {
    id: "sari-requirement",
    title: "Scholarship and Research Integrity (SARI)",
    degree: "all",
    stage: "year-1",
    topic: "ethics",
    content: `At least one CITI training course (RCR recommended) and a minimum of 5 hours of in-person discussion-based education and SARI requirements are necessary for graduation. In Food Science, successful completion of FDSC 501 satisfies the SARI requirement.`,
    source: "Handbook p.3"
  },
  {
    id: "idp-requirement",
    title: "Individual Development Plan (IDP)",
    degree: "all",
    stage: "all",
    topic: "professional-development",
    content: `An Individual Development Plan is to be developed between the student and their advisor(s) at the beginning of each fall semester. The IDP assists in identifying areas for scientific and personal development. It should be completed within the first 4 weeks after starting the program and annually after that. A half-year check-in at the beginning of the following spring semester is highly recommended. The IDP includes self-assessment of skills in: Project Management, Scientific Skills, Writing Skills, Interpersonal Skills, Leadership Skills, and Oral Communication Skills. Students rank themselves 1 (weaker) to 3 (stronger) and identify target skills. They then select 2+ skills to develop, write SMART goals, identify long-term career goals, and review progress with their advisor.`,
    source: "Handbook p.3, IDP Form pp.41-43"
  },
  {
    id: "annual-review",
    title: "Annual Graduate Student Evaluation",
    degree: "all",
    stage: "all",
    topic: "evaluation",
    content: `Each spring there is a formal review of all students via the Annual Graduate Student Evaluation Form. Process: (1) Graduate Program Coordinator sends form to students, (2) Student completes Part One and emails to advisor(s), cc Graduate Program Coordinator, (3) Advisor(s) completes Part Two and emails back to student, cc Graduate Program Coordinator, (4) Student completes Part Three (acknowledgment) and emails to Graduate Program Coordinator ONLY (do not cc advisor). Part Three has space for confidential communication to the Director of Graduate Studies. The DGS reviews all evaluations. If improvements are needed, the DGS sends a remediation plan letter. Advisor evaluations cover: Academic Progress, Ability to Work Independently, Ability to Work in a Team, Ability to Plan and Conduct Research, Motivation and Effort, Oral Communication Skills, Written Communication Skills. Each rated as Exceeds/Meets/Below Expectations.`,
    source: "Handbook p.3, Annual Evaluation Form pp.44-46"
  },
  {
    id: "thesis-seminar-general",
    title: "Thesis Research Seminar (General)",
    degree: "all",
    stage: "pre-defense",
    topic: "defense",
    content: `All Food Science graduate students must present a seminar on their completed research before their final defense. The presentation is 30-45 minutes with an abstract and bibliography available to the audience. This is a professional obligation to the Department. Seminars are preferably scheduled during the weekly Department Seminar Series (Thursdays at 4 p.m. during fall and spring). Scheduling is administered by the student's advisor with their committee, the Seminar Committee, and the Graduate Program Coordinator. The title and abstract must be provided to the Graduate Program Coordinator at least two weeks before the seminar. If not part of the Department Seminar Series, notify the Coordinator once the date is set and no later than 45 days before so a room can be reserved. Three faculty (not on the student's committee) serve as evaluators using the Defense Seminar Review Form (one may be a post-doc). The 8 evaluation criteria are: (1) Knowledge of field, (2) Background, (3) Statement of hypothesis/objectives, (4) Critical analysis, (5) Presentation skills, (6) Quality of slides, (7) Communicate strengths and weaknesses, (8) Questions. Each rated Outstanding/Very Good/Acceptable/Marginal/Not Acceptable.`,
    source: "Handbook pp.3-4, Defense Seminar Review Form p.47"
  },
  {
    id: "etd-submission",
    title: "Electronic Thesis/Dissertation Submission (eTD)",
    degree: "all",
    stage: "graduation",
    topic: "thesis",
    content: `Electronic submission of the final thesis/dissertation (eTD) is required for all graduate students. Submit for formatting review and final submission by the Thesis, Dissertation, Performance and Oral Presentation Deadlines Calendar as per GSAD-510. See the Thesis and Dissertation Handbook for formatting requirements and submission process.`,
    source: "Handbook p.4"
  },

  // ─── M.S. DEGREE REQUIREMENTS ────────────────────────────────────────────────
  {
    id: "ms-credits",
    title: "M.S. Credit Requirements",
    degree: "ms",
    stage: "all",
    topic: "coursework",
    content: `M.S. degree requires a minimum of 30 credits at the 400, 500, 600 or 800 level, with at least 18 credits in the 500 and 600 series combined. Breakdown: Required core courses (18 credits): FDSC 500A (1 cr), FDSC 500B (1 cr), FDSC 500C (1 cr), FDSC 500D (1 cr), FDSC 501 (2 cr), 6 credits of other 500-level FDSC courses (3 credits can be 400-level FDSC with advisor permission), 6 credits of 400- or 500-level courses including Statistics (STAT 500 or equivalent). Culminating Experience: FDSC 600 Thesis Research (6 credit minimum). Remaining 6 credits from Suggested Non-Food Science Courses, additional FDSC 600, or a combination. Plus FDSC 602 (1 credit, does NOT count toward the 30 minimum).`,
    source: "Handbook p.10 (M.S. Requirements Worksheet)"
  },
  {
    id: "ms-committee",
    title: "Master's Thesis Committee",
    degree: "ms",
    stage: "year-1",
    topic: "committee",
    content: `The Master's Thesis Committee requires at least three members, including: (1) The advisor (any approved member of the Penn State Food Science Graduate Faculty), (2) One additional member of the Food Science Graduate Faculty, (3) A third member. If a minor has been selected, a faculty member representing the minor must be on the committee. The committee must be established by the end of the student's second semester. All students must have at least one formal committee meeting per year. Complete the Master's Committee Appointment Signature Form and provide it to the Graduate Program Coordinator.`,
    source: "Handbook p.7"
  },
  {
    id: "ms-requirements-worksheet",
    title: "M.S. Requirements Worksheet Submission",
    degree: "ms",
    stage: "pre-defense",
    topic: "graduation",
    content: `The M.S. Requirements Worksheet must be completed, signed by student and advisor(s), and submitted to the Graduate Program Coordinator ONE SEMESTER PRIOR to the intended graduating semester and BEFORE the Thesis Seminar and Defense can be scheduled. Deadlines: Intend to graduate Fall → submit by July 1. Intend to graduate Spring → submit by October 1. Intend to graduate Summer → submit by March 1. The worksheet must include: date of defense, publications, presentations, awards, and post-graduation employment info.`,
    source: "Handbook pp.7, 10-11"
  },
  {
    id: "ms-thesis-defense",
    title: "M.S. Thesis Defense",
    degree: "ms",
    stage: "pre-defense",
    topic: "defense",
    content: `A copy of the thesis must be given to each committee member TWO WEEKS before the defense. A majority of committee members must agree to proceed ONE WEEK before the defense. The thesis must be in Fox Graduate School format. Confirm date/time/room with the Graduate Program Coordinator no later than 45 DAYS before the defense. The M.S. Requirements Worksheet must be completed and submitted BEFORE the defense can be scheduled. The final thesis must be approved by the majority of the Master's Thesis Committee and the Graduate Program Head.`,
    source: "Handbook p.8"
  },
  {
    id: "ms-graduation",
    title: "M.S. Graduation Process",
    degree: "ms",
    stage: "graduation",
    topic: "graduation",
    content: `Students must activate "Intent to Graduate" and apply via LionPATH according to Academic Dates and Deadlines (typically a ~6-week window at the beginning of the graduating semester). Students must schedule an exit interview with the Department Head via the Department Head's Administrative Assistant (preferred in-person, schedule at least one week in advance). Complete the Graduate Student Graduation Checkout Sheet before departure. Return keys, PCard, equipment. Complete PCard travel and expense reports. Vacate office.`,
    source: "Handbook p.8"
  },
  {
    id: "ms-to-phd",
    title: "Continuing from M.S. to Ph.D.",
    degree: "ms",
    stage: "graduation",
    topic: "program-change",
    content: `Students may continue to the Ph.D. program after their M.S. To activate the application: submit the Resume Study/Change of Graduate Degree or Major application in the online GRADS system, including an updated Statement of Purpose and a letter of recommendation from the student's advisor. Click "Change of Major/Degree" and submit. Successful completion of the M.S. does NOT guarantee admission to the Ph.D. program.`,
    source: "Handbook p.8"
  },

  // ─── PH.D. DEGREE REQUIREMENTS ───────────────────────────────────────────────
  {
    id: "phd-english-competency",
    title: "Ph.D. English Competency Assessment",
    degree: "phd",
    stage: "year-1",
    topic: "english-competency",
    content: `ALL new Ph.D. students must take the English competency examination within the first month of their first semester. It has two parts: (1) Writing component: Write a one-page summary on a Food Science topic in one hour (select from prompts provided by the GPC). Evaluated by the DGS and one Graduate Faculty member using a standardized rubric. (2) Oral component: A half-hour oral interview with the DGS and one Graduate Faculty member using a standardized rubric. Results are provided within two weeks. If unsatisfactory: writing deficiency → take technical writing courses; speaking deficiency → take ESL 115G, 117G, or 118G. Remediation must be completed BEFORE the Qualifying Examination can be taken. This applies to ALL doctoral students, both domestic and international.`,
    source: "Handbook p.13"
  },
  {
    id: "phd-qualifying-exam",
    title: "Ph.D. Qualifying Examination (QE)",
    degree: "phd",
    stage: "year-1",
    topic: "qualifying-exam",
    content: `The QE must be taken within 3 semesters (not counting summer) of entry into the doctoral program. Administered in December and May, preferably when classes are NOT in session. Eligibility: Must have M.S. degree OR 18+ credits of graduate coursework beyond baccalaureate, GPA of 3.00+, no incomplete/deferred grades, passed English Competency (or completed remediation), full-time registered graduate student. The QE is an ORAL examination. Two weeks before: students submit to the QEC: master's thesis, published work, transcripts, statement of purpose, and list of courses. The QEC provides the student with a research paper from a core food science journal. The student prepares and presents a 30-minute critique of the paper (visual aids and notes allowed, but NO written draft to read from). The QEC then asks questions. Students are evaluated on 6 abilities: (1) Structure of a Study, (2) Strengths & Weaknesses, (3) Significance & Implications, (4) Future Studies, (5) Speculating/Hypothesizing, (6) Scientific Communication. Each rated Outstanding/Very Good/Acceptable/Marginal/Not Acceptable. To pass: 5 of 6 abilities must be rated Acceptable or higher, AND at least 3 of 4 positive votes from the QEC. Outcomes: Pass, Fail with retake opportunity (3 of 4 votes needed to allow retake), or Fail with no retake. Only one retake opportunity is allowed, and it must be taken at the next available opportunity.`,
    source: "Handbook pp.14-16"
  },
  {
    id: "phd-qe-knowledge-areas",
    title: "QE Knowledge Areas",
    degree: "phd",
    stage: "year-1",
    topic: "qualifying-exam",
    content: `Before taking the QE, students should have knowledge of: (1) The scientific method, including hypothesis development, basic experimental design, and data analysis methods. (2) Scientific ethics and academic integrity. (3) How to effectively communicate scientific research to diverse audiences. (4) Principles of chemistry and biochemistry of foods. (5) Principles of food microbiology, including beneficial and detrimental microorganisms. (6) Principles of nutrition, including human physiology, metabolism, and dietary recommendations. (7) Principles of food engineering, including fluid flow and heat transfer in food processing.`,
    source: "Handbook p.14"
  },
  {
    id: "phd-doctoral-committee",
    title: "Formation of Doctoral Committee",
    degree: "phd",
    stage: "year-1",
    topic: "committee",
    content: `Ph.D. students must establish their doctoral committee within 1 MONTH of completing the QE, in consultation with their advisor. Complete the Doctoral Committee Appointment Signature Form and submit to the Graduate Program Coordinator. This must be done BEFORE the Oral Comprehensive Examination can be scheduled. All students must have at least 1 formal committee meeting per year. The committee includes: advisor/chair, co-chair (if applicable), major program members, outside field/unit member(s), minor field members (if applicable), and optional special members (non-PSU graduate faculty, requires CV and justification).`,
    source: "Handbook pp.17, 24"
  },
  {
    id: "phd-comprehensive-exam",
    title: "Ph.D. Oral Comprehensive Examination",
    degree: "phd",
    stage: "year-2",
    topic: "comprehensive-exam",
    content: `The comprehensive exam has written and oral components. Written component: Ideally a research proposal (or manuscript), determined with committee and student, not to exceed 20 pages. Distributed to committee at least 2 weeks before the oral exam. Oral component: Held IN-PERSON. Student, advisor, and all regular committee members must be physically present. The exam should be comprehensive (not limited to thesis research). A favorable vote of at least two-thirds is required to pass. Outcomes: (1) Pass, (2) Re-examine later, (3) Fail and drop from Ph.D. program. IMPORTANT: The student has no official status as a doctoral student until the Comprehensive Examination is passed. Schedule with committee, then notify the Graduate Program Coordinator at least 3 WEEKS in advance for processing. Provide a PDF transcript and completed Ph.D. Requirements Checklist. After passing, students can register for FDSC 601 (Ph.D. dissertation full time, 0 credits — there is a Ph.D. Dissertation Fee).`,
    source: "Handbook pp.17-18"
  },
  {
    id: "phd-credits-with-ms",
    title: "Ph.D. Credit Requirements (with M.S.)",
    degree: "phd-with-ms",
    stage: "all",
    topic: "coursework",
    content: `For Ph.D. students WITH an M.S. degree, 12 credits are required: FDSC 500A (1 cr), FDSC 500B (1 cr), FDSC 500C (1 cr), FDSC 500D (1 cr), FDSC 501 (2 cr), 6 credits of other 500-level FDSC courses (3 can be 400-level with advisor permission). Statistics (STAT 500 or equivalent) must have been completed during undergrad or grad. Plus FDSC 602 (1 credit, does NOT count toward minimum). Courses taken during M.S. at Penn State do not need to be repeated.`,
    source: "Handbook p.22"
  },
  {
    id: "phd-credits-without-ms",
    title: "Ph.D. Credit Requirements (without M.S.)",
    degree: "phd-without-ms",
    stage: "all",
    topic: "coursework",
    content: `For Ph.D. students WITHOUT an M.S. degree, 24 credits are required: FDSC 500A (1 cr), FDSC 500B (1 cr), FDSC 500C (1 cr), FDSC 500D (1 cr), FDSC 501 (2 cr), 6 credits of other 500-level FDSC courses (3 can be 400-level with advisor permission), Statistics (STAT 500 or equivalent), FDSC 600 Thesis Research (6 cr), Additional 400- or 500-level FDSC courses (6 cr). Plus FDSC 602 (1 credit, does NOT count toward minimum).`,
    source: "Handbook p.26"
  },
  {
    id: "phd-requirements-worksheet",
    title: "Ph.D. Requirements Worksheet Submission",
    degree: "phd",
    stage: "pre-defense",
    topic: "graduation",
    content: `The Ph.D. Requirements Worksheet must be completed, signed by student and advisor(s), and submitted to the Graduate Program Coordinator ONE SEMESTER PRIOR to the intended graduating semester and BEFORE the Thesis Seminar and Defense can be scheduled. Deadlines: Intend to graduate Fall → submit by July 1. Intend to graduate Spring → submit by October 1. Intend to graduate Summer → submit by March 1. Two versions exist: one for students WITH an M.S. and one WITHOUT. The worksheet includes: dates of QE, comprehensive exam, and defense; publications; presentations; awards; post-graduation employment.`,
    source: "Handbook pp.18, 22-23, 26-27"
  },
  {
    id: "phd-thesis-defense",
    title: "Ph.D. Thesis Defense / Final Oral Exam",
    degree: "phd",
    stage: "pre-defense",
    topic: "defense",
    content: `A copy of the thesis must be given to each doctoral committee member TWO WEEKS before the defense. A majority must agree to proceed ONE WEEK before. The thesis must be in Fox Graduate School format. Confirm date/time/room with the Graduate Program Coordinator no later than 45 DAYS before. The final oral examination (defense) is held IN-PERSON. Student, advisor, and all regular committee members must be physically present. Special members may participate remotely. Remote participation for others requires approval from the Graduate Program Head. Schedule the final oral with the committee, then notify the Coordinator at least 3 WEEKS in advance for LionPath processing.`,
    source: "Handbook pp.18-19"
  },
  {
    id: "phd-fdsc-601",
    title: "FDSC 601 Ph.D. Dissertation Registration",
    degree: "phd",
    stage: "year-3",
    topic: "registration",
    content: `After passing the comprehensive exam, students register for FDSC 601 (Ph.D. Dissertation Full-Time, 0 credits). Tuition is not charged but there is a Ph.D. Dissertation Fee. Request enrollment through the Graduate Program Coordinator. Ph.D. students who have passed their qualifying exam must be continually registered until they defend. International students: must retain health insurance for F-1 visa status; apply for OPT/CPT after defense to remain in the U.S. Contact DISSA for guidance. All students should be registered during the semester they intend to defend.`,
    source: "Handbook p.18, Course Info p.36"
  },

  // ─── ENTRY WITHOUT M.S. ──────────────────────────────────────────────────────
  {
    id: "phd-without-ms-entry",
    title: "Entry into Ph.D. Without M.S. Degree",
    degree: "phd-without-ms",
    stage: "year-1",
    topic: "admission",
    content: `The master's degree is not a prerequisite for the Ph.D. New applicants with only a B.S.: submit all standard application materials plus a section in their personal statement justifying bypassing the M.S. Current M.S. students wanting to transfer: submit Resume Study/Change of Degree application, original M.S. application file, a justification letter, a letter from the advisor, and a second faculty recommendation letter (preferably from a professor who taught the student a 400+ level course). The advisor letter is usually submitted within two semesters of M.S. admission. Final approval by the Department Head upon GPC recommendation. Students who fail the QE may transfer to the M.S. program; credits earned in the Ph.D. program may apply.`,
    source: "Handbook p.25"
  },

  // ─── DUAL TITLE PROGRAMS ─────────────────────────────────────────────────────
  {
    id: "dual-title",
    title: "Dual-Title Degree Programs",
    degree: "all",
    stage: "all",
    topic: "dual-title",
    content: `Food Science participates in three dual-title programs: (1) Clinical and Translational Science (CTS): A CTS graduate faculty member must be on the doctoral committee and participate in all milestones. (2) International Agriculture and Development (INTAD): An INTAD faculty member must be on the master's or doctoral committee and participate in all milestones. (3) Microbiome Sciences: A Microbiome Sciences faculty member must be chair or co-chair of the doctoral committee and participate in the comprehensive exam and defense. The thesis must contain a substantial microbiome component. See GCAC-208 for general dual-title information.`,
    source: "Handbook p.5"
  },

  // ─── COURSE INFORMATION ──────────────────────────────────────────────────────
  {
    id: "courses-even-years",
    title: "500-Level Courses in Even Years (2026, 2028, 2030)",
    degree: "all",
    stage: "all",
    topic: "courses",
    content: `EVEN YEAR courses — Fall: FDSC 500A Fundamentals-Micro (Dudley, 1cr), FDSC 500B Fundamentals-Eng (Anantheswaran, 1cr), FDSC 516 Consumer Insights (Kirkmeyer, 3cr), FDSC 521 Food Defense online (Wee, 3cr), FDSC 534 Readings in Ingestive Behavior (Hayes, 1cr). Spring: FDSC 500C Fundamentals-Chem (Cockburn, 1cr), FDSC 500D Fundamentals-Nutr (Keller, 1cr), FDSC 501 Research Methods (Lambert, 2cr), FDSC 515 Sensometrics online (Hopfer, 3cr) [NOTE: FDSC 515 is NOT offered Spring 2026!], FDSC 525 Culture Based Analysis (Cockburn, 3cr), FDSC 534 Readings in Ingestive Behavior (Hayes, 1cr).`,
    source: "Handbook p.32"
  },
  {
    id: "courses-odd-years",
    title: "500-Level Courses in Odd Years (2025, 2027, 2029)",
    degree: "all",
    stage: "all",
    topic: "courses",
    content: `ODD YEAR courses — Fall: FDSC 500A Fundamentals-Micro (Dudley, 1cr), FDSC 500B Fundamentals-Eng (Anantheswaran, 1cr), FDSC 516 Consumer Insights (Kirkmeyer, 3cr), FDSC 521 Food Defense online (Wee, 3cr), FDSC 534 Readings in Ingestive Behavior (Hayes, 1cr). Spring: FDSC 500C Fundamentals-Chem (Cockburn, 1cr), FDSC 500D Fundamentals-Nutr (Keller, 1cr), FDSC 501 Research Methods (Lambert, 2cr), FDSC 511 Food Enzymes (Cockburn, 3cr), FDSC 514 Food Physical Chemistry (Coupland, 3cr), FDSC 515 Sensometrics online (Hopfer, 3cr), FDSC 526 Microbial Physiology of Foodborne Organisms (Dudley, 3cr), FDSC 534 Readings in Ingestive Behavior (Hayes, 1cr).`,
    source: "Handbook p.32"
  },

  // ─── FELLOWSHIPS AND SCHOLARSHIPS ────────────────────────────────────────────
  {
    id: "fellowships-scholarships",
    title: "Fellowships and Scholarships",
    degree: "all",
    stage: "all",
    topic: "funding",
    content: `The Department awards significant supplemental funding annually. Apply via the College of Agricultural Sciences Scholarships and Financial Aid website. Available awards include: PMCA Graduate Fellowship (confectionery research preference), Skip and Marilyn Rosskam Graduate Fellowship, Donald V. Josephson and Stuart Patton Mentorship Award (dairy/food science), Earl and Veronica Casida Graduate Fellowship (microbial food safety focus), Edith and William B. Rosskam II Memorial Scholarship, Frank S. and Nina Cobb Grant-in-Aid (FINANCIAL NEED REQUIRED), Fred and Florence Jacobson Scholarships (chocolate/confectionery preference, FINANCIAL NEED REQUIRED), Ira W. Minter Memorial Award (chocolate/confectionery preference), Janet G. and Frank J. Dudek Graduate Scholarship, John and Jane Ziegler Graduate Award (sensory science), Professor Arun Kilara Memorial Award (outreach teaching/dairy), Robert D. and Jeanne L. McCarthy Graduate Teaching Award and Scholarship. For scholarships requiring documented financial need, complete the FAFSA annually.`,
    source: "Handbook pp.29-30"
  },
  {
    id: "travel-award",
    title: "Graduate Student Travel Award",
    degree: "all",
    stage: "all",
    topic: "funding",
    content: `Travel awards: up to $500 for domestic or international travel. M.S. students may receive once during their program; Ph.D. students may receive twice. Can be combined with other support (College, University, external grants). Total award cannot exceed total meeting cost. Recipients may be asked to present at a department event. Must write a Thank You Note to donors. Expense report must be submitted within 14 days of returning (or award is forfeited). Application must be submitted at least 30 days before travel via the Department of Food Science Travel Award Application.`,
    source: "Handbook p.31"
  },

  // ─── KEY CONTACTS ────────────────────────────────────────────────────────────
  {
    id: "contacts",
    title: "Department Contacts and Leadership",
    degree: "all",
    stage: "all",
    topic: "contacts",
    content: `Graduate Program Head / Department Head: Dr. Robert F. Roberts. Director of Graduate Studies: Dr. Helene Hopfer. Graduate Program Committee Chair: Dr. Joshua Lambert. GPC Members: Dr. Darrell Cockburn, Dr. Catherine Cutter, Dr. Edward Dudley, Dr. Misha Kwasniewski, Dr. Yi Zhang. Grad Student Representatives to GPC: Rory Campagna (MS), Yantong Meng (PhD). Graduate Student Representatives: Madison Tarrance (MS), Megha Vyas (PhD). Graduate Program Coordinator: Karen Mullen (kjs15@psu.edu). Contact Karen for: scheduling, room reservations, enrollment in FDSC 600/601, form processing, annual evaluation facilitation. Contact the Department Head's Administrative Assistant for: scheduling exit interviews. Contact Tom Dimick for: Owl setup for seminars.`,
    source: "Handbook p.iv"
  },

  // ─── ADMINISTRATIVE CHECKLIST ────────────────────────────────────────────────
  {
    id: "admin-checklist",
    title: "Administrative Checklist for Graduation",
    degree: "all",
    stage: "pre-defense",
    topic: "graduation",
    content: `Key administrative tasks: (1) Submit signed Requirements Worksheet to Graduate Program Coordinator one semester prior to intended graduation (deadlines: July 1 for Fall, October 1 for Spring, March 1 for Summer). (2) With advisor/committee, determine seminar and defense dates. (3) Reserve rooms for seminar and defense at least 45 days prior via the Coordinator. Also reserve a practice room. (4) Two weeks before seminar: provide title and summary to Coordinator; let Tom Dimick know about Owl setup; identify and confirm 3 faculty evaluators; bring presentation on USB. (5) Activate Intent to Graduate via LionPATH during the ~3-week window at the start of the graduating semester. (6) Schedule Exit Interview with Department Head via their Administrative Assistant at least 4 weeks in advance.`,
    source: "Handbook p.28"
  },
  {
    id: "checkout-list",
    title: "Graduation Checkout List",
    degree: "all",
    stage: "graduation",
    topic: "graduation",
    content: `Before leaving the University: (1) With Advisor: Complete oral presentation, make thesis/dissertation arrangements, submit thesis online for approval by deadline, complete PSU Transfer/Separation Checklist when GA terminated. (2) With Finance Assistant: Return Purchasing Card, submit all PCard/travel/petty cash paperwork. (3) Facilities: Return all keys to Room 115 Ag. Admin. Bldg. (4) Schedule and complete Exit Interview with Department Head. (5) Provide forwarding address and employer information. Submit completed form to Graduate Program Coordinator before departing campus.`,
    source: "Handbook p.51"
  },
];

// Simple keyword-based retrieval function
export function retrieveRelevantChunks(query, studentProfile = {}, topK = 6) {
  const q = query.toLowerCase();

  // Score each chunk based on keyword relevance and student profile match
  const scored = KNOWLEDGE_BASE.map((chunk) => {
    let score = 0;

    // Keyword matching in title and content
    const words = q.split(/\s+/).filter((w) => w.length > 2);
    for (const word of words) {
      if (chunk.title.toLowerCase().includes(word)) score += 3;
      if (chunk.content.toLowerCase().includes(word)) score += 1;
      if (chunk.topic.toLowerCase().includes(word)) score += 2;
    }

    // Boost for specific topic matches
    const topicMap = {
      qualifying: "qualifying-exam",
      "qual exam": "qualifying-exam",
      qe: "qualifying-exam",
      comprehensive: "comprehensive-exam",
      "comp exam": "comprehensive-exam",
      defense: "defense",
      defend: "defense",
      seminar: "defense",
      committee: "committee",
      thesis: "thesis",
      dissertation: "thesis",
      graduate: "graduation",
      graduation: "graduation",
      "intent to graduate": "graduation",
      checkout: "graduation",
      "check out": "graduation",
      exit: "graduation",
      course: "courses",
      class: "courses",
      credit: "coursework",
      fellowship: "funding",
      scholarship: "funding",
      travel: "funding",
      award: "funding",
      money: "funding",
      funding: "funding",
      ta: "teaching",
      teach: "teaching",
      idp: "professional-development",
      development: "professional-development",
      annual: "evaluation",
      evaluation: "evaluation",
      review: "evaluation",
      english: "english-competency",
      aeocpt: "english-competency",
      sari: "ethics",
      citi: "ethics",
      ethics: "ethics",
      integrity: "ethics",
      gpa: "academics",
      grade: "academics",
      dual: "dual-title",
      microbiome: "dual-title",
      intad: "dual-title",
      international: "english-competency",
      contact: "contacts",
      karen: "contacts",
      coordinator: "contacts",
      "without ms": "phd-without-ms",
      "without master": "phd-without-ms",
      "no ms": "phd-without-ms",
      worksheet: "graduation",
      deadline: "graduation",
      form: "graduation",
      register: "registration",
      fdsc: "courses",
    };

    for (const [keyword, topic] of Object.entries(topicMap)) {
      if (q.includes(keyword) && chunk.topic === topic) score += 5;
    }

    // Degree-type matching
    if (studentProfile.degree) {
      const deg = studentProfile.degree;
      if (chunk.degree === "all") score += 1;
      if (deg === "ms" && chunk.degree === "ms") score += 3;
      if (deg === "phd" && (chunk.degree === "phd" || chunk.degree === "phd-with-ms" || chunk.degree === "phd-without-ms")) score += 2;
      if (deg === "phd" && studentProfile.hasMS === true && chunk.degree === "phd-with-ms") score += 4;
      if (deg === "phd" && studentProfile.hasMS === false && chunk.degree === "phd-without-ms") score += 4;
    }

    return { ...chunk, score };
  });

  // Sort by score and return top K
  return scored
    .filter((c) => c.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);
}
