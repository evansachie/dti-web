export type BlogBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "quote"; paragraphs: string[]; author: string; role: string }
  | { type: "stats"; items: { value: string; label: string }[] }
  | { type: "steps"; items: { title: string; description: string }[] }
  | {
      type: "partners";
      logos: { src: string; alt: string }[];
      caption: string;
    }
  | { type: "image"; src: string; alt: string; caption?: string }
  | {
      type: "cta";
      title: string;
      text: string;
      actions: { label: string; href: string; primary?: boolean }[];
    }
  | { type: "note"; text: string }
  | { type: "about"; title: string; text: string };

export interface BlogPost {
  title: string;
  category: string;
  date: string;
  readTime: string;
  slug: string;
  excerpt: string;
  /** Landscape image used for cards and link previews. */
  image: string;
  content?: string[];
  /** Rich article body; takes precedence over `content`. */
  blocks?: BlogBlock[];
  /** Portrait poster shown at the top of the article and in the spotlight. */
  poster?: string;
  /** Accent colour for posts with their own campaign look. */
  accent?: string;
}

const LBR_ASSETS = "/projects/love-beyond-romance";

export const partnershipAnnouncement: BlogPost = {
  title:
    "DTI Announces Strategic Partnership with Yonkodo Foundation for “Love Beyond Romance”",
  category: "Partnerships",
  date: "December 5, 2026",
  readTime: "4 min read",
  slug: "dti-announces-strategic-partnership-with-yonkodo-foundation-for-love-beyond-romance",
  excerpt:
    "The Developmental Theatre Initiative (DTI) has announced a strategic partnership with Yonkodo Foundation for Love Beyond Romance: Faith, Relationships and Mental Health, a Theatre for Development project that opens honest conversations about love, trust and emotional wellbeing.",
  image: `${LBR_ASSETS}/church-edition-banner.jpeg`,
  poster: `${LBR_ASSETS}/church-edition-poster.jpeg`,
  accent: "#E8628A",
  blocks: [
    {
      type: "partners",
      logos: [
        { src: "/logo.png", alt: "Developmental Theatre Initiative" },
        { src: `${LBR_ASSETS}/yonkodo-logo.jpeg`, alt: "Yonkodo Foundation" },
      ],
      caption: "Accra · A strategic partnership for Love Beyond Romance",
    },
    {
      type: "paragraph",
      text: "The partnership will strengthen the project's reach and impact as DTI prepares its next edition for adults aged 18 and above. The edition is planned for May 2027, which the Mental Health Authority (MHA) has designated Purple Month for mental health awareness in Ghana.",
    },
    {
      type: "quote",
      paragraphs: [
        "We believe that conversations about love, relationships and mental health must go beyond conventional discussions and reach the spaces where young people live, learn, worship and build relationships. Through Love Beyond Romance, we are using Theatre for Development to create an environment where difficult experiences can be expressed, important questions can be explored and meaningful conversations can begin.",
        "Our partnership with Yonkodo Foundation is an important step towards strengthening this vision. By bringing together our respective strengths and expertise, we hope to create a more meaningful platform for youth engagement, mental health awareness and social change. We recognise that no single organisation can address these complex issues alone, and we believe that collective action is essential to creating healthier individuals, relationships and communities.",
      ],
      author: "Enoch Aggrey",
      role: "Founder and Executive Director, Developmental Theatre Initiative (DTI)",
    },
    { type: "heading", text: "Building on a successful pilot" },
    {
      type: "paragraph",
      text: "Love Beyond Romance was conceptualised by Mr. Aggrey and first delivered on 31 March 2026 at the University of Ghana, in collaboration with the Department of Theatre Arts. The programme featured When Love Hurts, a play about financial pressure, peer expectation and silence in a young couple's relationship. It deliberately ends unresolved so the audience can take over the conversation. A psychologist was on site throughout.",
    },
    {
      type: "stats",
      items: [
        { value: "~800", label: "attended the University of Ghana pilot" },
        { value: "~600", label: "participants expected at the Church Edition" },
        { value: "May 2027", label: "next edition, in Purple Month" },
      ],
    },
    {
      type: "paragraph",
      text: "Many participants said the story mirrored their own lives, and the discussion went beyond the play to topics such as trust, betrayal and fear of vulnerability.",
    },
    {
      type: "image",
      src: "/gallery/love-project.jpg",
      alt: "Love Beyond Romance pilot poster",
      caption: "The University of Ghana pilot, 31 March 2026.",
    },
    { type: "heading", text: "How the programme works" },
    {
      type: "steps",
      items: [
        {
          title: "Participatory drama",
          description:
            "A story on love, trust, betrayal, emotional distress and peer pressure.",
        },
        {
          title: "Facilitated dialogue",
          description:
            "Audiences reflect, suggest alternative responses and share views.",
        },
        {
          title: "Mental health session",
          description: "Led by a qualified practitioner.",
        },
        {
          title: "Faith & values reflection",
          description:
            "Led by pastoral leaders. It complements professional care and never replaces it.",
        },
        {
          title: "Counselling & referral",
          description:
            "Information on professional counselling and where to find qualified support.",
        },
      ],
    },
    { type: "heading", text: "What's next" },
    {
      type: "paragraph",
      text: "The next edition will include a staged forum, where audience members step into the scene and try alternative responses, and a counselling corner staffed by qualified professionals. Yonkodo Foundation will draw on mental health professionals within its network to provide professional input and support for the initiative. Venue and date will be announced once confirmed.",
    },
    {
      type: "quote",
      paragraphs: [
        "At Yonkodo Foundation, we believe that mental health must be understood from a holistic perspective. It is not simply about the absence or presence of mental illness; it is also about our emotional well-being, the quality of our relationships, our sense of belonging, our ability to connect with others and the environments in which we live and interact.",
        "We are particularly excited about the opportunity to use theatre and storytelling as tools for mental health awareness and social engagement. Sometimes, a compelling story, a relatable character or a moment on stage can communicate something that opens a person's mind, challenges an assumption or encourages a conversation they may otherwise have avoided.",
      ],
      author: "The Yonkodo Team",
      role: "Yonkodo Foundation",
    },
    {
      type: "cta",
      title: "Get involved",
      text: "DTI invites faith communities, schools, mental health professionals, development organisations and corporate partners to support the project through funding, expertise or in-kind contributions. Volunteers are needed as actors, media and publicity, interviewers, welfare and logistics, and every volunteer receives a Certificate of Participation.",
      actions: [
        {
          label: "Explore the project",
          href: "/projects/love-beyond-romance",
          primary: true,
        },
        { label: "Volunteer with us", href: "/volunteer" },
        {
          label: "Become a sponsor",
          href: "mailto:partnership@developmentaltheatreinitiative.com?subject=Love%20Beyond%20Romance%20sponsorship",
        },
      ],
    },
    {
      type: "note",
      text: "Love Beyond Romance is an educational and community-engagement initiative and is not a substitute for clinical diagnosis, therapy or emergency mental health care. Contact: +233 24 713 4085 · info@developmentaltheatreinitiative.com",
    },
    {
      type: "about",
      title: "About DTI",
      text: "The Developmental Theatre Initiative is a non-profit organisation, founded in 2025, that uses theatre, creative arts and community participation to promote sustainable development in Ghana and beyond.",
    },
  ],
};

export const featuredPost: BlogPost = {
  title: "When the Water Rises, It Remembers What We Threw Away",
  category: "Advocacy",
  date: "May 9, 2026",
  readTime: "5 min read",
  slug: "when-the-water-rises-it-remembers-what-we-threw-away",
  excerpt:
    "There’s something deeply unsettling about the image of the Earth half-submerged in water—surrounded by floating plastic, struggling to breathe beneath a surface we polluted. It feels distant, almost symbolic… until the rains come.",
  image: "/blog-1.jpeg",
  content: [
    "There’s something deeply unsettling about the image of the Earth half-submerged in water—surrounded by floating plastic, struggling to breathe beneath a surface we polluted. It feels distant, almost symbolic… until the rains come.",
    "Then it becomes real.",
    "In many of our communities, flooding is no longer a rare disaster. It is becoming a predictable season. Streets turn into rivers. Homes fill with water. Lives are disrupted—sometimes lost. And yet, beneath every flood lies a quieter truth we often avoid:",
    "Floods are not always accidents. Sometimes, they are consequences.",
    "The Journey of a Plastic Bag",
    "It starts small.",
    "A sachet of water tossed aside. A plastic bag dropped into a gutter. A pile of waste swept into a drain “just to clear the front of the house.”",
    "It disappears from sight—but not from existence.",
    "When rain falls, that same waste begins a journey. It gathers with others, forming invisible blockades beneath the surface. Drains that were meant to carry water away become clogged arteries. The system fails.",
    "And when it fails, the water has nowhere to go… except back to us.",
    "When Drains Are Blocked, Nature Responds",
    "Water does not argue. It does not negotiate.",
    "It simply follows the path available to it.",
    "Blocked drains force water into our streets, our homes, our shops. What we experience as “flooding” is often just water reclaiming space that we unknowingly took from it.",
    "And the damage goes beyond inconvenience:",
    "Property is destroyed. Roads become unsafe. Diseases spread quickly in contaminated water. Families are displaced overnight.",
    "What hurts the most is that many of these outcomes are preventable.",
    "The Hard Truth We Must Face",
    "We cannot complain about floods while contributing to them.",
    "It’s a difficult truth—but an important one.",
    "Blaming the government, the system, or the weather alone ignores the everyday actions that build up into major problems. Yes, infrastructure matters. Yes, policies matter. But so do habits.",
    "Every piece of waste dumped into a gutter is a small decision with a large consequence.",
    "Changing the Story, One Habit at a Time",
    "Imagine a different reality.",
    "Clean gutters. Free-flowing drains. Rainwater moving smoothly through systems designed to carry it away. Communities prepared—not panicking—when the rains arrive.",
    "This vision is not impossible. It starts with simple, consistent actions:",
    "Dispose of waste properly. Avoid dumping in gutters, no matter how convenient it seems. Participate in community clean-up efforts. Educate others, especially the younger generation.",
    "Change does not begin with grand gestures. It begins with daily discipline.",
    "A Collective Responsibility",
    "The message is clear:",
    "Blocked drains cause flooding.",
    "But behind that statement is a deeper call—for responsibility, for awareness, and for change.",
    "We are not powerless in the face of environmental challenges. In fact, we are central to both the problem and the solution.",
    "Final Reflection",
    "The next time the sky darkens and the rain begins to fall, ask yourself:",
    "Where will the water go?",
    "Because the answer depends, in part, on what we chose to do yesterday.",
    "Let’s stop dumping in gutters.",
    "Let’s stop creating the very disasters we fear.",
    "Because when the water rises, it doesn’t forget.",
  ],
};

export const featuredPostMiddle: BlogPost = {
  title:
    "Dirty Surroundings, Poor Health: Why Our Environment Is a Matter of Life and Death",
  category: "Impact",
  date: "May 4, 2026",
  readTime: "5 min read",
  slug: "dirty-surroundings-poor-health-why-our-environment-is-a-matter-of-life-and-death",
  excerpt:
    "Look closely at the image: the Earth, wrapped in a plastic bag like waste waiting to be discarded. It’s a haunting metaphor—but also an uncomfortable truth. The environment we neglect today is the same one that shapes our health tomorrow.",
  image: "/blog-3.jpeg",
  content: [
    "Look closely at the image: the Earth, wrapped in a plastic bag like waste waiting to be discarded. It’s a haunting metaphor—but also an uncomfortable truth. The environment we neglect today is the same one that shapes our health tomorrow.",
    "Across communities, especially in rapidly growing urban and peri-urban areas, sanitation challenges are no longer just about aesthetics—they are directly tied to survival. Diseases like malaria, cholera, and typhoid are not random misfortunes. They are often the predictable outcomes of the conditions we tolerate.",
    "The Silent Link Between Dirt and Disease",
    "A dirty environment is not just unpleasant—it is dangerous.",
    "Stagnant water collected in discarded containers becomes a breeding ground for mosquitoes, the carriers of malaria. Poor waste disposal contaminates water sources, paving the way for cholera outbreaks. Unhygienic surroundings invite flies and bacteria that spread typhoid and other infections.",
    "These are not distant problems. They are happening in our neighborhoods, in our markets, around our homes.",
    "The truth is simple:",
    "When we neglect our environment, we create the perfect conditions for disease to thrive.",
    "Beyond Government: A Shared Responsibility",
    "It is easy to point fingers at authorities, waste management systems, or infrastructure gaps. And yes, these systems matter. But lasting change begins at the community and individual levels.",
    "Where do we dump our waste? Do we clean our surroundings regularly? Do we educate others, especially children, about sanitation?",
    "Environmental hygiene is not a one-time activity—it is a daily commitment.",
    "The Cost of Neglect",
    "Ignoring sanitation doesn’t just affect health—it affects livelihoods.",
    "Medical expenses rise when preventable diseases spread. Productivity drops as people fall ill. Communities lose their vibrancy and attractiveness.",
    "In contrast, clean environments promote tourism, economic growth, and a higher quality of life. Simply put, clean spaces create healthy, thriving communities.",
    "Changing the Narrative Through Action",
    "This is where advocacy, education, and community engagement come in. Initiatives like Clean Earth, Clear Future are not just campaigns—they are movements aimed at reshaping mindsets and behaviors.",
    "Through storytelling, theatre, and community dialogue, people begin to see that sanitation is not someone else’s job—it is everyone’s responsibility.",
    "Because real change happens when people don’t just hear messages… they feel them.",
    "A Call to Action",
    "The message is clear and urgent: Dirty surroundings equal poor health. But the opposite is also true: Clean surroundings create healthier lives.",
    "So today, start small: Pick up waste around your home. Dispose of trash responsibly. Encourage others to do the same.",
    "Because protecting the environment is not just about saving the planet—it is about saving ourselves.",
    "The Earth is not meant to be wrapped in waste. It is meant to sustain life.",
    "Let’s treat it that way.",
  ],
};

export const featuredPostTwo: BlogPost = {
  title: "Obra Ne Wara Wabo: The Life You Build Is the Life You Live",
  category: "Advocacy",
  date: "April 17, 2026",
  readTime: "4 min read",
  slug: "obra-ne-wara-wabo-the-life-you-build-is-the-life-you-live",
  excerpt:
    "Life is what you have made it. Not what is handed to you, not what is done for you, but what you choose to build, protect, and sustain. Today, that truth speaks directly to one of the most urgent challenges of our time: plastic pollution.",
  image: "/clean-earth-initiative.jpeg",
  content: [
    "“Obra ne wara wabo”. Life is what you have made it. Not what is handed to you, not what is done for you, but what you choose to build, protect, and sustain.",
    "Today, that truth speaks directly to one of the most urgent challenges of our time: plastic pollution.",
    "Your health is your life. And increasingly, that life is under threat, not by distant forces, but by the everyday choices we ignore.",
    "Plastic pollution is quietly but aggressively shaping the future of our generation. It goes beyond the visible litter on our streets and in our gutters. It is degrading the very foundation of our existence: our health, our environment, and our economic strength.",
    "When plastics invade our ecosystems, they don’t just disappear. They break down into smaller particles, infiltrating the air we breathe, the water we drink, and the food we eat. Over time, this reduces the quality of human health, weakening the very workforce that drives productivity. A weakened population cannot sustain strong economic growth. In this way, plastic pollution is not just an environmental issue, it is a development crisis.",
    "The physical consequences are even more immediate. Choked drainages filled with plastic waste continue to trigger floods in our communities, destroying homes, livelihoods, and infrastructure. Our water bodies are polluted, making clean water increasingly scarce and unsafe.",
    "Perhaps the most alarming impact lies beneath our feet. Our soils, once fertile and life-giving, are being contaminated with non-biodegradable plastics. This reduces agricultural productivity, threatens food security, and endangers the livelihoods of farmers. When the land can no longer produce, the ripple effects touch every sector of society.",
    "This is the reality we have built. And by the wisdom of “Obra ne wara wabo,” it is also the reality we have the power to change.",
    "The question is no longer whether plastic pollution is a problem. The question is whether we are ready to take responsibility for the life we are shaping.",
    "Change begins with awareness, but it does not end there. It requires action; intentional, collective, and sustained. It requires individuals, communities, institutions, and leaders to rise beyond convenience and choose responsibility.",
    "We must rethink our consumption habits. We must support and demand better waste management systems. We must educate, engage, and involve communities in solutions that are practical and lasting.",
    "Because at the end of the day, the future is not something we wait for. It is something we create.",
    "Let us rise. Let us act. Let us shape a future where life is not diminished by our neglect, but strengthened by our choices.",
  ],
};

export const featuredPostFourth: BlogPost = {
  title:
    "Stop Blaming Government Alone: A Clean Country Begins with Disciplined Citizens",
  category: "Advocacy",
  date: "May 16, 2026",
  readTime: "5 min read",
  slug: "stop-blaming-government-alone-a-clean-country-begins-with-disciplined-citizens",
  excerpt:
    "A nation cannot become clean if its citizens refuse to practice cleanliness. Too often, people blame authorities for conditions they actively contribute to every single day.",
  image: "/blog-2.jpeg",
  content: [
    "By Developmental Theatre Initiative (DTI)",
    "Clean Earth, Clear Future Campaign",
    "Whenever communities become dirty, drains become choked, or floods destroy homes, one reaction is almost always the same:",
    "“Government has failed.”",
    "While leadership, policies, and sanitation systems are important, there is another truth many people avoid confronting:",
    "A nation cannot become clean if its citizens refuse to practice cleanliness.",
    "Too often, people blame authorities for conditions they actively contribute to every single day. Waste is thrown from moving vehicles. Gutters are used as dumping sites. Plastic waste is dropped on streets without a second thought. Public spaces are treated carelessly, as though responsibility belongs to someone else.",
    "Then, when floods occur or diseases spread, the blame begins.",
    "But the reality is this: No government can clean a country whose people are committed to making it dirty.",
    "Systems Matter, But Habits Matter More",
    "It is true that governments must provide better waste management systems, sanitation infrastructure, and stronger environmental policies. Communities deserve cleaner streets, proper drainage systems, and efficient waste collection services.",
    "However, even the best systems can fail when citizens ignore basic responsibility.",
    "A clean environment is not created by policies alone. It is built daily through discipline, awareness, and personal choices.",
    "• Choosing not to litter\n• Keeping surroundings clean\n• Respecting public spaces\n• Disposing of waste properly\n• Participating in community sanitation efforts",
    "These habits may seem small, but they determine the condition of entire communities.",
    "The Culture of “Someone Else Will Do It”",
    "One of the greatest enemies of environmental cleanliness is the mentality that sanitation is somebody else’s job.",
    "People expect sweepers to clean places they deliberately dirty. Communities wait for authorities to clear gutters that residents continue to fill with rubbish. Citizens demand change while refusing to change their own behavior.",
    "But national development cannot succeed without citizen responsibility.",
    "A clean country starts first with disciplined people.",
    "Environmental Problems Affect Everyone",
    "Poor sanitation does not discriminate.",
    "When drains are blocked, entire neighborhoods flood. When waste is burned irresponsibly, everyone breathes polluted air. When dirty environments attract disease, both rich and poor are affected.",
    "Environmental neglect eventually returns to the same communities that created it.",
    "This is why sanitation should never be viewed as an optional duty. It is directly connected to public health, safety, and quality of life.",
    "Be Part of the Solution",
    "Through the Clean Earth, Clear Future campaign, the Developmental Theatre Initiative (DTI) continues to encourage citizens to stop waiting for change and begin becoming part of it.",
    "Communities become cleaner when:\n• Citizens stop littering\n• Residents participate in clean-up exercises\n• Young people are educated on sanitation\n• Individuals take ownership of their surroundings\n• Everyone understands that cleanliness is a shared responsibility",
    "Real transformation happens when people stop asking, “What is the government doing?” and start asking, “What am I doing?”",
    "Final Reflection",
    "Yes, systems matter.",
    "But habits matter more.",
    "If we truly want cleaner communities, healthier environments, and safer cities, then responsibility must begin with all of us.",
    "Let us stop blaming government alone.",
    "Let us become part of the solution.",
  ],
};

export const blogPosts: BlogPost[] = [
  {
    title:
      "Communities Must Wake Up: Blocked Drains Are Turning Rain Into Disaster",
    category: "Advocacy",
    date: "May 7, 2026",
    slug: "communities-must-wake-up-blocked-drains-are-turning-rain-into-disaster",
    readTime: "4 min read",
    excerpt:
      "Flooding has become one of the most recurring environmental challenges affecting many communities across Ghana. Environmental experts say the problem often begins closer to home.",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
    content: [
      "By Developmental Theatre Initiative (DTI)",
      "Flooding has become one of the most recurring environmental challenges affecting many communities across Ghana. Whenever heavy rains fall, streets overflow, homes are submerged, businesses are disrupted, and families are left struggling to recover from the damage. While many blame the intensity of the rainfall, environmental experts and advocates say the problem often begins much closer to home—with the way people treat their environment.",
      "According to the Developmental Theatre Initiative (DTI) through its environmental campaign, Clean Earth, Clear Future, blocked drains caused by indiscriminate waste disposal are contributing significantly to flooding in many urban and rural communities.",
      "Plastic waste, sachet rubbers, bottles, and household refuse dumped into gutters prevent the free flow of water through drainage systems. As a result, rainwater accumulates quickly, causing floods that could otherwise have been prevented.",
      "“Floods are not always accidents; many are the results of human actions,” the campaign emphasizes. “When drains are filled with rubbish, the consequences eventually return to the community.”",
      "The campaign also highlights the dangerous health risks associated with poor sanitation and flooding. Stagnant and contaminated water creates breeding grounds for mosquitoes and bacteria, increasing the spread of diseases such as malaria, cholera, and typhoid.",
      "Beyond health concerns, flooding destroys property, affects transportation, interrupts education and business activities, and places financial burdens on already struggling families.",
      "Developmental Theatre Initiative (DTI), known for using creative arts and community engagement to drive social change, believes that solving environmental problems requires both education and active citizen participation. Through the Clean Earth, Clear Future campaign, the organization seeks to raise awareness about sanitation, environmental responsibility, and behavioral change.",
      "The initiative encourages citizens to:\n• Stop dumping waste into gutters and water bodies\n• Practice proper sanitation and waste management\n• Join community clean-up exercises\n• Educate others on the importance of environmental care",
      "DTI believes that lasting change begins with individual responsibility and collective action. According to the organization, communities cannot continue contributing to environmental destruction while expecting different outcomes during the rainy season.",
      "As Ghana continues to face environmental and sanitation challenges, campaigns like Clean Earth, Clear Future serve as an important reminder that protecting the environment is a shared responsibility.",
      "The message remains simple but urgent:\nKeep the drains clean. Protect lives. Prevent floods.",
    ],
  },
  {
    title: "The Price of Love: A Reflection on Tradition and Modernity",
    category: "Projects",
    date: "February 10, 2026",
    slug: "the-price-of-love-a-reflection-on-tradition-and-modernity",
    readTime: "7 min read",
    excerpt:
      "Behind the scenes of our award-winning stage play exploring cultural practices and modern influences in marriage across communities in Ghana.",
    image:
      "https://images.unsplash.com/photo-1598387846148-47e82ee120cc?w=800&q=80",
  },
  {
    title: "From Cleanup to Policy: How One Performance Changed a Community",
    category: "Impact",
    date: "January 15, 2026",
    slug: "from-cleanup-to-policy-how-one-performance-changed-a-community",
    readTime: "8 min read",
    excerpt:
      "The remarkable story of how a single DTI theatre performance on environmental hygiene led to a community-wide cleanup and a municipal government commitment.",
    image:
      "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&q=80",
  },
  {
    title: "Youth Voices: Training the Next Generation of Theatre Advocates",
    category: "Workshops",
    date: "December 12, 2025",
    slug: "youth-voices-training-the-next-generation-of-theatre-advocates",
    readTime: "5 min read",
    excerpt:
      "How DTI's educational workshops are equipping young Ghanaians with the storytelling tools to become advocates for change in their own communities.",
    image:
      "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=800&q=80",
  },
  {
    title:
      "Partnering for Impact: DTI's Approach to Institutional Collaboration",
    category: "Partnerships",
    date: "November 30, 2025",
    slug: "partnering-for-impact-tfdis-approach-to-institutional-collaboration",
    readTime: "4 min read",
    excerpt:
      "Exploring how DTI works with NGOs, government agencies, and local institutions to create scalable, sustainable social development programs.",
    image:
      "https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?w=800&q=80",
  },
  {
    title:
      "Digital Storytelling: Using Theatre to Drive Change in the Social Media Era",
    category: "Impact",
    date: "March 20, 2026",
    slug: "digital-storytelling-using-theatre-to-drive-change-in-the-social-media-era",
    readTime: "6 min read",
    excerpt:
      "How DTI is blending traditional theatre with digital platforms to reach wider audiences, amplify social advocacy, and engage Ghana’s youth through storytelling online.",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80",
  },
];

export const allBlogPosts: BlogPost[] = [
  partnershipAnnouncement,
  featuredPost,
  featuredPostMiddle,
  featuredPostTwo,
  featuredPostFourth,
  ...blogPosts,
];

export const categoryColors: Record<string, string> = {
  Education: "bg-blue-100 text-blue-700",
  Advocacy: "bg-orange-100 text-orange-700",
  Culture: "bg-purple-100 text-purple-700",
  Projects: "bg-teal-100 text-teal-700",
  Impact: "bg-green-100 text-green-700",
  Workshops: "bg-yellow-100 text-yellow-700",
  Partnerships: "bg-pink-100 text-pink-700",
};
