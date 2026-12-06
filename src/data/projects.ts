import { ReactNode } from "react";

export type ProjectStatus = "Ongoing" | "Upcoming" | "Completed";

export const projectStatusOrder: ProjectStatus[] = [
  "Ongoing",
  "Upcoming",
  "Completed",
];

export interface ProjectShowcase {
  /** Accent colour used by the showcase sections (defaults to DTI green). */
  accent?: string;
  stats?: { value: string; label: string }[];
  howItWorks?: {
    intro: string;
    items: { title: string; description: string }[];
  };
  pilot?: {
    heading: string;
    date: string;
    image: string;
    paragraphs: string[];
  };
  timeline?: {
    date: string;
    title: string;
    description: string;
    state: "done" | "current" | "next";
  }[];
  partner?: {
    name: string;
    logo: string;
    tagline?: string;
    paragraphs: string[];
    link?: { label: string; href: string };
  };
  getInvolved?: {
    heading: string;
    intro: string;
    volunteerRoles: { title: string; description: string }[];
    volunteerPerk?: string;
    sponsorWays: { title: string; description: string }[];
    contacts: { label: string; value: string; href: string }[];
  };
  posters?: string[];
  closingLine?: string;
  disclaimer?: string;
}

export interface ProjectDetail {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  location: string;
  /** Free-text timing, e.g. "17th May 2025" or "September – December 2026". */
  duration: string;
  status: ProjectStatus;
  heroImage: string;
  /** CSS object-position for the detail-page hero, e.g. "50% 20%". */
  heroImagePosition?: string;
  /** Image for the projects list; defaults to heroImage. */
  cardImage?: string;
  cardImageFit?: "cover" | "contain";
  cardAspect?: "square" | "wide";
  description: string;
  highlights: string[];
  details: {
    /** Paragraphs are separated by a blank line. */
    background: string | ReactNode;
    backgroundHeading?: string;
    aim: string;
    aimLabel?: string;
    objectives?: string[];
    coreComponents?: string[];
    targetAudience?: string[];
    geographicScope?: string;
    implementationStrategy?: {
      phase1: string[];
      phase2: string[];
      phase3: string[];
    };
    stakeholders?: string[];
    expectedOutcomes?: string[];
    sustainability?: string[];
    galleryImages?: string[];
    showcase?: ProjectShowcase;
  };
}

export const projectsData: ProjectDetail[] = [
  {
    slug: "clean-earth-clear-future",
    title: "Clean Earth, Clear Future",
    subtitle:
      "A Theatre for Development Approach to Environmental Hygiene in Ghana",
    category: "Health & Sanitation",
    location: "Nationwide",
    duration: "12 months",
    status: "Upcoming",
    highlights: [
      "Interactive Theatre",
      "Community Clean-ups",
      "Demonstration Workshops",
    ],
    description:
      "Environmental Hygiene Awareness Project is focused on educating communities on proper sanitation practices through theatre performances, health walks, clean-up exercises, and demonstration of proper waste disposal.",
    heroImage:
      "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=1200&q=80",
    details: {
      background:
        "Environmental challenges remain among the most critical development concerns facing communities across Ghana. Issues including improper waste disposal, plastic pollution, poor sanitation practices, environmental degradation, and limited public participation continue to affect public health, livelihoods, and sustainable development. While several sanitation and environmental interventions exist, many focus mainly on infrastructure, clean-up activities, or enforcement. However, achieving long-term environmental sustainability requires a transformation of attitudes, behaviours, and community ownership. The Clean Earth, Clear Future (CECF) Programme responds to this need through an integrated, three-year approach that combines environmental education, Theatre for Development, community participation, and practical environmental action — using theatre, storytelling, and participatory communication as central methods for education, advocacy, dialogue, community empowerment, and behavioural change.",
      aim: "To promote sustainable environmental behaviour and build environmentally responsible communities across Ghana through theatre, education, innovation, and community participation.",
      objectives: [
        "To increase environmental awareness among students, teachers, and community members",
        "To promote responsible waste management and sustainable sanitation practices",
        "To use Theatre for Development to influence environmental attitudes and behaviours",
        "To build youth leadership through environmental clubs, Green Ambassador, and Green Leader programmes",
        "To support waste-to-wealth initiatives and green innovation",
        "To strengthen community participation in environmental protection and advocacy",
        "To establish a sustainable system for monitoring, evaluating, and learning from environmental behaviour change",
      ],
      coreComponents: [
        "Programme management and personnel",
        "School environmental education and youth leadership",
        "Community environmental advocacy and action",
        "Theatre for Development behavioural change campaigns",
        "Environmental clubs and Green Ambassadors",
        "Waste-to-wealth and green innovation",
        "Community clean-up and environmental action campaigns",
        "Media, advocacy, and communication",
        "Monitoring, evaluation, and learning",
        "Logistics, administration, and programme strengthening",
      ],
      targetAudience: [
        "Students and teachers in schools",
        "Youth groups and student leaders",
        "Community members and residents",
        "Environmental clubs and Green Ambassadors",
        "Local government authorities and community leaders",
        "Market women and traders",
      ],
      geographicScope:
        "Clean Earth, Clear Future is designed as a nationwide programme from the outset, with implementation phased across communities and regions based on ongoing learnings.",
      implementationStrategy: {
        phase1: [
          "Programme leadership, coordination, and nationwide field implementation",
          "School environmental education and engagement in selected schools nationwide",
        ],
        phase2: [
          "Community environmental advocacy, clean-up campaigns, and Theatre for Development performances",
          "Establishment of environmental clubs and training of Green Ambassadors",
        ],
        phase3: [
          "Waste-to-wealth and green innovation support",
          "Media, advocacy, and communication campaigns",
          "Continuous monitoring, evaluation, and learning with scale-up to nationwide implementation",
        ],
      },
      stakeholders: [
        "Government institutions and agencies",
        "Members of Parliament",
        "Metropolitan, Municipal, and District Assemblies",
        "NGOs and civil society organizations",
        "Schools and education institutions",
        "Corporate sponsors, waste management companies, and development partners",
        "Media organizations",
      ],
      expectedOutcomes: [
        "Increased awareness and understanding of environmental issues",
        "Improved sanitation and waste management behaviours",
        "Stronger youth environmental leadership",
        "Increased community participation in environmental protection",
        "Adoption of recycling and green innovation",
        "A replicable model for nationwide implementation",
      ],
      sustainability: [
        "Collaboration with key government structures, institutions, and MPs",
        "Community ownership of environmental protection",
        "Environmental clubs and volunteer networks",
        "Established theatre scripts, training materials, and documentation",
        "A replicable framework for scaling to other regions",
      ],
      galleryImages: ["/gallery/clean-earth.jpg"],
    },
  },
  {
    slug: "school-theatre-workshop",
    title: "School Theatre Workshop",
    subtitle: "Empowering Students Through Participatory Theatre",
    category: "Youth Development",
    location: "Nationwide",
    duration: "12 months",
    status: "Upcoming",
    highlights: [
      "Student Theatre Training",
      "Short Play Development",
      "Leadership Building",
      "Inter-school Showcases",
    ],
    description:
      "A school-based Theatre for Development programme that visits schools to train students in participatory theatre, develop short plays, and build confidence, creativity, and leadership skills among young people.",
    heroImage:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200&q=80",
    details: {
      background:
        "Many schools in Ghana lack creative and engaging platforms for students to develop soft skills such as confidence, critical thinking, teamwork, and communication. Traditional classroom methods often leave little room for creative expression, particularly in underserved communities. Theatre for Development offers a proven participatory approach that empowers young people to explore social issues, express themselves, and develop leadership skills through drama and performance.",
      aim: "To empower students through participatory theatre training, creativity development, and leadership building in schools across Ghana.",
      objectives: [
        "To introduce students to Theatre for Development methodologies",
        "To build confidence, creativity, and communication skills among students",
        "To develop short plays addressing social issues relevant to young people",
        "To train student facilitators who can continue theatre activities in their schools",
        "To create a replicable model for school-based theatre programmes nationwide",
      ],
      coreComponents: [
        "Interactive theatre workshops in partner schools",
        "Training in improvisation, devising, and performance skills",
        "Development of short plays on social themes",
        "Student-led performances and community showcases",
        "Mentorship and capacity building for student facilitators",
        "Documentation of best practices and impact stories",
      ],
      targetAudience: [
        "Junior and Senior High School students",
        "Teachers and school administrators",
        "Youth groups and community organizations",
        "Educational institutions nationwide",
      ],
      geographicScope:
        "The programme is designed to run nationwide, beginning with an initial phase in 3–5 schools before scaling to additional schools and regions.",
      implementationStrategy: {
        phase1: [
          "Partner with 3–5 schools nationwide",
          "Conduct baseline assessments of student needs and interests",
        ],
        phase2: [
          "Deliver weekly theatre workshops over 8–12 weeks",
          "Guide students in developing and performing short plays",
        ],
        phase3: [
          "Organize inter-school showcases and community performances",
          "Evaluate impact and prepare for scale-up to additional schools",
        ],
      },
      stakeholders: [
        "Ghana Education Service",
        "School heads and teachers",
        "Parent-Teacher Associations",
        "Community leaders",
        "Youth organizations",
        "Corporate sponsors",
      ],
      expectedOutcomes: [
        "Improved confidence and communication skills among students",
        "Increased engagement in creative and leadership activities",
        "Development of short plays addressing social issues",
        "Trained student facilitators capable of leading theatre activities",
        "A replicable model for school-based theatre programmes",
      ],
      sustainability: [
        "Training of teacher facilitators to sustain programme activities",
        "Establishment of school drama clubs",
        "Partnerships with educational institutions",
        "Integration of theatre activities into school curricula",
      ],
      galleryImages: [],
    },
  },
  {
    slug: "love-beyond-romance",
    title: "Love Beyond Romance",
    subtitle: "Faith, Relationships and Mental Health",
    category: "Mental Health",
    location:
      "University of Ghana (pilot) · Church Edition venue to be announced",
    duration: "Pilot: 31 March 2026 · Next edition: May 2027",
    status: "Ongoing",
    heroImage: "/projects/love-beyond-romance/church-edition-banner.jpeg",
    heroImagePosition: "50% 30%",
    cardImage: "/projects/love-beyond-romance/church-edition-poster.jpeg",
    cardImageFit: "contain",
    highlights: [
      "Participatory Drama & Forum Theatre",
      "Mental Health Sessions",
      "Faith & Values Reflection",
      "Counselling & Referral Support",
    ],
    description:
      "Young people are asking big questions about love, trust, identity, rejection and belonging, often with nowhere safe to say them out loud. Love Beyond Romance uses Theatre for Development to turn private struggles into shared, safe conversations about relationships, emotional wellbeing and faith. A DTI project in strategic partnership with Yonkodo Foundation.",
    details: {
      backgroundHeading: "Why This Matters",
      background:
        "Young people are asking big questions about love, trust, identity, rejection and belonging, often with nowhere safe to say them out loud. Love Beyond Romance uses Theatre for Development to turn private struggles into shared, safe conversations about relationships, emotional wellbeing and faith.\n\nPeer pressure, family pain and heartbreak shape how people build relationships, handle conflict and seek help. Yet in homes, churches, schools and communities, these conversations are hard to start. Stigma, fear of judgement and widespread misconceptions keep many silent.\n\nStories open the door that lectures cannot.",
      aimLabel: "Our Vision",
      aim: "A society where people understand themselves, build healthy relationships, take responsibility for their choices and value their mental health every day.",
      targetAudience: [
        "Young people and adults aged 18 and above",
        "Faith communities and church congregations",
        "University students (pilot audience)",
      ],
      geographicScope:
        "Piloted at the University of Ghana, Legon. The next edition (the Church Edition) will be announced once the venue and date are confirmed.",
      stakeholders: [
        "Yonkodo Foundation (strategic partner)",
        "Department of Theatre Arts, University of Ghana",
        "Faith communities",
        "Mental health professionals",
      ],
      galleryImages: [
        "/gallery/2.jpg",
        "/gallery/16.jpg",
        "/gallery/19.jpg",
        "/gallery/18.jpg",
        "/gallery/45.jpeg",
        "/gallery/46.jpeg",
      ],
      showcase: {
        accent: "#E8628A",
        stats: [
          { value: "~800", label: "attended our University of Ghana pilot" },
          {
            value: "~600",
            label: "participants expected at the Church Edition",
          },
          { value: "GH₵40,000", label: "programme budget to raise" },
        ],
        howItWorks: {
          intro:
            "Relatable characters and dramatic storytelling invite audiences to examine everyday experiences, question harmful assumptions and imagine healthier responses. Each programme brings together:",
          items: [
            {
              title: "Participatory Drama",
              description:
                "A participatory drama on love, trust, betrayal, emotional distress and peer pressure.",
            },
            {
              title: "Facilitated Dialogue",
              description:
                "Audiences reflect, suggest alternative responses and share views, always voluntarily and without judgement.",
            },
            {
              title: "Mental Health Session",
              description:
                "Led by a qualified or trained practitioner on wellbeing, warning signs, myths and where to find help.",
            },
            {
              title: "Faith & Values Reflection",
              description:
                "Led by pastoral leaders, complementing professional care and never replacing it.",
            },
            {
              title: "Counselling & Referral",
              description:
                "Counselling information and referral so participants know where to turn for qualified support.",
            },
          ],
        },
        pilot: {
          heading: "Proven on Stage: Our University of Ghana Pilot",
          date: "31 March 2026",
          image: "/gallery/love-project.jpg",
          paragraphs: [
            "Love Beyond Romance was conceptualised by Enoch Aggrey and first delivered on 31 March 2026 at the University of Ghana, with the Department of Theatre Arts. The play, When Love Hurts, follows Kojo and Ama as financial pressure, peer expectation and silence build toward a crisis. It deliberately ends unresolved, and a Joker hands the problem to the audience.",
            "The response was striking. Many said the story mirrored their own lives, and the audience took over the conversation. With a psychologist on site, participants spoke openly about trust, betrayal and fear of vulnerability.",
          ],
        },
        timeline: [
          {
            date: "31 March 2026",
            title: "University of Ghana pilot",
            description:
              "When Love Hurts is staged with the Department of Theatre Arts, with a psychologist on site.",
            state: "done",
          },
          {
            date: "December 2026",
            title: "Strategic partnership with Yonkodo Foundation",
            description:
              "Yonkodo Foundation joins to strengthen the project's reach, bringing mental health professionals from its network.",
            state: "current",
          },
          {
            date: "Now",
            title: "Call for volunteers and sponsors",
            description:
              "We are building the team and raising the programme budget for the Church Edition.",
            state: "current",
          },
          {
            date: "May 2027",
            title: "Church Edition, in Purple Month",
            description:
              "The next edition, for adults aged 18 and above, with a larger audience, a staged forum where audience members step into the scene, and a counselling corner with qualified professionals. Venue and date will be announced once confirmed.",
            state: "next",
          },
        ],
        partner: {
          name: "Yonkodo Foundation",
          logo: "/projects/love-beyond-romance/yonkodo-logo.jpeg",
          tagline: "Listen · Support · Care",
          paragraphs: [
            "DTI is pleased to announce a strategic partnership with Yonkodo Foundation for Love Beyond Romance. Together, we aim to strengthen the project's reach and impact and to create safe, constructive spaces where people can engage with sensitive issues.",
            "Yonkodo Foundation will draw on mental health professionals within its network to provide professional input and support for the initiative.",
          ],
          link: {
            label: "Read the announcement",
            href: "/blogs/dti-announces-strategic-partnership-with-yonkodo-foundation-for-love-beyond-romance",
          },
        },
        getInvolved: {
          heading: "Join the Conversation",
          intro:
            "We invite faith communities, schools, mental health professionals, development organisations and corporate partners to take part, through funding, expertise or in-kind support.",
          volunteerRoles: [
            {
              title: "Actors",
              description: "Bring the story to life on stage.",
            },
            {
              title: "Media & Publicity",
              description:
                "Photos, video and social media before and on the day.",
            },
            {
              title: "Interviewers",
              description: "Listen to the audience and gather their feedback.",
            },
            {
              title: "Welfare",
              description: "Look after participants, performers and guests.",
            },
            {
              title: "Logistics",
              description:
                "Ushering, set-up and keeping the day running smoothly.",
            },
          ],
          volunteerPerk:
            "Every volunteer receives a Certificate of Participation.",
          sponsorWays: [
            {
              title: "Fund",
              description: "Cover all or part of the programme budget.",
            },
            {
              title: "Professional Support",
              description: "Provide a psychologist or counsellors.",
            },
            {
              title: "In-kind Support",
              description: "Media, printing or shirt sponsorship.",
            },
            {
              title: "Programme Support",
              description: "Evaluation, volunteers and referral services.",
            },
          ],
          contacts: [
            {
              label: "Sponsorship & general enquiries",
              value: "+233 24 713 4085",
              href: "tel:+233247134085",
            },
            {
              label: "Partnerships",
              value: "partnership@developmentaltheatreinitiative.com",
              href: "mailto:partnership@developmentaltheatreinitiative.com?subject=Love%20Beyond%20Romance%20sponsorship",
            },
            {
              label: "Volunteering",
              value: "careers@developmentaltheatreinitiative.com",
              href: "mailto:careers@developmentaltheatreinitiative.com?subject=Love%20Beyond%20Romance%20volunteer",
            },
          ],
        },
        posters: [
          "/projects/love-beyond-romance/church-edition-poster.jpeg",
          "/projects/love-beyond-romance/call-for-volunteers.jpeg",
          "/projects/love-beyond-romance/become-a-sponsor.jpeg",
        ],
        closingLine:
          "Because love is more than romance. It is also responsibility, respect, understanding, faith and how we treat one another.",
        disclaimer:
          "Love Beyond Romance is an educational and community-engagement initiative. It is not a substitute for clinical diagnosis, therapy or emergency mental health care.",
      },
    },
  },
  {
    slug: "dialogue-on-the-stage",
    title: "Dialogue on the Stage",
    subtitle: "Navigating Tradition and Modernity in Marriage",
    category: "Culture & Development",
    location: "Central Region, Ghana",
    duration: "17th May 2025",
    status: "Completed",
    cardAspect: "wide",
    highlights: [
      "Participatory Research",
      "Stage Performance",
      "Community Dialogue",
    ],
    description:
      "A Theatre for Development project exploring cultural practices and modern influences in marriage through a stage play titled 'The Price of Love.'",
    heroImage: "/gallery/12.jpg",
    details: {
      background:
        "Marriage remains a central institution in Ghanaian society, deeply rooted in cultural traditions and values. However, contemporary influences such as globalization, religion, urbanization, and social media have significantly reshaped perceptions and practices surrounding marriage. This has created tensions between traditional expectations and modern realities, especially among young people. In many communities, these tensions manifest in conflicts over issues such as bride price, gender roles, family expectations, and relationship dynamics. Additionally, rising cases of relationship breakdowns, mistrust, and emotional trauma among the youth highlight the urgent need for open dialogue and community engagement. There is a growing disconnect between traditional marriage practices and modern relationship expectations, leading to confusion, conflict, and dissatisfaction among young people. Many individuals lack safe and structured platforms to openly discuss these challenges, resulting in misconceptions, unhealthy relationships, and fear of commitment.",
      aim: "To use Theatre for Development as a participatory tool to stimulate dialogue and promote understanding between traditional and modern perspectives on marriage among young people and community members.",
      objectives: [
        "To create awareness of the evolving nature of marriage practices in contemporary Ghana.",
        "To provide a platform for open dialogue on relationship challenges and expectations.",
        "To explore the impact of cultural traditions and modern influences on marriage.",
        "To encourage critical reflection and promote positive behavioral change among participants.",
        "To foster mutual understanding between generations on issues of marriage and relationships.",
      ],
      coreComponents: [
        "Community Entry and Engagement",
        "Data Collection (real-life experiences and perspectives)",
        "Devising the Performance (scripted play 'The Price of Love')",
        "Staging the Performance in a community setting",
        "Post-Performance Dialogue and facilitated discussions",
      ],
      targetAudience: [
        "Youth and young adults",
        "Couples and individuals in relationships",
        "Community leaders and elders",
        "Religious leaders",
        "General community members",
      ],
      geographicScope: "Central Region, Ghana",
      implementationStrategy: {
        phase1: [
          "Engagement with community members to identify key concerns",
          "Gathering real-life experiences through discussions and interviews",
        ],
        phase2: [
          "Development of the scripted play 'The Price of Love'",
          "Staging of the play in a community setting",
        ],
        phase3: [
          "Facilitated post-performance discussions where audience members shared opinions",
          "Exploration of possible solutions to relationship challenges",
        ],
      },
      stakeholders: [
        "Enoch Aggrey (Lead Facilitator)",
        "Dennis Boateng Baffuor (Collaborator)",
        "Regina Totimeh (Collaborator)",
        "Community members and leadership",
      ],
      expectedOutcomes: [
        "Increased awareness of the complexities of modern relationships",
        "Improved communication and understanding among participants",
        "Positive shifts in attitudes towards marriage and relationships",
        "Empowerment of participants to make informed relationship choices",
        "Strengthened community dialogue on sensitive social issues",
      ],
      sustainability: [
        "Empowerment of participants to make informed relationship choices",
        "Strengthened community dialogue structures",
        "Positive shifts in generational mutual understanding",
      ],
      galleryImages: [
        "/gallery/12.jpg",
        "/gallery/40.jpg",
        "/gallery/41.jpg",
        "/gallery/42.jpg",
        "/gallery/43.jpg",
        "/gallery/44.jpg",
      ],
    },
  },
  {
    slug: "working-but-not-working",
    title: "Working But Not Working",
    subtitle:
      "Exploring Youth Employment Reality Through Theatre for Development",
    category: "Youth Development",
    location: "Madina, Greater Accra (Pilot)",
    duration: "September – December 2026",
    status: "Ongoing",
    highlights: [
      "Youth Employment Research",
      "Eight Participatory TfD Sessions",
      "Public Performance & Dialogue",
    ],
    description:
      "A Theatre for Development project exploring youth employment, underemployment, and meaningful work. Through participatory research, storytelling, and theatre, the project brings young people together to examine the gap between being employed and experiencing meaningful, dignified, and adequate employment — culminating in a public performance and structured community dialogue.",
    heroImage:
      "https://images.unsplash.com/photo-1573167691330-597fd91bc6c7?q=80&w=2338&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    details: {
      background:
        "Discussions about youth employment often focus on a simple question: is a young person employed or unemployed? However, the realities of work are far more complex. A young person may be working yet earning an inadequate income, working fewer hours than desired, performing work unrelated to their education or skills, experiencing limited opportunities for progression, or working under conditions that provide little security, dignity, or personal development. WORKING BUT NOT WORKING explores the gap between being employed and experiencing meaningful employment. The project recognises that employment cannot always be understood simply by asking whether a person has a job, and instead asks: When does having a job become meaningful employment? Using Theatre for Development as a participatory methodology, the project brings together young people in Madina to examine their own experiences and perceptions of employment, explore recurring issues facing young people, and transform these experiences into stories and theatrical material through listening, exploration, reflection, expression, and dialogue.",
      aim: "To use Theatre for Development to explore youth underemployment and meaningful employment, amplify young people's experiences, and create platforms for community dialogue and reflection on better economic opportunities for young people.",
      objectives: [
        "To understand the experiences, perceptions, and challenges of young people in relation to employment, underemployment, and meaningful work",
        "To identify key issues affecting young people's ability to access and sustain meaningful employment",
        "To provide safe and inclusive participatory spaces for young people to discuss, reflect on, and creatively explore employment experiences",
        "To use Theatre for Development to transform participants' experiences, perspectives, and identified social issues into stories, scenes, and theatrical material",
        "To promote public dialogue on the realities of youth employment and underemployment",
        "To document lessons and recommendations to inform future youth employment and Theatre for Development interventions",
      ],
      coreComponents: [
        "Participatory Theatre for Development as the central methodology",
        "Preliminary fieldwork and community entry in Madina",
        "Youth employment reality survey",
        "Eight participatory TfD sessions (approximately 30–40 core participants)",
        "Theatre workshops using games, improvisation, role-play, image theatre, storytelling, and collective reflection",
        "Theatre development, script creation, and rehearsals",
        "Public performance in December followed by structured dialogue",
        "Communications, public engagement, and awareness campaign",
        "Monitoring, evaluation, and learning",
        "Documentation of process, stories, and outcomes",
      ],
      targetAudience: [
        "Approximately 30–40 young people (core participants)",
        "Young people who are employed (full-time, part-time, casual, or gig work)",
        "Young people who are self-employed or entrepreneurs",
        "Young people combining education and employment",
        "Freelancers and gig workers",
        "Young people who are underemployed or searching for employment",
        "The wider community through the public performance and dialogue",
      ],
      geographicScope:
        "Working But Not Working will initially be implemented in Madina, Greater Accra, Ghana, with the potential to be adapted for implementation in other communities based on pilot learnings.",
      implementationStrategy: {
        phase1: [
          "Preliminary fieldwork, community entry, and site mapping in Madina",
          "Exploratory youth employment survey and stakeholder identification",
          "Building relationships and understanding the local employment context",
        ],
        phase2: [
          "Eight participatory Theatre for Development sessions (30–40 participants)",
          "Exploration of employment experiences through games, storytelling, improvisation, role-play, and image theatre",
          "Character and scene development, and collective reflection",
        ],
        phase3: [
          "Theatre development, story selection, script and performance development, and rehearsals",
          "Public performance in December, followed by a structured post-performance dialogue",
          "Project documentation, learning, and recommendations for future DTI youth employment interventions",
        ],
      },
      stakeholders: [
        "Youth groups and young people in Madina",
        "Community leaders",
        "Educational and training institutions",
        "Employers and businesses",
        "Entrepreneurs",
        "Civil society organizations",
        "Government institutions",
        "Development organizations",
        "Media organizations",
        "Cultural and arts organizations and organizations supporting youth skills and economic opportunity",
      ],
      expectedOutcomes: [
        "Increased awareness of youth underemployment and the quality of employment",
        "Greater understanding of what young people consider meaningful employment",
        "Increased opportunities for young people to express their employment experiences",
        "Greater community discussion of the quality and adequacy of employment",
        "Increased recognition of youth perspectives in employment conversations",
        "Improved capacity of DTI to design future interventions addressing youth employment and underemployment",
      ],
      sustainability: [
        "The Madina implementation serves as a pilot for a broader DTI programme addressing youth employment and underemployment",
        "Evidence, stories, methodologies, and documentation from the pilot",
        "Unstructured link to partnerships in youth development, employment, entrepreneurship, skills development, and community development",
        "A participatory model adaptable to other communities",
      ],
      galleryImages: ["/gallery/working-but-not-working.jpg"],
    },
  },
];

export function getProjectBySlug(slug: string) {
  return projectsData.find((p) => p.slug === slug);
}
