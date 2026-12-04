export interface GrammarQuestion {
  id: number
  prompt: string
  options: string[]
  correctIndex: number
  explanation: string
}

export interface GrammarTestSet {
  id: string
  testNumber: number
  title: string
  topic: string
  duration: number
  difficulty: string
  questions: GrammarQuestion[]
}

export const GRAMMAR_TESTS: GrammarTestSet[] = [
  {
    id: 'g1',
    testNumber: 1,
    title: 'IELTS Grammar — Tenses & Subject-Verb Agreement',
    topic: 'Tenses & Agreement',
    duration: 10,
    difficulty: 'Band 6.5–8.0',
    questions: [
      {
        id: 1,
        prompt: 'The number of students enrolling in online courses ___ risen sharply over the past decade.',
        options: ['A. have', 'B. has', 'C. are', 'D. were'],
        correctIndex: 1,
        explanation: '"The number of + plural noun" takes a singular verb ("has"). ("A number of" takes a plural verb.)',
      },
      {
        id: 2,
        prompt: 'By the time the new metro line opens next year, engineers ___ on it for nearly six years.',
        options: ['A. will have been working', 'B. are working', 'C. worked', 'D. have worked'],
        correctIndex: 0,
        explanation: 'Future perfect continuous ("will have been working") describes an ongoing action continuing up to a specific future point.',
      },
      {
        id: 3,
        prompt: 'Neither the local council nor the residents ___ satisfied with the proposed traffic plan.',
        options: ['A. is', 'B. was', 'C. are', 'D. has been'],
        correctIndex: 2,
        explanation: 'With "neither...nor", the verb agrees with the closer subject ("residents" -> plural "are").',
      },
      {
        id: 4,
        prompt: 'Between 2000 and 2015, carbon emissions in the region ___ steadily before peaking in 2016.',
        options: ['A. increase', 'B. have increased', 'C. increased', 'D. were increasing'],
        correctIndex: 2,
        explanation: 'Completed past time frame ("Between 2000 and 2015") requires the simple past tense ("increased").',
      },
      {
        id: 5,
        prompt: 'Each of the research participants ___ asked to complete a follow-up questionnaire.',
        options: ['A. were', 'B. are', 'C. have been', 'D. was'],
        correctIndex: 3,
        explanation: '"Each of + plural noun" is grammatically singular and requires a singular verb ("was").',
      },
      {
        id: 6,
        prompt: 'Since the policy was introduced in 2020, urban air quality ___ noticeably.',
        options: ['A. improved', 'B. has improved', 'C. improves', 'D. had improved'],
        correctIndex: 1,
        explanation: '"Since + past point in time" connects the past to the present, requiring the present perfect ("has improved").',
      },
      {
        id: 7,
        prompt: 'Every citizen, regardless of income or background, ___ equal access to public healthcare.',
        options: ['A. deserve', 'B. are deserving', 'C. deserves', 'D. have deserved'],
        correctIndex: 2,
        explanation: '"Every citizen" is singular, so the verb must be singular ("deserves"); the parenthetical phrase does not change agreement.',
      },
      {
        id: 8,
        prompt: 'Hardly ___ the lecture begun when the fire alarm went off.',
        options: ['A. had', 'B. has', 'C. did', 'D. was'],
        correctIndex: 0,
        explanation: 'Negative inversion with "Hardly" uses past perfect: "Hardly had [subject] [past participle] when...".',
      },
      {
        id: 9,
        prompt: 'A large proportion of the city’s budget ___ allocated to public transportation.',
        options: ['A. are', 'B. were', 'C. is', 'D. have been'],
        correctIndex: 2,
        explanation: '"Budget" is an uncountable singular noun, so "A large proportion of the city’s budget" takes a singular verb ("is").',
      },
      {
        id: 10,
        prompt: 'If governments ___ earlier in renewable energy, fossil fuel dependency would be lower today.',
        options: ['A. invested', 'B. had invested', 'C. invest', 'D. would invest'],
        correctIndex: 1,
        explanation: 'Mixed conditional (past unreal condition -> present result) uses past perfect ("had invested") in the if-clause.',
      },
    ],
  },
  {
    id: 'g2',
    testNumber: 2,
    title: 'IELTS Grammar — Complex Sentences & Relative Clauses',
    topic: 'Complex Structures',
    duration: 10,
    difficulty: 'Band 7.0–8.5',
    questions: [
      {
        id: 1,
        prompt: 'The museum, ___ was renovated in 2018, now attracts over two million visitors annually.',
        options: ['A. that', 'B. which', 'C. what', 'D. where'],
        correctIndex: 1,
        explanation: 'Non-defining relative clauses (set off by commas) must use "which" for things, never "that".',
      },
      {
        id: 2,
        prompt: '___ the initial cost of solar panels is high, they generate substantial long-term savings.',
        options: ['A. Despite', 'B. However', 'C. Although', 'D. In spite of'],
        correctIndex: 2,
        explanation: '"Although" is a subordinating conjunction followed by a full clause (subject + verb). "Despite" and "In spite of" take noun phrases.',
      },
      {
        id: 3,
        prompt: 'The researchers interviewed 500 commuters, most of ___ reported delays during peak hours.',
        options: ['A. who', 'B. whom', 'C. them', 'D. which'],
        correctIndex: 1,
        explanation: 'After a preposition ("most of"), the object pronoun "whom" is required for people in formal academic writing.',
      },
      {
        id: 4,
        prompt: '___ in 1995, the longitudinal study has provided invaluable insights into childhood nutrition.',
        options: ['A. Launching', 'B. Having launch', 'C. Launched', 'D. To launch'],
        correctIndex: 2,
        explanation: 'A passive participle clause ("Launched in 1995") concisely modifies "the longitudinal study".',
      },
      {
        id: 5,
        prompt: 'Public libraries remain vital community hubs, ___ the rapid growth of digital reading platforms.',
        options: ['A. although', 'B. despite', 'C. even though', 'D. whereas'],
        correctIndex: 1,
        explanation: '"Despite" is followed by a noun phrase ("the rapid growth...").',
      },
      {
        id: 6,
        prompt: 'Not only ___ traffic congestion, but congestion pricing also funds cleaner buses.',
        options: ['A. it reduces', 'B. reduces it', 'C. does it reduce', 'D. it does reduce'],
        correctIndex: 2,
        explanation: 'Starting a sentence with "Not only" requires subject-auxiliary inversion ("does it reduce").',
      },
      {
        id: 7,
        prompt: 'The neighbourhood ___ I grew up has transformed into a bustling commercial district.',
        options: ['A. which', 'B. where', 'C. that', 'D. whose'],
        correctIndex: 1,
        explanation: '"Where" introduces a relative clause referring to a place ("in which I grew up").',
      },
      {
        id: 8,
        prompt: 'Students ___ native language is not English often benefit from targeted academic writing support.',
        options: ['A. who', 'B. whom', 'C. whose', 'D. which'],
        correctIndex: 2,
        explanation: '"Whose" is the possessive relative pronoun ("the students’ native language").',
      },
      {
        id: 9,
        prompt: '___ more people work remotely, demand for suburban housing has risen.',
        options: ['A. Due to', 'B. As', 'C. Because of', 'D. Owing to'],
        correctIndex: 1,
        explanation: '"As" is a conjunction followed by a clause ("more people work remotely"). "Due to/Because of/Owing to" take noun phrases.',
      },
      {
        id: 10,
        prompt: 'What policymakers need to address ___ the widening gap between rural and urban infrastructure.',
        options: ['A. are', 'B. is', 'C. were', 'D. have been'],
        correctIndex: 1,
        explanation: 'A cleft "What..." noun clause functions as a singular subject and takes a singular verb ("is").',
      },
    ],
  },
  {
    id: 'g3',
    testNumber: 3,
    title: 'IELTS Grammar — Conditionals, Modals & Passive Voice',
    topic: 'Modals & Passive',
    duration: 10,
    difficulty: 'Band 6.5–8.0',
    questions: [
      {
        id: 1,
        prompt: 'Strict regulations ___ be enforced if cities are to meet their 2030 emissions targets.',
        options: ['A. must', 'B. might', 'C. ought', 'D. would'],
        correctIndex: 0,
        explanation: '"Must" expresses strong necessity without "to" ("ought" requires "to").',
      },
      {
        id: 2,
        prompt: 'Once the raw data ___, the findings are compiled into an annual report.',
        options: ['A. analyses', 'B. is analysed', 'C. are analysing', 'D. has analysing'],
        correctIndex: 1,
        explanation: 'Process descriptions in Task 1 frequently use the present simple passive ("is analysed").',
      },
      {
        id: 3,
        prompt: '___ the government to subsidise electric vehicles, adoption rates would accelerate.',
        options: ['A. If', 'B. Were', 'C. Should', 'D. Had'],
        correctIndex: 1,
        explanation: 'Inverted second conditional: "Were [subject] to [verb], [subject] would [verb]".',
      },
      {
        id: 4,
        prompt: 'The historic bridge is believed ___ built in the late eighteenth century.',
        options: ['A. to be', 'B. to have been', 'C. having been', 'D. that it was'],
        correctIndex: 1,
        explanation: 'Passive reporting structure referring to a past event uses the perfect infinitive passive ("to have been built").',
      },
      {
        id: 5,
        prompt: 'Had the warning been issued earlier, the coastal damage ___ minimised.',
        options: ['A. could have been', 'B. can be', 'C. will have been', 'D. could be'],
        correctIndex: 0,
        explanation: 'Third conditional passive ("Had..., ... could have been + past participle") describes an unreal past outcome.',
      },
      {
        id: 6,
        prompt: 'All plastic waste ___ to a sorting facility before being shredded and washed.',
        options: ['A. transports', 'B. is transported', 'C. transporting', 'D. has transport'],
        correctIndex: 1,
        explanation: 'Passive voice ("is transported") is needed because "plastic waste" receives the action.',
      },
      {
        id: 7,
        prompt: 'You ___ submitted the application yesterday; the deadline has been extended until Friday.',
        options: ['A. mustn’t have', 'B. needn’t have', 'C. couldn’t have', 'D. shouldn’t'],
        correctIndex: 1,
        explanation: '"Needn’t have + past participle" means an action was done in the past even though it was unnecessary.',
      },
      {
        id: 8,
        prompt: 'Provided that funding ___ secured, construction will commence in autumn.',
        options: ['A. is', 'B. will be', 'C. was', 'D. would be'],
        correctIndex: 0,
        explanation: 'In conditional clauses introduced by "Provided that", use present simple ("is") for future reference.',
      },
      {
        id: 9,
        prompt: 'Public spending on preventative healthcare ought ___ prioritised over emergency care.',
        options: ['A. be', 'B. to be', 'C. being', 'D. been'],
        correctIndex: 1,
        explanation: '"Ought" is followed by "to + infinitive" ("ought to be prioritised").',
      },
      {
        id: 10,
        prompt: 'No sooner had the survey been published ___ debate erupted among economists.',
        options: ['A. when', 'B. than', 'C. that', 'D. then'],
        correctIndex: 1,
        explanation: 'The correlative pair is "No sooner ... than ...".',
      },
    ],
  },
  {
    id: 'g4',
    testNumber: 4,
    title: 'IELTS Grammar — Articles, Prepositions & Collocations',
    topic: 'Academic Accuracy',
    duration: 10,
    difficulty: 'Band 6.5–8.5',
    questions: [
      {
        id: 1,
        prompt: '___ university education is often viewed as a pathway to higher earning potential.',
        options: ['A. A', 'B. An', 'C. The', 'D. (No article)'],
        correctIndex: 0,
        explanation: '"University" starts with a consonant /j/ sound ("yoo-"), so it takes "A", not "An".',
      },
      {
        id: 2,
        prompt: 'There was a significant increase ___ the percentage of households owning electric cars.',
        options: ['A. on', 'B. in', 'C. at', 'D. to'],
        correctIndex: 1,
        explanation: 'The noun "increase" collocates with "in" before the thing that increased ("an increase in the percentage").',
      },
      {
        id: 3,
        prompt: 'The report highlights the urgent need ___ affordable housing in major cities.',
        options: ['A. of', 'B. for', 'C. to', 'D. about'],
        correctIndex: 1,
        explanation: 'The noun "need" takes the preposition "for" ("need for affordable housing").',
      },
      {
        id: 4,
        prompt: '___ elderly are disproportionately affected by extreme heatwaves.',
        options: ['A. An', 'B. The', 'C. A', 'D. (No article)'],
        correctIndex: 1,
        explanation: '"The + adjective" ("The elderly") refers to a whole group of people in general.',
      },
      {
        id: 5,
        prompt: 'Spending on renewable energy accounted ___ nearly 35% of total investment.',
        options: ['A. to', 'B. of', 'C. for', 'D. with'],
        correctIndex: 2,
        explanation: 'The phrasal verb "account for" means to make up a proportion of a total.',
      },
      {
        id: 6,
        prompt: 'Compared ___ 1990, the literacy rate in 2020 was substantially higher.',
        options: ['A. than', 'B. with', 'C. from', 'D. against of'],
        correctIndex: 1,
        explanation: '"Compared with" (or "compared to") is standard; "compared than" is a common IELTS error.',
      },
      {
        id: 7,
        prompt: 'Access ___ reliable high-speed internet is essential for remote learning.',
        options: ['A. for', 'B. of', 'C. to', 'D. in'],
        correctIndex: 2,
        explanation: 'The noun "access" collocates with "to" ("access to reliable internet").',
      },
      {
        id: 8,
        prompt: 'The findings are consistent ___ previous studies conducted in Europe.',
        options: ['A. to', 'B. with', 'C. for', 'D. by'],
        correctIndex: 1,
        explanation: '"Consistent" collocates with "with" ("consistent with previous studies").',
      },
      {
        id: 9,
        prompt: '___ information gathered from the survey was anonymised before analysis.',
        options: ['A. An', 'B. Many', 'C. The', 'D. Several'],
        correctIndex: 2,
        explanation: '"Information" is uncountable, so "An/Many/Several" are incorrect; "The information" specifies the survey data.',
      },
      {
        id: 10,
        prompt: 'Governments should invest heavily ___ vocational training programmes.',
        options: ['A. on', 'B. at', 'C. in', 'D. for'],
        correctIndex: 2,
        explanation: '"Invest" collocates with "in" ("invest in vocational training").',
      },
    ],
  },
]
