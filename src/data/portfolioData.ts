import heroChromeArt from '../assets/images/studio_hero_chrome_1798384000094.jpg';
import conceptWebArt from '../assets/images/concept_web_lab_1798384002577.jpg';
import conceptPosterArt from '../assets/images/concept_poster_glass_1798384007774.jpg';
import conceptVideoArt from '../assets/images/concept_video_prism_1798383998862.jpg';
import conceptMusicArt from '../assets/images/concept_music_chrome_1798384000159.jpg';

export const HERO_STUDIO_ART = heroChromeArt;
export const DEFAULT_PORTRAIT_URL = '/assets/aistudio/Professional_South_Asian_Portrait_0e957930.png';

export type ExplorationStatus = 'Curious' | 'Exploring' | 'Learning';

export type ProjectStatus = 'Completed' | 'In Progress' | 'Experiment' | 'Coming Soon';

export interface ProjectMediaLink {
  label: string;
  url: string;
  youtubeId?: string;
  isShort?: boolean;
  note?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  status: ProjectStatus;
  summary: string;
  description: string;
  toolsExplored: string[];
  liveUrl?: string;
  repoUrl?: string;
  /** Playable or external links associated with this experiment (e.g. YouTube songs/shorts) */
  mediaLinks?: ProjectMediaLink[];
  /** Conceptual studio visual OR real screenshot uploaded by Nisha */
  imageUrl?: string;
  /** True when showing generated abstract mood art instead of an actual screenshot */
  isConceptualVisual?: boolean;
  learningNote?: string;
  isFutureSlot?: boolean;
}

export interface ExplorationArea {
  id: string;
  title: string;
  status: ExplorationStatus;
  note: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  items: {
    name: string;
    label: 'Learning' | 'Exploring' | 'Familiar with' | 'Explored';
  }[];
}

export interface EducationEntry {
  id: string;
  title: string;
  detail: string;
  meta: string;
  status: 'Currently pursuing' | 'Completed';
}

export interface TrainingEntry {
  id: string;
  title: string;
  description: string;
  platformsExplored: string[];
  takeaway: string;
}

export interface PortfolioData {
  personal: {
    name: string;
    positioning: string;
    supportingLine: string;
    centralStatement: string;
    heroIntro: string;
    country: string;
    portraitUrl: string;
    aboutGreeting: string;
    aboutParagraphs: string[];
    aboutHighlight: string;
    beyondTheScreen: string[];
    currentFocusIntro: string;
    currentFocusPoints: string[];
    currentFocusClosing: string;
    connectIntro: string;
    linkedInUrl: string;
    githubUrl: string;
    youtubeUrl: string;
    youtubeHandle: string;
    email: string;
    footerLine: string;
  };
  explorationNote: string;
  explorationAreas: ExplorationArea[];
  projects: ProjectItem[];
  skillGroups: SkillGroup[];
  education: EducationEntry[];
  training: TrainingEntry[];
}

export const initialPortfolioData: PortfolioData = {
  personal: {
    name: 'Nisha Bhatt',
    positioning: 'Technology & AI Explorer',
    supportingLine: 'Computer Science Student · Creative Thinker · Lifelong Learner',
    centralStatement:
      'Exploring possibilities, experimenting with ideas, and discovering where technology can take me.',
    heroIntro:
      "I'm curious about technology, creativity, and the possibilities that emerge when ideas meet experimentation.",
    country: 'Nepal',
    portraitUrl: DEFAULT_PORTRAIT_URL,
    aboutGreeting: "Hello, I'm Nisha.",
    aboutParagraphs: [
      "I'm a Grade 11 Computer Science student from Nepal, curious about technology, artificial intelligence, creativity, and the endless possibilities of the digital world.",
      "I'm currently in a phase of exploration. Rather than limiting myself to one career path, I want to use my learning journey to discover different areas of technology, experiment with new ideas, develop practical skills, and understand where my interests truly lie.",
      'From experimenting with AI tools and creating digital projects to exploring programming and emerging technologies, I enjoy learning by doing and discovering how things work.',
      'I believe that choosing a future becomes easier when you give yourself the opportunity to explore it first.',
      'This portfolio is a collection of my experiments, projects, learning experiences, and discoveries along the way.',
    ],
    aboutHighlight:
      "I'm not here to show that I've figured everything out. I'm here to document everything I'm discovering.",
    beyondTheScreen: [
      "I enjoy learning, asking questions, exploring ideas, and improving how I communicate them. I'm interested in developing my critical thinking, creativity, problem-solving, and ability to understand complex topics.",
      'This space can grow over time to include writing, presentations, community participation, or other interests I choose to share publicly.',
    ],
    currentFocusIntro:
      "I'm using my time as a student to explore different areas of technology before choosing a specific direction for further study.",
    currentFocusPoints: [
      'Build a stronger foundation in computer science.',
      'Experiment with different technologies and tools.',
      'Create practical projects.',
      'Learn how different fields connect.',
      'Discover the subjects and problems that genuinely interest me.',
    ],
    currentFocusClosing: 'This focus may change as I learn more.',
    connectIntro:
      "I'd be happy to connect with people who enjoy learning, creating, sharing ideas, and exploring technology.",
    linkedInUrl: 'https://www.linkedin.com/in/nisha-bhatt-1422973a0/',
    githubUrl: 'https://github.com/bhattnisha231-arch',
    youtubeUrl: 'https://www.youtube.com/@yapwithnomi',
    youtubeHandle: '@yapwithnomi',
    email: 'bhattnisha231@gmail.com',
    footerLine: 'Made with curiosity and a willingness to keep learning.',
  },
  explorationNote:
    'These are areas of curiosity and exploration, not claims of expertise.',
  explorationAreas: [
    {
      id: 'exp-ai',
      title: 'Artificial Intelligence & Generative AI',
      status: 'Exploring',
      note: 'Experimenting with prompts, multimodal tools, and creative AI workflows.',
    },
    {
      id: 'exp-prog',
      title: 'Programming & Software Development',
      status: 'Learning',
      note: 'Building foundational logic through C programming fundamentals.',
    },
    {
      id: 'exp-web',
      title: 'Web Development',
      status: 'Learning',
      note: 'Starting with HTML, layout structure, and AI-assisted site building.',
    },
    {
      id: 'exp-cyber',
      title: 'Cybersecurity',
      status: 'Curious',
      note: 'Interested in understanding how digital systems stay safe and resilient.',
    },
    {
      id: 'exp-data',
      title: 'Data Science & Analytics',
      status: 'Curious',
      note: 'Curious about how patterns in data help answer real-world questions.',
    },
    {
      id: 'exp-robotics',
      title: 'Robotics & Emerging Technologies',
      status: 'Curious',
      note: 'Following how software and physical hardware begin to intersect.',
    },
    {
      id: 'exp-uiux',
      title: 'UI/UX & Digital Product Design',
      status: 'Exploring',
      note: 'Paying attention to how layout, clarity, and aesthetics shape experience.',
    },
    {
      id: 'exp-creative',
      title: 'Digital Creativity & Content Creation',
      status: 'Exploring',
      note: 'Combining visuals, short video, music, and digital storytelling.',
    },
    {
      id: 'exp-society',
      title: 'Technology, Society & Problem-Solving',
      status: 'Curious',
      note: 'Thinking about how technology affects people and everyday life.',
    },
  ],
  projects: [
    {
      id: 'proj-portfolio',
      title: 'Personal Portfolio Website',
      category: 'Web / Personal Project',
      status: 'In Progress',
      summary:
        'A personal website created to bring together my interests, learning experiences, experiments, and projects.',
      description:
        'A personal website created to bring together my interests, learning experiences, experiments, and projects. This portfolio is also part of my exploration of web development and AI-assisted creation.',
      toolsExplored: ['Google AI Studio', 'GitHub', 'Replit'],
      imageUrl: conceptWebArt,
      isConceptualVisual: true,
      learningNote:
        'Ongoing learning space — updated as I try new layouts, refine writing, and document real work.',
    },
    {
      id: 'proj-posters',
      title: 'AI Advertisement & Poster Designs',
      category: 'AI / Graphic Design',
      status: 'Experiment',
      summary:
        'Visual experiments exploring how generative AI can support creative concepts, poster design, and digital advertising.',
      description:
        'A collection of visual experiments exploring how generative AI can support creative concepts, poster design, and digital advertising.',
      toolsExplored: ['ChatGPT'],
      imageUrl: conceptPosterArt,
      isConceptualVisual: true,
      learningNote:
        'Focused on testing visual concepts, layout ideas, and messaging with generative assistance.',
    },
    {
      id: 'proj-video',
      title: 'AI Video Creation',
      category: 'AI / Video / Creative Media',
      status: 'Experiment',
      summary:
        'An experiment in AI-assisted video creation, including a short story video created using Claude and published on YouTube.',
      description:
        'An experiment in AI-assisted video creation, exploring how generated content and video editing can work together to tell a visual story. Features a published YouTube Short created using Claude on my separate creative channel (@yapwithnomi).',
      toolsExplored: ['Claude', 'Google AI Studio', 'CapCut'],
      liveUrl: 'https://youtube.com/shorts/CpCp69zZn-g',
      mediaLinks: [
        {
          label: 'गरिब केटाको अन्तिम सिक्का | Nepali Moral Story',
          url: 'https://youtube.com/shorts/CpCp69zZn-g',
          youtubeId: 'CpCp69zZn-g',
          isShort: true,
          note: 'AI video created using Claude · YouTube Short',
        },
      ],
      imageUrl: conceptVideoArt,
      isConceptualVisual: true,
      learningNote:
        'Exploring pacing, sequencing, and how edited visuals work alongside AI-generated material. Published on @yapwithnomi.',
    },
    {
      id: 'proj-music',
      title: 'AI Music Experiment',
      category: 'AI / Music / Creative Media',
      status: 'Experiment',
      summary:
        'Creative experiments with AI music generation and lyric video presentation — featuring 2 published songs on YouTube.',
      description:
        'A creative experiment with AI music generation and visual presentation, including exploring how music can be paired with subtitles and video. Two original songs are published on my separate creative YouTube channel (@yapwithnomi).',
      toolsExplored: ['Suno AI'],
      liveUrl: 'https://www.youtube.com/@yapwithnomi',
      mediaLinks: [
        {
          label: 'Original AI Song 01',
          url: 'https://youtu.be/cMbRsDZNXTA',
          youtubeId: 'cMbRsDZNXTA',
          note: 'Published on YouTube (@yapwithnomi)',
        },
        {
          label: 'A Little Somewhere — Official Lyric Video',
          url: 'https://youtu.be/kYYgfPvPa_c',
          youtubeId: 'kYYgfPvPa_c',
          note: 'Original lyric video · Published on YouTube (@yapwithnomi)',
        },
      ],
      imageUrl: conceptMusicArt,
      isConceptualVisual: true,
      learningNote:
        'Investigating how generated audio interacts with lyric timing, subtitles, and visual mood. Published on @yapwithnomi.',
    },
    {
      id: 'proj-future',
      title: 'Future Experiments',
      category: 'Open Lab Slot',
      status: 'Coming Soon',
      summary:
        'A space reserved for real projects I create next as I continue exploring new areas of technology.',
      description:
        'A space for projects I create as I explore new areas. Each entry will be added only when I have something real to share.',
      toolsExplored: [],
      isFutureSlot: true,
    },
  ],
  skillGroups: [
    {
      id: 'sg-prog',
      title: 'Programming & Web',
      subtitle: 'Building technical foundations step by step.',
      items: [
        { name: 'C programming fundamentals', label: 'Learning' },
        { name: 'HTML & web development', label: 'Learning' },
        { name: 'AI-assisted coding', label: 'Exploring' },
      ],
    },
    {
      id: 'sg-ai',
      title: 'AI & Digital Tools',
      subtitle: 'Hands-on familiarity through daily curiosity and training.',
      items: [
        { name: 'ChatGPT', label: 'Familiar with' },
        { name: 'Google Gemini', label: 'Familiar with' },
        { name: 'Claude', label: 'Familiar with' },
        { name: 'Google AI Studio', label: 'Exploring' },
        { name: 'Prompt writing & experimentation', label: 'Exploring' },
        { name: 'AI-assisted content creation', label: 'Exploring' },
      ],
    },
    {
      id: 'sg-creative',
      title: 'Creative Tools',
      subtitle: 'Visual, audio, and storytelling media explored.',
      items: [
        { name: 'Canva', label: 'Familiar with' },
        { name: 'CapCut', label: 'Exploring' },
        { name: 'Suno AI', label: 'Exploring' },
        { name: 'Graphic design fundamentals', label: 'Learning' },
        { name: 'Digital marketing fundamentals', label: 'Learning' },
      ],
    },
    {
      id: 'sg-platforms',
      title: 'Development Platforms',
      subtitle: 'Environments introduced while building and publishing.',
      items: [
        { name: 'GitHub', label: 'Explored' },
        { name: 'Replit', label: 'Explored' },
        { name: 'Netlify', label: 'Explored' },
      ],
    },
  ],
  education: [
    {
      id: 'edu-11',
      title: 'Grade 11 — Computer Science',
      detail: 'Nepal',
      meta: 'Current level',
      status: 'Currently pursuing',
    },
    {
      id: 'edu-see',
      title: 'Secondary Education Examination (SEE)',
      detail: 'Completed in 2082 BS',
      meta: 'Reported result: 95.75%',
      status: 'Completed',
    },
  ],
  training: [
    {
      id: 'tr-ai',
      title: '20-Day AI Training Program',
      description:
        'Participated in a practical AI training program for teenagers, exploring artificial intelligence, creative applications, and digital tools.',
      platformsExplored: ['Google AI Studio', 'Replit', 'GitHub', 'Netlify'],
      takeaway:
        'The experience introduced me to experimenting with AI tools and taking ideas towards practical digital projects.',
    },
  ],
};
