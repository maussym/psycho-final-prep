/**
 * All 189 exam questions, each with one correct answer and three plausible
 * same-topic distractors. To edit content:
 *  - Keep the `id` stable. Persisted per-question stats are keyed by id.
 *  - Distractors should stay in the same topic family, length, and register
 *    as the correct answer so position/length is never a tell.
 *  - Options are shuffled per render — don't assume any order.
 */

import type { Question } from "./types";

export const QUESTIONS: Question[] = [
  {
    id: 1,
    block: "Conflict",
    question: "What is a conflict?",
    answer:
      "A clash between two or more interdependent parties who perceive incompatible goals, scarce resources, or clashing values.",
    distractors: [
      "A neutral discussion between strangers about overlapping personal preferences that has no real consequences.",
      "A psychological defense mechanism in which a person redirects frustration onto a less threatening target.",
      "A short-lived emotional reaction that emerges whenever a person feels misunderstood by another person.",
    ],
  },
  {
    id: 2,
    block: "History & Fundamentals",
    question:
      "When did psychology emerge as an independent experimental field of study?",
    answer: "In 1879.",
    distractors: ["In 1789.", "In 1890.", "In 1900."],
  },
  {
    id: 3,
    block: "History & Fundamentals",
    question:
      "Who was responsible for establishing the first psychological laboratory?",
    answer: "Wilhelm Wundt, in Leipzig, Germany.",
    distractors: [
      "William James, at Harvard University in the United States.",
      "Sigmund Freud, in Vienna, Austria.",
      "Edward Titchener, at Cornell University in the United States.",
    ],
  },
  {
    id: 4,
    block: "Freud & Psychoanalysis",
    question: "What is the unconscious?",
    answer:
      "The layer of the mind holding thoughts, memories, impulses, and desires outside conscious awareness that still influence behavior.",
    distractors: [
      "The portion of the mind that contains information we are actively focused on at any given moment.",
      "The brain region responsible for processing sensory input and coordinating voluntary motor actions.",
      "The set of automatic physical reflexes the body executes without input from higher brain centers.",
    ],
  },
  {
    id: 5,
    block: "Motivation",
    question: "What is Herzberg's two-factor theory?",
    answer:
      "Motivators (growth, achievement) raise job satisfaction; hygiene factors (salary, working conditions) only prevent dissatisfaction.",
    distractors: [
      "A model that places physiological, safety, belonging, esteem, and self-actualization needs in a strict pyramid.",
      "A theory dividing motivation into expectancy, instrumentality, and valence components shaping effort.",
      "A framework grouping human needs into existence, relatedness, and growth categories that can run in parallel.",
    ],
  },
  {
    id: 6,
    block: "Motivation",
    question: "What is self-motivation?",
    answer:
      "The internal drive to initiate, direct, and sustain goal-oriented behavior without external reinforcement.",
    distractors: [
      "The pressure exerted by peers, supervisors, or social norms that prompts a person to perform a task.",
      "A temporary burst of energy triggered by an unexpected reward or social recognition for an action.",
      "An automatic biological response to stress that mobilizes the body for fight-or-flight behavior.",
    ],
  },
  {
    id: 7,
    block: "Motivation",
    question:
      "According to Viktor Frankl's logotherapy, what is the primary motivation in human life?",
    answer: 'The search for meaning ("will to meaning").',
    distractors: [
      'The pursuit of pleasure and avoidance of pain ("will to pleasure").',
      'The drive for social power and superiority over others ("will to power").',
      "The fulfillment of unconscious sexual and aggressive instincts.",
    ],
  },
  {
    id: 8,
    block: "Self-Regulation",
    question:
      "According to existential psychology, what is the term used to describe the anxiety and unease that arises from awareness of one's own mortality?",
    answer: "Existential anxiety (existential dread).",
    distractors: [
      "Generalized anxiety disorder, a chronic worry across many everyday domains.",
      "Social anxiety, the persistent fear of negative evaluation in social settings.",
      "Separation anxiety, the distress triggered by being apart from primary attachment figures.",
    ],
  },
  {
    id: 9,
    block: "Self-Regulation",
    question: "How is a worldview formed?",
    answer:
      "Through integration of values, social norms, beliefs, and interactions within one's micro- and macro-social environments.",
    distractors: [
      "Exclusively through inherited genetic predispositions shaped by evolutionary pressures over time.",
      "Primarily through formal academic instruction received during early childhood and adolescence.",
      "Through deliberate philosophical study conducted independently of cultural or social influences.",
    ],
  },
  {
    id: 10,
    block: "Self-Regulation",
    question: "How can stress impact physical health?",
    answer:
      "It can cause psychosomatic disorders, turning mental distress into real physical symptoms and illnesses.",
    distractors: [
      "It enhances immune function and accelerates recovery from physical injuries over time.",
      "It has no measurable influence on physical health unless combined with a poor diet.",
      "It primarily affects cognitive performance but leaves all bodily systems unaffected.",
    ],
  },
  {
    id: 11,
    block: "Approaches & Perspectives",
    question:
      "An experiment that was conducted to find out whether social behavior can be learned by observing the actions of others when the behavior results in reward or punishment. Choose the right option.",
    answer: "Bandura's Bobo Doll Experiment (Social Learning Theory).",
    distractors: [
      "Pavlov's Dog Experiment on classical conditioning of salivation.",
      "Skinner's Box Experiment on operant conditioning with rats and pigeons.",
      "Milgram's Obedience Experiment on compliance with authority figures.",
    ],
  },
  {
    id: 12,
    block: "Approaches & Perspectives",
    question:
      "What approach in psychology developed as a rebellion against what some psychologists considered the limitations of behaviorist and psychodynamic psychology?",
    answer: "The Humanistic perspective.",
    distractors: [
      "The Cognitive perspective.",
      "The Biological perspective.",
      "The Evolutionary perspective.",
    ],
  },
  {
    id: 13,
    block: "Approaches & Perspectives",
    question:
      "Researchers in this field use techniques such as twin studies and adoption studies to investigate the role of biology in shaping psychological characteristics and outcomes. What approach is it?",
    answer: "The Biological approach (behavioral genetics).",
    distractors: [
      "The Sociocultural approach.",
      "The Humanistic approach.",
      "The Psychodynamic approach.",
    ],
  },
  {
    id: 14,
    block: "Motivation",
    question: 'What does the term "motivation" refer to?',
    answer:
      "The system of needs, motives, and internal processes that prompt and guide an organism to act toward a goal.",
    distractors: [
      "The conscious decision to perform a single task at a specific point in time and in a specific place.",
      "The capacity to remember and recall past experiences that have influenced one's previous behavior.",
      "The ability to perceive and respond to physical stimuli in the immediate sensory environment.",
    ],
  },
  {
    id: 15,
    block: "Motivation",
    question:
      "Which of the following theories focuses on understanding what individuals need in order to explain their motivation?",
    answer: "Content theories (Maslow, Herzberg, Alderfer, McClelland).",
    distractors: [
      "Process theories (Vroom's expectancy, Adams's equity, Locke's goal-setting).",
      "Reinforcement theories (Skinner's operant conditioning applied to the workplace).",
      "Cognitive dissonance theories rooted in the work of Leon Festinger.",
    ],
  },
  {
    id: 16,
    block: "Motivation",
    question:
      "According to Herzberg's two-factor theory, which of the following is considered a hygiene factor rather than a motivator?",
    answer: "Salary and working conditions.",
    distractors: [
      "Personal growth and learning new skills on the job.",
      "Recognition for achievement and outstanding performance.",
      "The intrinsic interest and challenge of the work itself.",
    ],
  },
  {
    id: 17,
    block: "Motivation",
    question:
      "Which of the following is NOT one of the three needs in McClelland's acquired-needs theory?",
    answer: "Self-actualization.",
    distractors: [
      "Need for Achievement.",
      "Need for Affiliation.",
      "Need for Power.",
    ],
  },
  {
    id: 18,
    block: "Freud & Psychoanalysis",
    question:
      "According to Freud, which psychological process is responsible for keeping unacceptable urges and desires in the unconscious mind?",
    answer: "Repression.",
    distractors: ["Projection.", "Rationalization.", "Sublimation."],
  },
  {
    id: 19,
    block: "Freud & Psychoanalysis",
    question:
      "According to Freud, what is the term for the process that keeps unacceptable urges and desires in the unconscious mind, which may sometimes reveal themselves through unintended speech errors?",
    answer: "Repression.",
    distractors: ["Denial.", "Displacement.", "Reaction formation."],
  },
  {
    id: 20,
    block: "Freud & Psychoanalysis",
    question:
      "According to Freud, what is the main purpose of ego defense mechanisms?",
    answer:
      "To reduce anxiety by distorting reality, protecting the ego from conflict between the Id and Superego.",
    distractors: [
      "To strengthen the superego by enforcing moral judgments and societal rules without compromise.",
      "To express unconscious sexual and aggressive urges in their original, uncensored form.",
      "To enhance conscious problem-solving by improving rational analysis of external events.",
    ],
  },
  {
    id: 21,
    block: "Freud & Psychoanalysis",
    question:
      "According to Freud's theory, in each psychosexual stage of development, a child's pleasure-seeking urges are focused on different areas of the body. What are these areas called?",
    answer: "Erogenous zones.",
    distractors: ["Libidinal nodes.", "Pleasure receptors.", "Sensory cortices."],
  },
  {
    id: 22,
    block: "Personality Theories",
    question:
      "According to Alfred Adler, what is the term for a person's feelings that they lack worth and don't measure up to the standards of others or society?",
    answer: "Inferiority complex.",
    distractors: [
      "Superiority complex.",
      "Oedipus complex.",
      "Persona complex.",
    ],
  },
  {
    id: 23,
    block: "Personality Theories",
    question:
      "What is a major difference between Adler's theory and Freud's theory?",
    answer:
      "Adler focused on social drives, conscious cooperation, and future goals, whereas Freud emphasized instinctual sexual/aggressive drives and the unconscious.",
    distractors: [
      "Adler focused entirely on childhood sexual stages, while Freud rejected the influence of early experience.",
      "Adler used only biological evidence, while Freud relied exclusively on cross-cultural anthropological studies.",
      "Adler denied the existence of the unconscious altogether, while Freud denied the role of any social factors.",
    ],
  },
  {
    id: 24,
    block: "Self-Regulation",
    question: "What is self-regulation?",
    answer:
      "The capacity to manage, monitor, and adapt one's emotions, thoughts, and behaviors to achieve long-term goals.",
    distractors: [
      "The natural physiological process by which the body maintains a stable internal temperature and pH.",
      "The unconscious set of defense mechanisms that automatically protect the ego from anxiety.",
      "The external system of rules and rewards used by authorities to control group behavior over time.",
    ],
  },
  {
    id: 25,
    block: "Self-Regulation",
    question: "Which of the following is an example of self-regulation?",
    answer:
      "Pausing to take a breath and reappraise a situation before reacting in anger.",
    distractors: [
      "Acting on every emotional impulse the moment it arises without reflection.",
      "Blaming external circumstances for one's own behavioral choices and outcomes.",
      "Following an instruction from a supervisor without examining one's own response.",
    ],
  },
  {
    id: 26,
    block: "Self-Regulation",
    question:
      "Which of the following is a characteristic of individuals with strong self-regulation skills?",
    answer: "High emotional control, adaptability, resilience, and impulse control.",
    distractors: [
      "Frequent emotional outbursts, low frustration tolerance, and rigid thinking patterns.",
      "Strong preference for routine, avoidance of new situations, and high social anxiety.",
      "Heavy reliance on external rewards and constant supervision to maintain steady behavior.",
    ],
  },
  {
    id: 27,
    block: "Approaches & Perspectives",
    question: "Which area does social psychology primarily focus on?",
    answer:
      "How an individual's thoughts, feelings, and behaviors are influenced by the social environment and the presence of others.",
    distractors: [
      "How neurochemical processes inside the brain give rise to individual mental states and traits.",
      "How abnormal behavior patterns develop and how clinical disorders can best be treated.",
      "How children acquire language, memory, and reasoning abilities across the early lifespan.",
    ],
  },
  {
    id: 28,
    block: "History & Fundamentals",
    question: "How would you define consciousness?",
    answer:
      "An individual's continuous, subjective awareness of internal states, emotions, and external surroundings.",
    distractors: [
      "The set of automatic, reflexive responses the body produces in reaction to physical stimuli.",
      "The repository of forgotten memories that resurface only under hypnosis or guided therapy.",
      "The biological mechanism that regulates the body's circadian rhythms and daily sleep cycles.",
    ],
  },
  {
    id: 29,
    block: "Freud & Psychoanalysis",
    question: "What is the unconscious?",
    answer:
      "A deep reservoir of thoughts, feelings, primitive drives, and hidden memories operating beneath conscious awareness.",
    distractors: [
      "A short-term mental workspace used to hold information while it is actively being processed.",
      "A specialized brain network dedicated to encoding and retrieving long-term verbal memories.",
      "An emotional state of low arousal that occurs only during the deepest stages of dreamless sleep.",
    ],
  },
  {
    id: 30,
    block: "Freud & Psychoanalysis",
    question: 'Who first coined the term "unconscious"?',
    answer: "Sigmund Freud.",
    distractors: ["Carl Jung.", "Wilhelm Wundt.", "William James."],
  },
  {
    id: 31,
    block: "Freud & Psychoanalysis",
    question: "Which method of psychotherapy was developed by Sigmund Freud?",
    answer: "Psychoanalysis.",
    distractors: [
      "Cognitive-behavioral therapy.",
      "Gestalt therapy.",
      "Client-centered therapy.",
    ],
  },
  {
    id: 32,
    block: "Freud & Psychoanalysis",
    question: "What are the functions of the Id?",
    answer:
      "It operates on the pleasure principle, demanding immediate gratification of basic instinctual and aggressive desires.",
    distractors: [
      "It enforces moral standards and internalized parental ideals, judging actions as right or wrong.",
      "It applies the reality principle to mediate between inner impulses and external constraints.",
      "It processes conscious sensory information and coordinates voluntary movement and speech.",
    ],
  },
  {
    id: 33,
    block: "Freud & Psychoanalysis",
    question: "What are the functions of the Superego?",
    answer:
      "It acts as the moral conscience, internalizing societal norms and ideals to judge behavior as right or wrong.",
    distractors: [
      "It seeks the immediate satisfaction of primitive sexual and aggressive impulses without restraint.",
      "It mediates between inner drives and reality, choosing realistic ways to satisfy needs.",
      "It governs autonomic functions such as heart rate, breathing, and digestion in the body.",
    ],
  },
  {
    id: 34,
    block: "Personality Theories",
    question: "What are the types of temperament?",
    answer: "Sanguine, Choleric, Melancholic, and Phlegmatic.",
    distractors: [
      "Introvert, Extrovert, Ambivert, and Omnivert.",
      "Thinker, Feeler, Sensor, and Intuitor.",
      "Alpha, Beta, Gamma, and Delta types.",
    ],
  },
  {
    id: 35,
    block: "Freud & Psychoanalysis",
    question: "In Freudian theory, how is the human mind structured?",
    answer:
      "As Id, Ego, and Superego, across the conscious, preconscious, and unconscious levels.",
    distractors: [
      "As thinking, feeling, and willing, divided into sensory, motor, and associative regions.",
      "As cognition, affect, and behavior, organized along the sympathetic and parasympathetic systems.",
      "As Persona, Shadow, and Anima/Animus, embedded in the personal and collective unconscious.",
    ],
  },
  {
    id: 36,
    block: "Motivation",
    question:
      "Who explained motivation through the satisfaction of needs arranged in a hierarchical order?",
    answer: "Abraham Maslow.",
    distractors: [
      "Frederick Herzberg.",
      "David McClelland.",
      "Clayton Alderfer.",
    ],
  },
  {
    id: 37,
    block: "Motivation",
    question: "What is Herzberg's two-factor theory?",
    answer:
      "A framework separating workplace motivation into internal motivators and external hygiene factors.",
    distractors: [
      "A model that ranks human needs in a five-step pyramid from physiological to self-actualization.",
      "A theory that explains effort as a product of expectancy, instrumentality, and valence.",
      "A framework that distinguishes between intrinsic and extrinsic learning reinforcement schedules.",
    ],
  },
  {
    id: 38,
    block: "Motivation",
    question: "What is considered the best kind of motivation?",
    answer: "Intrinsic motivation.",
    distractors: [
      "Extrinsic motivation.",
      "Coercive motivation.",
      "Negative motivation.",
    ],
  },
  {
    id: 39,
    block: "History & Fundamentals",
    question:
      "What is the term used to describe the changes in physical, cognitive, and socioemotional processes that occur throughout an individual's lifespan?",
    answer: "Lifespan development.",
    distractors: [
      "Behavioral conditioning.",
      "Cognitive restructuring.",
      "Personality differentiation.",
    ],
  },
  {
    id: 40,
    block: "Motivation",
    question: "According to Maslow's hierarchy of needs, what is the highest level?",
    answer: "Self-actualization.",
    distractors: [
      "Esteem needs.",
      "Belonging and love needs.",
      "Safety and security needs.",
    ],
  },
  {
    id: 41,
    block: "Emotions & EI",
    question:
      "What was the focus of one of the initial studies conducted by Darwin regarding the recognition of emotions in faces?",
    answer:
      "The evolutionary universality of facial expressions of basic emotions across cultures.",
    distractors: [
      "The role of cultural learning in shaping completely unique facial expressions in each society.",
      "The neurological pathways linking specific facial muscles to memory centers in the brain.",
      "The development of voluntary facial control in children between the ages of two and seven.",
    ],
  },
  {
    id: 42,
    block: "History & Fundamentals",
    question: "How would you define the psyche?",
    answer:
      "The totality of the human mind, encompassing both conscious awareness and unconscious processes.",
    distractors: [
      "The physical structure of the brain, including neurons, synapses, and the cerebral cortex.",
      "The set of inherited reflexes present in human beings at the moment of birth.",
      "The collection of social roles a person performs across different stages of life.",
    ],
  },
  {
    id: 43,
    block: "Emotions & EI",
    question: "How many basic emotions are typically recognized in psychology?",
    answer: "Eight (Robert Plutchik's classification).",
    distractors: [
      "Four basic emotions.",
      "Six basic emotions (Paul Ekman's classification).",
      "Twelve basic emotions.",
    ],
  },
  {
    id: 44,
    block: "Emotions & EI",
    question:
      "Which basic emotion is associated with the fight-or-flight response?",
    answer: "Fear.",
    distractors: ["Joy.", "Disgust.", "Surprise."],
  },
  {
    id: 45,
    block: "Approaches & Perspectives",
    question:
      "What approach to psychology was formulated by John B. Watson in 1913?",
    answer: "Behaviorism.",
    distractors: ["Structuralism.", "Functionalism.", "Gestalt psychology."],
  },
  {
    id: 46,
    block: "History & Fundamentals",
    question: 'The term "psychology" originates from the…',
    answer: "Greek words psyche (soul) and logos (study).",
    distractors: [
      "Latin words psyche (mind) and logia (knowledge).",
      "Greek words bios (life) and logos (study).",
      "Latin words anima (spirit) and scientia (science).",
    ],
  },
  {
    id: 47,
    block: "Personality Theories",
    question:
      "What concept did Carl Jung introduce to describe the part of the unconscious mind shared among beings of the same species?",
    answer: "The collective unconscious.",
    distractors: [
      "The personal unconscious.",
      "The shadow self.",
      "The preconscious mind.",
    ],
  },
  {
    id: 48,
    block: "Approaches & Perspectives",
    question:
      "During the first half of the 20th century, behaviorists proposed that all learning came from direct experience through association and reinforcement. Bandura's theory argued that direct reinforcement could not account for all learning. What is Bandura's theory called?",
    answer: "Social Learning Theory (later Social Cognitive Theory).",
    distractors: [
      "Classical Conditioning Theory.",
      "Operant Conditioning Theory.",
      "Cognitive Dissonance Theory.",
    ],
  },
  {
    id: 49,
    block: "Approaches & Perspectives",
    question:
      "An experiment that was conducted to find out whether social behavior can be learned by observing the actions of others when the behavior results in reward or punishment. Choose the right option.",
    answer: "The Bobo Doll Experiment.",
    distractors: [
      "The Stanford Prison Experiment.",
      "The Little Albert Experiment.",
      "The Asch Conformity Experiment.",
    ],
  },
  {
    id: 50,
    block: "Approaches & Perspectives",
    question:
      "What approach in psychology developed as a rebellion against what some psychologists considered the limitations of behaviorist and psychodynamic psychology?",
    answer: "Humanistic psychology.",
    distractors: [
      "Cognitive psychology.",
      "Evolutionary psychology.",
      "Positive psychology.",
    ],
  },
  {
    id: 51,
    block: "Approaches & Perspectives",
    question:
      "Researchers in this field use techniques such as twin studies and adoption studies to investigate the role of biology in shaping psychological characteristics and outcomes. What approach is it?",
    answer: "The Biological approach / behavioral genetics.",
    distractors: [
      "The Cultural approach.",
      "The Behaviorist approach.",
      "The Cognitive approach.",
    ],
  },
  {
    id: 52,
    block: "History & Fundamentals",
    question: "What is psychology?",
    answer: "The scientific study of the mind and behavior.",
    distractors: [
      "The philosophical analysis of moral reasoning and free will.",
      "The biological study of the brain and central nervous system.",
      "The clinical treatment of mental illness through medication.",
    ],
  },
  {
    id: 53,
    block: "History & Fundamentals",
    question:
      'The root of the word "psychology" comes from Greek and originally referred to:',
    answer: "The study of the soul.",
    distractors: [
      "The study of behavior.",
      "The study of the brain.",
      "The study of dreams.",
    ],
  },
  {
    id: 54,
    block: "History & Fundamentals",
    question:
      "Which two Greek philosophers are mentioned as early foundations for psychology?",
    answer: "Plato and Aristotle.",
    distractors: [
      "Socrates and Pythagoras.",
      "Hippocrates and Galen.",
      "Epicurus and Zeno.",
    ],
  },
  {
    id: 55,
    block: "History & Fundamentals",
    question:
      "Who is considered to have created the first psychology lab in Leipzig, Germany, in 1879?",
    answer: "Wilhelm Wundt.",
    distractors: ["William James.", "Sigmund Freud.", "Ivan Pavlov."],
  },
  {
    id: 56,
    block: "History & Fundamentals",
    question:
      'Who published the seminal book "Principles of Psychology" in 1890?',
    answer: "William James.",
    distractors: ["Wilhelm Wundt.", "Edward Titchener.", "John B. Watson."],
  },
  {
    id: 57,
    block: "Approaches & Perspectives",
    question:
      "Which psychological perspective focuses on unconscious thoughts, feelings, memories, and early childhood experiences?",
    answer: "The Psychodynamic perspective.",
    distractors: [
      "The Behavioral perspective.",
      "The Cognitive perspective.",
      "The Humanistic perspective.",
    ],
  },
  {
    id: 58,
    block: "Approaches & Perspectives",
    question:
      "Which perspective places emphasis on the individual's potential for personal growth?",
    answer: "The Humanistic perspective.",
    distractors: [
      "The Psychodynamic perspective.",
      "The Biological perspective.",
      "The Sociocultural perspective.",
    ],
  },
  {
    id: 59,
    block: "Approaches & Perspectives",
    question:
      "Which perspective studies mental processes, including perception, thinking, memory, and judgments?",
    answer: "The Cognitive perspective.",
    distractors: [
      "The Behavioral perspective.",
      "The Humanistic perspective.",
      "The Evolutionary perspective.",
    ],
  },
  {
    id: 60,
    block: "Personality Theories",
    question: 'What is "personality"?',
    answer:
      "The unique, enduring, relatively stable pattern of thoughts, emotions, and behaviors that defines an individual.",
    distractors: [
      "A temporary mood state that fluctuates from day to day in response to the immediate environment.",
      "The complete record of every social role a person performs in their lifetime so far.",
      "A short-term reaction style triggered only by emotionally significant external events.",
    ],
  },
  {
    id: 61,
    block: "Personality Theories",
    question: "Which option is NOT a typical influence on personality?",
    answer: "Daily horoscope readings.",
    distractors: [
      "Genetic inheritance.",
      "Family upbringing.",
      "Cultural environment.",
    ],
  },
  {
    id: 62,
    block: "Personality Theories",
    question:
      "Which set correctly lists five broad personality dimensions often studied in modern psychology?",
    answer:
      "Openness, Conscientiousness, Extraversion, Agreeableness, Neuroticism.",
    distractors: [
      "Sanguine, Choleric, Melancholic, Phlegmatic, Balanced.",
      "Id, Ego, Superego, Persona, Shadow.",
      "Achievement, Affiliation, Power, Autonomy, Security.",
    ],
  },
  {
    id: 63,
    block: "Personality Theories",
    question:
      "Which of the following is an example of a trait often measured in personality questionnaires?",
    answer: "Extraversion.",
    distractors: ["Reaction time.", "Visual acuity.", "Body temperature."],
  },
  {
    id: 64,
    block: "Self-Regulation",
    question:
      "Which aspect would usually NOT be included when we talk about self-regulation?",
    answer: "Involuntary physiological reflexes such as blinking or digestion.",
    distractors: [
      "Conscious control of attention and focus during a task.",
      "Deliberate regulation of one's emotional responses to stress.",
      "Adjustment of behavior to align with long-term personal goals.",
    ],
  },
  {
    id: 65,
    block: "Self-Regulation",
    question: "Which quality is typical for a person with good self-regulation?",
    answer: "Impulse control.",
    distractors: ["Impulsivity.", "Emotional reactivity.", "Rigid thinking."],
  },
  {
    id: 66,
    block: "Motivation",
    question: "Which example illustrates intrinsic motivation?",
    answer:
      "Doing an activity purely for enjoyment, curiosity, or personal fulfillment.",
    distractors: [
      "Working overtime in order to receive a bonus payment at the end of the month.",
      "Studying for an exam in order to avoid a poor grade and parental disappointment.",
      "Volunteering for a project mainly to gain public recognition from colleagues.",
    ],
  },
  {
    id: 67,
    block: "Motivation",
    question: "Which example illustrates extrinsic motivation?",
    answer: "Studying hard to earn a high grade or scholarship reward.",
    distractors: [
      "Practicing an instrument because playing it brings deep personal joy.",
      "Reading a book purely out of interest in the subject matter itself.",
      "Solving a puzzle for the satisfaction of figuring out how it works.",
    ],
  },
  {
    id: 68,
    block: "Motivation",
    question: "Which need belongs to the basic level in Maslow's hierarchy?",
    answer: "Physiological needs (food, water, sleep, warmth).",
    distractors: [
      "Esteem needs (recognition and respect).",
      "Belonging needs (friendship and intimacy).",
      "Self-actualization needs (personal growth).",
    ],
  },
  {
    id: 69,
    block: "Motivation",
    question:
      "In expectancy theory, which sequence describes the logic of motivation?",
    answer:
      "Expectancy (Effort → Performance) → Instrumentality (Performance → Reward) → Valence (value of the reward).",
    distractors: [
      "Stimulus → Response → Reinforcement → Repeated behavior.",
      "Need arousal → Tension → Drive → Goal-directed action → Need satisfaction.",
      "Physiological → Safety → Belonging → Esteem → Self-actualization.",
    ],
  },
  {
    id: 70,
    block: "Freud & Psychoanalysis",
    question:
      "According to Freud, which structure of personality operates on the pleasure principle?",
    answer: "The Id.",
    distractors: ["The Ego.", "The Superego.", "The Persona."],
  },
  {
    id: 71,
    block: "Freud & Psychoanalysis",
    question: "What is the main function of the ego in Freud's theory?",
    answer:
      "Operating on the reality principle, it mediates between the Id, the Superego, and external reality.",
    distractors: [
      "It enforces moral standards by punishing the self with guilt for any forbidden impulses.",
      "It seeks immediate gratification of all instinctual urges regardless of external consequences.",
      "It stores all forgotten childhood memories until they are recalled during dreaming.",
    ],
  },
  {
    id: 72,
    block: "Freud & Psychoanalysis",
    question:
      "Which statement best describes the superego in Freud's model?",
    answer:
      "It is the internalized moral authority that holds ideals from parents and society and pushes the ego toward moral perfection.",
    distractors: [
      "It is the impulsive, instinctual component that demands immediate satisfaction of basic needs.",
      "It is the realistic mediator that balances drives, conscience, and the external environment.",
      "It is the conscious thinking part of the mind responsible for logic and verbal reasoning.",
    ],
  },
  {
    id: 73,
    block: "Freud & Psychoanalysis",
    question:
      "Which of the following is an example of a defense mechanism according to Freud?",
    answer: "Projection.",
    distractors: [
      "Habituation.",
      "Reinforcement.",
      "Operant conditioning.",
    ],
  },
  {
    id: 74,
    block: "Personality Theories",
    question:
      "What term did Adler use to describe an unhealthy need to dominate others due to overcompensation?",
    answer: "Superiority complex.",
    distractors: [
      "Inferiority complex.",
      "Oedipus complex.",
      "Electra complex.",
    ],
  },
  {
    id: 75,
    block: "Personality Theories",
    question:
      "What did Carl Jung call the shared, inherited reservoir of memories from our species' history?",
    answer: "The collective unconscious.",
    distractors: [
      "The personal unconscious.",
      "The id reservoir.",
      "The cultural superego.",
    ],
  },
  {
    id: 76,
    block: "Personality Theories",
    question:
      "Which theorist is most strongly associated with the concept of reciprocal determinism?",
    answer: "Albert Bandura.",
    distractors: ["B. F. Skinner.", "Carl Rogers.", "Abraham Maslow."],
  },
  {
    id: 77,
    block: "Personality Theories",
    question:
      "In Bandura's theory, which term refers to a person's belief in their ability to achieve goals?",
    answer: "Self-efficacy.",
    distractors: [
      "Self-actualization.",
      "Self-concept.",
      "Self-esteem.",
    ],
  },
  {
    id: 78,
    block: "Personality Theories",
    question:
      "Which theorist is most strongly associated with the concept of self-actualization as a hierarchy's highest need?",
    answer: "Abraham Maslow.",
    distractors: ["Carl Rogers.", "Sigmund Freud.", "Carl Jung."],
  },
  {
    id: 79,
    block: "Personality Theories",
    question:
      "Which humanistic theorist emphasized unconditional positive regard?",
    answer: "Carl Rogers.",
    distractors: [
      "Abraham Maslow.",
      "Viktor Frankl.",
      "Rollo May.",
    ],
  },
  {
    id: 80,
    block: "Personality Theories",
    question:
      "What is unconditional positive regard, according to Rogers?",
    answer:
      "Offering total, non-judgmental acceptance and support independent of behavior or performance.",
    distractors: [
      "Praising desirable behavior consistently so the person learns to repeat that behavior.",
      "Withholding affection until a person meets the expectations set by parents or society.",
      "Providing detailed evaluative feedback so the person can correct flaws in their behavior.",
    ],
  },
  {
    id: 81,
    block: "Personality Theories",
    question: "In Rogers's theory, what leads to incongruence?",
    answer: "A mismatch between the ideal self and the real self.",
    distractors: [
      "A perfect match between the conscious and unconscious mind.",
      "A strong identification with the collective unconscious archetypes.",
      "A failure to resolve the Oedipal conflict in early childhood.",
    ],
  },
  {
    id: 82,
    block: "Personality Theories",
    question:
      "What do biological approaches to personality emphasize?",
    answer:
      "Genetic inheritance, brain structure, neural pathways, and evolutionary factors.",
    distractors: [
      "Early childhood toilet training and unresolved psychosexual conflicts in development.",
      "Cultural symbols, social roles, and language structures shared across communities.",
      "Observable behavior shaped solely by patterns of reinforcement and punishment.",
    ],
  },
  {
    id: 83,
    block: "Personality Theories",
    question:
      "Which of the following is commonly studied in biological approaches to personality?",
    answer: "Twin and adoption studies.",
    distractors: [
      "Free association sessions.",
      "Dream interpretation.",
      "Token economies.",
    ],
  },
  {
    id: 84,
    block: "Personality Theories",
    question: "Which best describes trait theories of personality?",
    answer:
      "Approaches that categorize and measure stable, long-lasting behavioral traits consistent over time.",
    distractors: [
      "Approaches that explain personality entirely through unconscious sexual and aggressive drives.",
      "Approaches that view personality as a product of momentary situational pressures only.",
      "Approaches that treat personality as a fixed reflection of biological gender alone.",
    ],
  },
  {
    id: 85,
    block: "Personality Theories",
    question:
      "Who is associated with early trait theory and distinguished central and secondary traits?",
    answer: "Gordon Allport.",
    distractors: [
      "Raymond Cattell.",
      "Hans Eysenck.",
      "Walter Mischel.",
    ],
  },
  {
    id: 86,
    block: "Personality Theories",
    question:
      "Who developed a 16-factor personality model using factor analysis?",
    answer: "Raymond Cattell.",
    distractors: [
      "Gordon Allport.",
      "Hans Eysenck.",
      "Paul Costa.",
    ],
  },
  {
    id: 87,
    block: "Personality Theories",
    question: "In general, collectivist cultures tend to emphasize:",
    answer:
      "Group harmony, collective goals, familial duty, and interdependence.",
    distractors: [
      "Personal achievement, self-reliance, and individual rights above group obligations.",
      "Strict religious dogma enforced by central authorities across all social classes.",
      "Geographic mobility and the loosening of all ties to extended family networks.",
    ],
  },
  {
    id: 88,
    block: "Personality Theories",
    question: "Which of the following is a projective test?",
    answer: "The Rorschach Inkblot Test.",
    distractors: [
      "The Minnesota Multiphasic Personality Inventory (MMPI).",
      "The Big Five Inventory (BFI).",
      "The Wechsler Adult Intelligence Scale (WAIS).",
    ],
  },
  {
    id: 89,
    block: "Motivation",
    question:
      "According to Herzberg's two-factor theory, which of the following is considered a hygiene factor rather than a motivator?",
    answer: "Company policies and supervision.",
    distractors: [
      "Opportunities for advancement and promotion.",
      "Recognition for outstanding work performance.",
      "The intrinsic responsibility built into the job.",
    ],
  },
  {
    id: 90,
    block: "Motivation",
    question:
      "Which of the following is NOT one of the three needs in McClelland's acquired-needs theory?",
    answer: "Need for Safety.",
    distractors: [
      "Need for Achievement.",
      "Need for Affiliation.",
      "Need for Power.",
    ],
  },
  {
    id: 91,
    block: "History & Fundamentals",
    question: 'What does the word "psychology" literally mean?',
    answer: "The study of the soul.",
    distractors: [
      "The study of the brain.",
      "The study of behavior.",
      "The science of life.",
    ],
  },
  {
    id: 92,
    block: "History & Fundamentals",
    question: "What is the main focus of psychology?",
    answer: "The scientific observation and analysis of mind and behavior.",
    distractors: [
      "The philosophical contemplation of the nature of human existence.",
      "The medical treatment of physical diseases of the nervous system.",
      "The artistic interpretation of human emotion across cultures.",
    ],
  },
  {
    id: 93,
    block: "Conflict",
    question: "In this chapter's definition, conflict occurs when there are:",
    answer:
      "Perceived incompatible goals, mutually exclusive interests, or scarce resources among interdependent parties.",
    distractors: [
      "Differences of opinion between strangers who share no ongoing relationship at all.",
      "Mild emotional reactions to social events that do not involve any conscious thought.",
      "Random misunderstandings that disappear within minutes and leave no lasting traces.",
    ],
  },
  {
    id: 94,
    block: "Conflict",
    question: "Conflict can range in severity from:",
    answer:
      "Minor interpersonal friction to severe, destructive confrontation or violence.",
    distractors: [
      "Polite disagreement to mild boredom in routine social settings.",
      "Personal frustration to brief sadness with no behavioral consequences.",
      "Internal doubt to brief hesitation before making a small decision.",
    ],
  },
  {
    id: 95,
    block: "Conflict",
    question:
      "One element of conflict (Rice, 2000) states that conflict is:",
    answer: "An expressed struggle between at least two interdependent parties.",
    distractors: [
      "A silent emotional reaction limited to a single person at one moment.",
      "A purely cognitive process with no expressed or observable component.",
      "A momentary stress response triggered only by external physical danger.",
    ],
  },
  {
    id: 96,
    block: "Conflict",
    question: "According to the elements listed, conflict by itself is:",
    answer: "Neutral — its outcome depends on how it is managed.",
    distractors: [
      "Always destructive and best avoided in any healthy relationship.",
      "Always constructive and an unmistakable sign of healthy communication.",
      "Always indicative of a serious personality disorder in at least one party.",
    ],
  },
  {
    id: 97,
    block: "Conflict",
    question: "Conflict includes both:",
    answer: "Constructive and destructive consequences.",
    distractors: [
      "Verbal and nonverbal forms of dishonesty.",
      "Conscious and unconscious sexual drives.",
      "Internal and external moral judgments.",
    ],
  },
  {
    id: 98,
    block: "Conflict",
    question: "Which level of conflict occurs within one person?",
    answer: "Intrapersonal conflict.",
    distractors: [
      "Interpersonal conflict.",
      "Intergroup conflict.",
      "Intragroup conflict.",
    ],
  },
  {
    id: 99,
    block: "Conflict",
    question: "Intrapersonal conflict in workplaces often results from:",
    answer: "Role ambiguity, competing values, or clashing obligations.",
    distractors: [
      "Physical health problems unrelated to the demands of the job.",
      "Friendly competition between long-time members of the same team.",
      "Routine maintenance schedules for shared office equipment and tools.",
    ],
  },
  {
    id: 100,
    block: "Conflict",
    question: "Goal conflict is a clash over:",
    answer: "Different desired outcomes or mutually exclusive objectives.",
    distractors: [
      "Different facts where the two sides actually agree on objectives.",
      "Different procedures for reaching outcomes both parties want equally.",
      "Different personal styles of communication during routine meetings.",
    ],
  },
  {
    id: 101,
    block: "Conflict",
    question:
      "The conflict process model described includes four stages starting with:",
    answer: "Latent conflict.",
    distractors: [
      "Manifest conflict.",
      "Conflict aftermath.",
      "Felt conflict.",
    ],
  },
  {
    id: 102,
    block: "Drama Triangle & Transactional Analysis",
    question:
      "When was the Drama Triangle (Victim Triangle) developed by Dr. Stephen B. Karpman?",
    answer: "In 1968.",
    distractors: ["In 1948.", "In 1958.", "In 1978."],
  },
  {
    id: 103,
    block: "Drama Triangle & Transactional Analysis",
    question:
      "The Drama Triangle illustrates a power game involving how many tightly bound roles?",
    answer: "Three.",
    distractors: ["Two.", "Four.", "Five."],
  },
  {
    id: 104,
    block: "Drama Triangle & Transactional Analysis",
    question: "Which set correctly lists the three roles?",
    answer: "Victim, Rescuer, and Persecutor.",
    distractors: [
      "Parent, Adult, and Child.",
      "Aggressor, Mediator, and Bystander.",
      "Hero, Villain, and Sidekick.",
    ],
  },
  {
    id: 105,
    block: "Drama Triangle & Transactional Analysis",
    question:
      "Which statement is accurate about how many people are needed for the triangle dynamic?",
    answer:
      "Two or more — one person can switch between roles within an interaction.",
    distractors: [
      "Exactly three different people, with each one locked into a single role.",
      "Only one person, who plays all three roles internally without others present.",
      "At least five people, otherwise the triangle dynamic cannot truly form.",
    ],
  },
  {
    id: 106,
    block: "Drama Triangle & Transactional Analysis",
    question:
      "What is stated as a major problem with unhealthy reactions in the Drama Triangle?",
    answer:
      "They create blame cycles, deflect responsibility, and lock people into toxic dynamics.",
    distractors: [
      "They encourage all parties to openly take responsibility for their own actions.",
      "They tend to resolve underlying issues quickly and strengthen interpersonal trust.",
      "They limit the conflict to a single interaction with no lasting psychological cost.",
    ],
  },
  {
    id: 107,
    block: "Drama Triangle & Transactional Analysis",
    question:
      "Which consequence is mentioned as being eroded by hidden agendas and subversive conversations?",
    answer: "Trust.",
    distractors: ["Curiosity.", "Productivity.", "Empathy."],
  },
  {
    id: 108,
    block: "Drama Triangle & Transactional Analysis",
    question:
      "The Victim role is characterized by which core belief statement?",
    answer: '"Poor me."',
    distractors: [
      '"Let me help you."',
      '"It\'s all your fault."',
      '"I\'m fine on my own."',
    ],
  },
  {
    id: 109,
    block: "Drama Triangle & Transactional Analysis",
    question: 'Which phrase is listed as typical "Victim" language?',
    answer: '"Look what you made me do."',
    distractors: [
      '"Let me fix that for you."',
      '"You never do anything right."',
      '"I can handle this on my own."',
    ],
  },
  {
    id: 110,
    block: "Drama Triangle & Transactional Analysis",
    question:
      "The Rescuer role is summarized by which belief statement?",
    answer: '"Let me help you."',
    distractors: [
      '"Poor me."',
      '"It\'s all your fault."',
      '"It\'s not my problem."',
    ],
  },
  {
    id: 111,
    block: "Drama Triangle & Transactional Analysis",
    question:
      "A key need of the Rescuer role is described as yearning for a:",
    answer: "Sense of being needed and valued.",
    distractors: [
      "Sense of dominating others through fear and aggression.",
      "Sense of withdrawing entirely from social responsibility.",
      "Sense of personal achievement that has no link to relationships.",
    ],
  },
  {
    id: 112,
    block: "Drama Triangle & Transactional Analysis",
    question: 'Which phrase is listed as typical "Rescuer" language?',
    answer: '"Let me fix that for you."',
    distractors: [
      '"Look what you made me do."',
      '"You never do anything right."',
      '"I don\'t care what happens."',
    ],
  },
  {
    id: 113,
    block: "Drama Triangle & Transactional Analysis",
    question:
      "The Persecutor role is summarized by which belief statement?",
    answer: '"It\'s all your fault."',
    distractors: [
      '"Poor me."',
      '"Let me help you."',
      '"I am the only one who can save us."',
    ],
  },
  {
    id: 114,
    block: "Drama Triangle & Transactional Analysis",
    question: 'Which phrase is listed as typical "Persecutor" language?',
    answer: '"You never do anything right."',
    distractors: [
      '"Look what you made me do."',
      '"Let me help you with that."',
      '"I always end up doing this alone."',
    ],
  },
  {
    id: 115,
    block: "Conflict",
    question:
      "The document states that conflict costs U.S. employers about how many hours each week dealing with conflict?",
    answer: "About 2.8 hours per employee per week.",
    distractors: [
      "About 1.0 hour per employee per week.",
      "About 5.5 hours per employee per week.",
      "About 8.0 hours per employee per week.",
    ],
  },
  {
    id: 116,
    block: "Drama Triangle & Transactional Analysis",
    question:
      "Transactional Analysis was developed by Eric Berne primarily during the:",
    answer: "1950s.",
    distractors: ["1930s.", "1970s.", "1990s."],
  },
  {
    id: 117,
    block: "Drama Triangle & Transactional Analysis",
    question:
      "Transactional Analysis identifies how many main ego states?",
    answer: "Three.",
    distractors: ["Two.", "Four.", "Five."],
  },
  {
    id: 118,
    block: "Drama Triangle & Transactional Analysis",
    question:
      "Which set correctly names the three ego states of Transactional Analysis?",
    answer: "Parent, Adult, and Child.",
    distractors: [
      "Id, Ego, and Superego.",
      "Victim, Rescuer, and Persecutor.",
      "Thinker, Feeler, and Doer.",
    ],
  },
  {
    id: 119,
    block: "Drama Triangle & Transactional Analysis",
    question:
      "Which is also a stated subcategory of the Parent ego state?",
    answer: "Nurturing Parent and Critical (Controlling) Parent.",
    distractors: [
      "Authoritative Parent and Permissive Parent.",
      "Free Parent and Adapted Parent.",
      "Inner Parent and Outer Parent.",
    ],
  },
  {
    id: 120,
    block: "Drama Triangle & Transactional Analysis",
    question:
      "The Adult ego state has which subcategories (as presented)?",
    answer:
      "None — it operates as a unified, objective data processor.",
    distractors: [
      "Nurturing Adult and Critical Adult sub-states.",
      "Free Adult and Adapted Adult sub-states.",
      "Inner Adult and Outer Adult sub-states.",
    ],
  },
  {
    id: 121,
    block: "Drama Triangle & Transactional Analysis",
    question:
      "Which is named as a subcategory of the Child ego state?",
    answer: "Natural (Free) Child and Adapted (Rebellious) Child.",
    distractors: [
      "Nurturing Child and Critical Child.",
      "Inner Child and Outer Child.",
      "Conscious Child and Unconscious Child.",
    ],
  },
  {
    id: 122,
    block: "Drama Triangle & Transactional Analysis",
    question:
      "For communication to continue after a crossed transaction, Transactional Analysis notes that:",
    answer:
      "One or both parties must shift ego states to realign communication.",
    distractors: [
      "Both parties must remain in exactly the same ego states they began the exchange in.",
      "The conversation must be repeated word-for-word until misunderstanding disappears.",
      "An external mediator must be added before any continued exchange becomes possible.",
    ],
  },
  {
    id: 123,
    block: "Drama Triangle & Transactional Analysis",
    question: '"Ulterior transactions" are characterized by:',
    answer:
      "Two messages at once — an explicit social layer and a hidden psychological one.",
    distractors: [
      "A perfectly clear single message with matching social and psychological intent.",
      "A nonverbal-only exchange that conveys no explicit verbal content at all.",
      "A delayed verbal response that arrives long after the initial conversation ends.",
    ],
  },
  {
    id: 124,
    block: "Self-Regulation",
    question:
      "What term refers to the immediate physical and social setting in which people live or in which something develops?",
    answer: "Milieu (social environment).",
    distractors: ["Habitus.", "Persona.", "Schema."],
  },
  {
    id: 125,
    block: "Drama Triangle & Transactional Analysis",
    question:
      "According to Transactional Analysis, which ego states are associated with the work of Dr. Eric Berne?",
    answer: "Parent, Adult, and Child.",
    distractors: [
      "Id, Ego, and Superego.",
      "Victim, Rescuer, and Persecutor.",
      "Conscious, Preconscious, and Unconscious.",
    ],
  },
  {
    id: 126,
    block: "Drama Triangle & Transactional Analysis",
    question:
      'In the Karpman Drama Triangle, which role is described as "saving" people they perceive as vulnerable?',
    answer: "The Rescuer.",
    distractors: ["The Victim.", "The Persecutor.", "The Bystander."],
  },
  {
    id: 127,
    block: "Drama Triangle & Transactional Analysis",
    question:
      "Which element of the Karpman Drama Triangle involves a person who is overwhelmed by their own vulnerability and fails to take responsibility?",
    answer: "The Victim.",
    distractors: ["The Rescuer.", "The Persecutor.", "The Observer."],
  },
  {
    id: 128,
    block: "Self-Regulation",
    question:
      "What are defined as evaluative beliefs that synthesize affective and cognitive elements to orient people to the world?",
    answer: "Values.",
    distractors: ["Norms.", "Attitudes.", "Traits."],
  },
  {
    id: 129,
    block: "Self-Regulation",
    question:
      "Which concept indicates the degree to which a behavior is regarded as right or wrong, allowable or unallowable?",
    answer: "Social norms.",
    distractors: ["Personal values.", "Cultural artifacts.", "Group cohesion."],
  },
  {
    id: 130,
    block: "Self-Regulation",
    question:
      "Which aspect of the social environment relates to the availability and quality of living spaces?",
    answer: "Housing (material living conditions).",
    distractors: [
      "Educational attainment.",
      "Religious affiliation.",
      "Family structure.",
    ],
  },
  {
    id: 131,
    block: "Self-Regulation",
    question:
      "Spirituality is generally described as a sense of connection to something bigger than ourselves and a search for:",
    answer: "Ultimate meaning and purpose in life.",
    distractors: [
      "Material wealth and long-term financial security.",
      "Social recognition and lasting public reputation.",
      "Mastery over the physical environment and natural world.",
    ],
  },
  {
    id: 132,
    // uncertain source — lectures do not state an exact figure, so the answer
    // is phrased as a "significant majority" rather than a precise percentage.
    block: "Self-Regulation",
    question:
      "According to research, what percentage of spiritual people choose to meditate to cope with stress?",
    answer: "A significant majority.",
    distractors: [
      "Fewer than one in ten.",
      "Roughly one quarter.",
      "Exactly half.",
    ],
  },
  {
    id: 133,
    block: "Self-Regulation",
    question:
      "Which of the following is a top predictor of health, happiness, and longevity after food and shelter?",
    answer: "Quality social connections and close relationships.",
    distractors: [
      "The amount of money earned each year above a comfortable income.",
      "The number of hours spent on individual hobbies in a typical week.",
      "The level of formal academic credentials earned over a lifetime.",
    ],
  },
  {
    id: 134,
    block: "Drama Triangle & Transactional Analysis",
    question: "In the Karpman Drama Triangle, the Persecutor is characterized by:",
    answer: "Blaming, aggression, ultimatums, and rigid control.",
    distractors: [
      "Self-pity, helplessness, and a refusal to make any decisions.",
      "Excessive helpfulness, over-involvement, and fear of being unneeded.",
      "Passive observation and avoidance of any emotional engagement.",
    ],
  },
  {
    id: 135,
    block: "Self-Regulation",
    question:
      "Values and norms are susceptible to change over time, but they primarily function to:",
    answer:
      "Regulate social behavior, provide predictability, and preserve social order.",
    distractors: [
      "Suppress all individual creativity and discourage any form of personal innovation.",
      "Replace formal laws so that no other regulatory mechanism is ever needed in society.",
      "Eliminate cultural diversity by forcing every community to follow identical practices.",
    ],
  },
  {
    id: 136,
    block: "Drama Triangle & Transactional Analysis",
    question:
      'Which ego state in Transactional Analysis is represented alongside the "Parent" and the "Child"?',
    answer: "The Adult.",
    distractors: ["The Persecutor.", "The Ego.", "The Persona."],
  },
  {
    id: 137,
    block: "Self-Regulation",
    question:
      "The spiritual dimension often comes into focus when a person faces:",
    answer:
      "Existential crisis, trauma, terminal illness, or major life change.",
    distractors: [
      "Routine daily tasks that follow a predictable, well-established schedule.",
      "Brief disagreements with strangers that resolve quickly and leave no impact.",
      "Random successes in mundane activities that produce only fleeting satisfaction.",
    ],
  },
  {
    id: 138,
    block: "Self-Regulation",
    question: "A norm produces a feeling of:",
    answer: "Obligation to conform (and guilt if violated).",
    distractors: [
      "Pure curiosity with no felt social pressure to act.",
      "Complete indifference to the views of those around us.",
      "Pride in standing apart from the group at every opportunity.",
    ],
  },
  {
    id: 139,
    block: "Self-Regulation",
    question:
      "Spiritual people are more likely to engage in which of the following prosocial behaviors?",
    answer: "Altruism, volunteering, philanthropy, and community support.",
    distractors: [
      "Aggressive competition for limited material resources at any cost.",
      "Withdrawal from all social contact in favor of long periods of isolation.",
      "Avoidance of close personal commitments in any form of relationship.",
    ],
  },
  {
    id: 140,
    block: "Self-Regulation",
    question: 'What does the term "milieu" refer to in a sociological context?',
    answer:
      "The surrounding social, cultural, and physical environment shaping experience.",
    distractors: [
      "The set of inherited traits transmitted from one generation to the next.",
      "The internal motivational drive that pushes individuals toward specific goals.",
      "The collection of unconscious archetypes shared across all human cultures.",
    ],
  },
  {
    id: 141,
    block: "Conflict",
    question:
      'According to the "Conflict Genes" concept, which three elements contribute to conflict formation?',
    answer:
      "Conflictogens (inciting words/actions), participants' psychological traits, and situational factors.",
    distractors: [
      "Genetic mutations, hormonal cycles, and inherited temperament from both biological parents.",
      "Economic class, religious upbringing, and average annual rainfall in the local region.",
      "Random chance, astrological alignment, and the recent dietary choices of each party.",
    ],
  },
  {
    id: 142,
    block: "Conflict",
    question: 'What is the primary characteristic of a "constructive" conflict?',
    answer:
      "It surfaces hidden problems, sparks positive change and creativity, and deepens relationships.",
    distractors: [
      "It permanently severs all ties between the parties and prevents any future cooperation.",
      "It leaves both sides feeling worse and creates persistent resentment over time.",
      "It avoids any acknowledgment of underlying problems and preserves a false peace.",
    ],
  },
  {
    id: 143,
    block: "Conflict",
    question:
      "Which area of conflict involves disputes over beliefs and values?",
    answer: "Value (ideological) conflict.",
    distractors: [
      "Resource conflict.",
      "Procedural conflict.",
      "Relational conflict.",
    ],
  },
  {
    id: 144,
    block: "Communication",
    question:
      'When is communication considered "completed" in a process involving many individuals?',
    answer:
      "When the receiver decodes the message, understands the intent, and gives confirming feedback.",
    distractors: [
      "When the sender finishes speaking, regardless of whether anyone responds at all.",
      "When the message is broadcast through a channel, regardless of who actually receives it.",
      "When the receiver hears the words, even if their meaning is never actually interpreted.",
    ],
  },
  {
    id: 145,
    block: "Conflict",
    question:
      "What is the term for the process of the emergence and development of a confrontation situation?",
    answer: "Conflict dynamics (escalation stages).",
    distractors: [
      "Conflict resolution.",
      "Conflict avoidance.",
      "Conflict mediation.",
    ],
  },
  {
    id: 146,
    block: "Conflict",
    question:
      "Which psychological theory of conflict is associated with Sigmund Freud?",
    answer: "The psychodynamic theory of conflict.",
    distractors: [
      "The behavioral theory of conflict.",
      "The cognitive theory of conflict.",
      "The systems theory of conflict.",
    ],
  },
  {
    id: 147,
    block: "Conflict",
    question:
      'The "Ethological" approach to conflict causes was studied by:',
    answer: "Konrad Lorenz.",
    distractors: [
      "Kurt Lewin.",
      "Jacob Moreno.",
      "B. F. Skinner.",
    ],
  },
  {
    id: 148,
    block: "Conflict",
    question:
      "Which concept regarding the causes of conflict was developed by Kurt Lewin?",
    answer: "Field Theory.",
    distractors: [
      "Sociometry.",
      "Social Learning Theory.",
      "Game Theory.",
    ],
  },
  {
    id: 149,
    block: "Conflict",
    question: "What is a necessary condition for competent conflict management?",
    answer:
      "Active listening, emotional control, and understanding underlying needs.",
    distractors: [
      "Quick blame assignment so that one party is officially declared the loser.",
      "Strict avoidance of any direct conversation between the involved parties.",
      "Immediate involvement of legal authorities at the very first sign of tension.",
    ],
  },
  {
    id: 150,
    block: "Conflict",
    question:
      "Conflict resolution should ideally include which of the following steps?",
    answer:
      "Define the source, separate positions from needs, generate win-win options, and agree on a fair path.",
    distractors: [
      "Identify a single winner, publicly shame the losing party, and end further discussion.",
      "Ignore the issue, hope time will dissolve it, and avoid all further interaction.",
      "Escalate emotions, raise the stakes, and rely on threats to coerce one side.",
    ],
  },
  {
    id: 151,
    block: "Conflict",
    question:
      "Which area of conflict is specifically related to household and domestic relationships?",
    answer: "Family (domestic/marital) conflict.",
    distractors: [
      "Workplace conflict.",
      "Political conflict.",
      "International conflict.",
    ],
  },
  {
    id: 152,
    block: "Conflict",
    question: 'What is the "Negative" function of conflict often called?',
    answer: "The destructive function.",
    distractors: [
      "The constructive function.",
      "The integrative function.",
      "The regulatory function.",
    ],
  },
  {
    id: 153,
    block: "Conflict",
    question:
      'Which theory of conflict causes focuses on "Sociometric" methods and was studied by D. Moreno?',
    answer: "Sociometry / group dynamics theory.",
    distractors: [
      "Field theory.",
      "Ethological theory.",
      "Psychodynamic theory.",
    ],
  },
  {
    id: 154,
    block: "Conflict",
    question: "Interdependence in a conflict means that:",
    answer:
      "The actions and outcomes of one party directly affect and rely on the other's.",
    distractors: [
      "Each party can act in complete isolation without any influence on the other.",
      "Only one party experiences the consequences of any chosen course of action.",
      "External observers determine the outcome rather than the involved parties themselves.",
    ],
  },
  {
    id: 155,
    block: "Conflict",
    question:
      'Which of the following is a "Conflict Gene" related to physical behavior?',
    answer:
      "Nonverbal conflictogens (intimidating posture, slamming doors, aggressive gestures).",
    distractors: [
      "Polite verbal greetings exchanged at the start of a routine meeting.",
      "Cooperative actions undertaken silently to support another person's work.",
      "Calm written messages that summarize an agreed-upon next set of steps.",
    ],
  },
  {
    id: 156,
    block: "Conflict",
    question: "Conflict management requires the ability of individuals to:",
    answer:
      "De-escalate emotions, communicate transparently, and map underlying interests.",
    distractors: [
      "Suppress all emotional expression and remain entirely silent during any disagreement.",
      "Win at any cost regardless of damage to the relationship or to mutual trust.",
      "Avoid all forms of disagreement by immediately giving in to whoever speaks first.",
    ],
  },
  {
    id: 157,
    block: "Conflict",
    question:
      'A conflict over "scarce resources" is an example of an expressed struggle over:',
    answer: "Tangible assets or limits such as funding, space, or time.",
    distractors: [
      "Abstract personal values and deeply held moral or religious beliefs.",
      "Emotional preferences for one communication style over another.",
      "Long-term career ambitions unrelated to any immediate shared resource.",
    ],
  },
  {
    id: 158,
    block: "Communication",
    question: "What is a key idea emphasized about communication skill?",
    answer: "It is not innate — it can be learned, practiced, and refined.",
    distractors: [
      "It is fully fixed at birth and cannot be improved by deliberate practice.",
      "It depends only on a person's verbal IQ and is unaffected by experience.",
      "It is purely a function of physical voice quality and speaking volume.",
    ],
  },
  {
    id: 159,
    block: "Communication",
    question: "What does the source (sender) do before sending a message?",
    answer: "Encodes it — turning thoughts and feelings into symbolic language.",
    distractors: [
      "Decodes it — interpreting the meaning of the received signals.",
      "Transmits it through a channel without any prior internal preparation.",
      "Provides feedback to a separate sender before the message even forms.",
    ],
  },
  {
    id: 160,
    block: "Communication",
    question:
      "In the communication process, what does it mean to decode a message?",
    answer: "To interpret and assign meaning to the received signals.",
    distractors: [
      "To encrypt the message using a private code shared only with the sender.",
      "To translate the message into a different spoken language for the receiver.",
      "To delete the message from memory once the conversation has ended.",
    ],
  },
  {
    id: 161,
    block: "Communication",
    question: "Which option is presented as a possible channel?",
    answer: "Face-to-face conversation, email, text, phone call, or video.",
    distractors: [
      "Telepathy and shared dreams during deep sleep across long distances.",
      "Subconscious cues read only by trained psychoanalysts in a clinical setting.",
      "Genetic signals passed between individuals during ordinary social contact.",
    ],
  },
  {
    id: 162,
    block: "Communication",
    question: 'What does "interference" (noise) refer to in communication?',
    answer:
      "Any physical, psychological, or semantic barrier that distorts the message.",
    distractors: [
      "The specific content the sender originally intended the receiver to hear.",
      "The medium through which the message physically travels to the receiver.",
      "The feedback the receiver gives once they have understood the message.",
    ],
  },
  {
    id: 163,
    block: "Communication",
    question:
      "Which item is included as part of the environment in communication?",
    answer:
      "The physical setting or socio-cultural context of the exchange.",
    distractors: [
      "The grammatical structure of the spoken words used in the message.",
      "The unconscious motivations driving each party's interpretation.",
      "The number of channels available to send the message simultaneously.",
    ],
  },
  {
    id: 164,
    block: "Communication",
    question:
      "In the linear communication model, a speaker transmits a message to a listener through:",
    answer: "A one-way path with no immediate feedback.",
    distractors: [
      "A continuous two-way loop with constant mutual feedback at every step.",
      "A simultaneous transactional exchange in which roles dissolve completely.",
      "A delayed asynchronous exchange that only works in written form.",
    ],
  },
  {
    id: 165,
    block: "Communication",
    question:
      "What is a key feature that the interactional model adds compared to the linear model?",
    answer: "A two-way loop with feedback.",
    distractors: [
      "A single sender broadcasting to many passive receivers at once.",
      "The complete absence of any environmental noise in the exchange.",
      "A focus solely on written rather than spoken forms of language.",
    ],
  },
  {
    id: 166,
    block: "Communication",
    question:
      'What is included in the "field of experience" in the interactional model?',
    answer:
      "A person's culture, values, background, and life experiences.",
    distractors: [
      "The physical distance between the sender and the receiver during the exchange.",
      "The bandwidth of the channel used to transmit the message between parties.",
      "The specific time of day at which the message is sent to the receiver.",
    ],
  },
  {
    id: 167,
    block: "Communication",
    question:
      "What is emphasized in the transactional communication model?",
    answer:
      "Continuous, simultaneous sending and receiving that dynamically shapes reality.",
    distractors: [
      "Strictly one-way transmission from a powerful sender to a passive receiver.",
      "A rigid sequence in which only one party may speak at any given moment.",
      "Complete absence of feedback between sender and receiver during exchange.",
    ],
  },
  {
    id: 168,
    block: "Communication",
    question: "Which main types of communication are identified?",
    answer: "Verbal, nonverbal, written, and visual.",
    distractors: [
      "Inner, outer, conscious, and unconscious.",
      "Formal, informal, official, and underground.",
      "Sensory, motor, cognitive, and emotional.",
    ],
  },
  {
    id: 169,
    block: "Communication",
    question:
      "What is an advantage of verbal communication in face-to-face settings?",
    answer: "Immediate clarification, instant feedback, and nonverbal cues.",
    distractors: [
      "A permanent written record that can be referenced months or years later.",
      "Complete independence from the physical location of the participants.",
      "Elimination of all emotional content in favor of pure objective data.",
    ],
  },
  {
    id: 170,
    block: "Communication",
    question: "Which item is included as nonverbal communication?",
    answer:
      "Facial expressions, posture, gestures, proxemics, and tone of voice.",
    distractors: [
      "Formal essays, business reports, contracts, and academic textbooks.",
      "Recorded podcast lectures broadcast on streaming platforms worldwide.",
      "Translated novels presented in multiple official world languages.",
    ],
  },
  {
    id: 171,
    block: "Communication",
    question: "Which example best matches written communication?",
    answer: "Email, reports, textbooks, and text messaging.",
    distractors: [
      "Live face-to-face interviews held in person between two participants.",
      "Spontaneous casual phone calls between friends across long distances.",
      "Quick hand gestures used during a busy walk through a crowded market.",
    ],
  },
  {
    id: 172,
    block: "Communication",
    question:
      "When can written communication be especially advantageous?",
    answer:
      "For complex data or when a lasting, legally referable record is needed.",
    distractors: [
      "When immediate emotional reassurance is the most important goal of the exchange.",
      "When rapid back-and-forth clarification is required in less than a few seconds.",
      "When the topic is highly sensitive and best resolved without any documentation.",
    ],
  },
  {
    id: 173,
    block: "Communication",
    question:
      "What is a risk of sharing information verbally one-by-one in a large organization?",
    answer: 'Information distortion (the "telephone game" effect).',
    distractors: [
      "Perfect preservation of every detail no matter how many people the message passes through.",
      "Guaranteed uniform interpretation of the message across every team in the organization.",
      "Faster encoding of complex data than any written or visual channel could possibly allow.",
    ],
  },
  {
    id: 174,
    block: "Communication",
    question: "Which is an emotional communication barrier described?",
    answer: "Anger, defensiveness, fear, or bias.",
    distractors: [
      "Background noise from nearby machinery or traffic.",
      "Technical jargon unfamiliar to the receiver of the message.",
      "Cultural differences in greeting customs and personal space.",
    ],
  },
  {
    id: 175,
    block: "Communication",
    question: "Which is a language communication barrier described?",
    answer: "Jargon, dialects, slang, or language differences.",
    distractors: [
      "Loud construction noise outside the meeting room window.",
      "Strong personal anger between the sender and the receiver.",
      "A noisy physical setting that drowns out the sender's voice.",
    ],
  },
  {
    id: 176,
    block: "Communication",
    question:
      "Which language-related factor is specifically mentioned as potentially interfering with understanding?",
    answer: "Semantic ambiguity or overly complex terminology.",
    distractors: [
      "Identical accents shared by the sender and the receiver of the message.",
      "A common cultural background shared between both participants in the exchange.",
      "Excellent acoustics of the physical room used for the conversation.",
    ],
  },
  {
    id: 177,
    block: "Communication",
    question: "Communication is best defined as:",
    answer:
      "The process of generating, exchanging, and sharing information, ideas, meanings, and feelings.",
    distractors: [
      "A purely one-way activity in which a single speaker addresses a silent crowd of listeners.",
      "The unconscious transmission of inner emotional states between two close individuals.",
      "The biological process by which neurons exchange chemical signals across synapses.",
    ],
  },
  {
    id: 178,
    block: "Communication",
    question: "Every communication process minimally requires:",
    answer: "A sender, a message, and a receiver.",
    distractors: [
      "A microphone, a speaker, and an audience of strangers.",
      "A teacher, a student, and a graded written assignment.",
      "A facilitator, a topic, and an official transcript record.",
    ],
  },
  {
    id: 179,
    block: "Communication",
    question:
      "Which factor can significantly influence how a message is interpreted?",
    answer: "The receiver's field of experience, mood, or context.",
    distractors: [
      "The exact font in which the message is later printed in a textbook.",
      "The numerical age of the channel through which the message travels.",
      "The current weather conditions in a city unrelated to the exchange.",
    ],
  },
  {
    id: 180,
    block: "Communication",
    question:
      "Which of the following is an example of non-verbal communication?",
    answer: "A nod, crossed arms, eye contact, or a smile.",
    distractors: [
      "A formal handwritten letter mailed to a colleague.",
      "A short spoken voicemail left on a recipient's phone.",
      "A printed contract signed in front of a notary public.",
    ],
  },
  {
    id: 181,
    block: "Communication",
    question: "Visual communication primarily involves:",
    answer: "Diagrams, graphs, signs, logos, and graphic displays.",
    distractors: [
      "Spoken conversations held in person between two people.",
      "Long handwritten essays submitted for academic review.",
      "Subtle tone-of-voice variations in a recorded speech.",
    ],
  },
  {
    id: 182,
    block: "Communication",
    question: "Communication is described as a two-way process because:",
    answer: "It relies on a full loop of message delivery plus feedback.",
    distractors: [
      "It always involves exactly two people in the conversation at once.",
      "It moves in a single direction from a sender to a passive receiver.",
      "It can only happen face-to-face between two people in one room.",
    ],
  },
  {
    id: 183,
    block: "Communication",
    question:
      "First impressions in communication are important because they:",
    answer:
      "Set subconscious frameworks, emotional tone, and listening receptivity.",
    distractors: [
      "Have no measurable influence on later interpretation of any message.",
      "Are easily and quickly overwritten by any subsequent statement.",
      "Apply only to formal business meetings, never to personal interactions.",
    ],
  },
  {
    id: 184,
    block: "Communication",
    question: "Verbal communication includes:",
    answer: "Conversations, presentations, lectures, and voice recordings.",
    distractors: [
      "Handwritten letters, printed reports, and academic textbooks.",
      "Painted murals, photographs, and detailed architectural diagrams.",
      "Crossed arms, facial expressions, and direct sustained eye contact.",
    ],
  },
  {
    id: 185,
    block: "Communication",
    question: "Non-verbal communication relies mainly on:",
    answer:
      "Visual, vocal, and physical expressions independent of spoken words.",
    distractors: [
      "Carefully chosen written words arranged in precise grammatical order.",
      "The exact volume and rhythm of speech to the exclusion of all else.",
      "Pure abstract logic with no relation to physical gestures of any kind.",
    ],
  },
  {
    id: 186,
    block: "Personality Theories",
    question:
      "A personality type that is detail-oriented and analytical is most likely:",
    answer: "The Analyst style (high Conscientiousness).",
    distractors: [
      "The Driver style (high Extraversion and assertiveness).",
      "The Expressive style (high Openness and spontaneity).",
      "The Amiable style (high Agreeableness and warmth).",
    ],
  },
  {
    id: 187,
    block: "Communication",
    question: "Which of the following is part of the 7 C's of communication?",
    answer:
      "Clear, Concise, Concrete, Correct, Coherent, Complete, Courteous.",
    distractors: [
      "Calm, Curious, Creative, Critical, Caring, Connected, Conclusive.",
      "Confident, Charismatic, Compelling, Convincing, Captivating, Charming, Cordial.",
      "Causal, Cyclical, Continuous, Conditional, Collective, Cultural, Contextual.",
    ],
  },
  {
    id: 188,
    block: "Communication",
    question: "Setting the right tone in conversation primarily affects:",
    answer:
      "The emotional climate, rapport, and how openly the receiver takes in information.",
    distractors: [
      "The exact grammatical correctness of every sentence in the conversation.",
      "The total word count delivered over the full length of the exchange.",
      "The physical distance between the participants as they speak together.",
    ],
  },
  {
    id: 189,
    block: "Communication",
    question: "Effective listening requires:",
    answer:
      "Active focus, empathy, non-judgmental openness, and processing feedback.",
    distractors: [
      "Silent passive hearing without any internal engagement with the message.",
      "Constant interruption to redirect the speaker to topics of personal interest.",
      "Strict mental rehearsal of one's own reply while the other person is speaking.",
    ],
  },
];

/** Map of block → questions for fast lookups in UI. */
export const QUESTIONS_BY_BLOCK = QUESTIONS.reduce<
  Record<string, Question[]>
>((acc, q) => {
  (acc[q.block] ??= []).push(q);
  return acc;
}, {});
