export interface ProjectItem {
  id: string;
  title: string;
  category: 'Graphic Design' | 'Advertisements' | 'AI-generated Images' | 'AI Music' | 'AI Speeches';
  summary: string;
  description: string;
  toolsUsed: string[];
  image: string;
  aspectRatio?: string;
  metadata?: {
    prompt?: string;
    duration?: string;
    dimensions?: string;
    sampleRate?: string;
    style?: string;
    format?: string;
  };
}

export interface EducationItem {
  institution: string;
  degree: string;
  location: string;
  status: string;
  period: string;
  highlights: string[];
}

export interface TrainingItem {
  title: string;
  duration: string;
  status: 'Completed' | 'Currently Pursuing';
  focus: string[];
  description: string;
}

export interface TimelineMilestone {
  yearOrPhase: string;
  title: string;
  subtitle: string;
  description: string;
  type: 'education' | 'training' | 'achievement' | 'ambition';
}

export interface PortfolioData {
  personal: {
    name: string;
    location: string;
    email: string;
    headline: string;
    tagline: string;
    professionalIdentity: string;
    aboutText: string;
    careerObjective: string;
    languages: string[];
    softSkills: string[];
    socials: {
      github: string;
      linkedin: string;
      instagram: string;
    };
  };
  education: EducationItem[];
  training: TrainingItem[];
  skills: {
    category: string;
    items: { name: string; note?: string }[];
  }[];
  tools: {
    name: string;
    category: string;
    badge: string;
    description: string;
    useCases: string[];
  }[];
  projects: ProjectItem[];
  timeline: TimelineMilestone[];
}

export const initialPortfolioData: PortfolioData = {
  personal: {
    name: "Nisha Bhatt",
    location: "Nepal",
    email: "bhattnisha231@gmail.com",
    headline: "Exploring the intersection of AI, Design & Technology.",
    tagline: "Grade 11 Computer Science Student · Morning Glory Secondary School",
    professionalIdentity: "Aspiring AI & Creative Technology Professional | Graphic Designer | AI Enthusiast | Creative Content Creator",
    aboutText: "Motivated and creative Grade 11 Computer Science student at Morning Glory Secondary School in Nepal, with a deep curiosity for Artificial Intelligence, graphic design, digital marketing, and emerging technologies. I bridge human visual storytelling with state-of-the-art AI workflows, exploring how prompt engineering, multimodal models, and modern design frameworks can produce compelling digital experiences. Passionate about continuous learning, developing hands-on technical skills, and contributing fresh creative ideas to real-world teams.",
    careerObjective: "Seeking internship and beginner-level opportunities to apply my creative and technical skills, gain practical experience, learn from industry professionals, and grow in Artificial Intelligence, Information Technology, and digital creativity.",
    languages: ["Nepali (Native)", "English (Fluent)", "Hindi (Fluent)"],
    softSkills: [
      "Creative Thinking",
      "Communication Skills",
      "Problem-Solving",
      "Research & Fast Learning",
      "Adaptability",
      "Self-Motivation"
    ],
    socials: {
      github: "https://github.com/",
      linkedin: "https://linkedin.com/in/",
      instagram: "https://instagram.com/"
    }
  },
  education: [
    {
      institution: "Morning Glory Secondary School",
      degree: "Higher Secondary Education – Grade 11 (Computer Science)",
      location: "Nepal",
      status: "Currently Pursuing",
      period: "Present",
      highlights: [
        "Focus on fundamental computer science principles, algorithms, and logic",
        "Exploring introductory web development and computational thinking",
        "Actively applying self-taught AI and graphic design tooling to academic projects"
      ]
    },
    {
      institution: "Secondary Education Examination (SEE)",
      degree: "Secondary Level Graduation",
      location: "Nepal",
      status: "Completed",
      period: "2082 BS",
      highlights: [
        "Rigorous secondary schooling curriculum with high academic discipline",
        "Formed foundational interest in computing, mathematical problem solving, and design",
        "Successfully transitioned to Higher Secondary specialization in Computer Science"
      ]
    }
  ],
  training: [
    {
      title: "Artificial Intelligence Training",
      duration: "20-day intensive program",
      status: "Currently Pursuing",
      focus: ["Prompt Engineering", "Multimodal Generative Models", "AI Content Workflows", "Model Capabilities"],
      description: "Hands-on immersion into modern AI systems, prompt structuring techniques, generative imagery pipelines, voice synthesis, and ethical application of intelligent tools."
    },
    {
      title: "Digital Marketing Training",
      duration: "20-day specialized course",
      status: "Completed",
      focus: ["Social Media Fundamentals", "Visual Campaign Strategy", "Audience Engagement", "Content Creation"],
      description: "Comprehensive 20-day training covering foundational digital marketing principles, promotional asset design, campaign messaging, and creative distribution strategies."
    }
  ],
  skills: [
    {
      category: "AI Tools & Prompt Engineering",
      items: [
        { name: "Advanced Prompt Engineering", note: "Multi-turn context structuring and style conditioning" },
        { name: "Multimodal AI Workflows", note: "Text, image, speech, and multimodal synthesis" },
        { name: "AI Concept Generation", note: "Iterative visual ideation and creative direction" }
      ]
    },
    {
      category: "Design & Creative Media",
      items: [
        { name: "Graphic Design", note: "Visual balance, typography, spatial hierarchy, layout" },
        { name: "Digital Content Creation", note: "Promotional flyers, social assets, banners" },
        { name: "Poster & Ad Layouts", note: "High-impact visual communication for digital audiences" }
      ]
    },
    {
      category: "Generative Audio & Speech",
      items: [
        { name: "AI Image Generation", note: "Fine-tuned aesthetics, lighting, compositions" },
        { name: "AI-Assisted Music Generation", note: "Harmonics, electronic soundscapes, pacing" },
        { name: "AI Speech Synthesis", note: "Natural inflection, pacing, digital narration voiceovers" }
      ]
    },
    {
      category: "Marketing & Development",
      items: [
        { name: "Digital Marketing Fundamentals", note: "Audience targeting, brand messaging, visuals" },
        { name: "Basic Web Development", note: "HTML, CSS & modern responsive layout foundations (Currently learning)" }
      ]
    }
  ],
  tools: [
    {
      name: "Canva",
      category: "Design & Typography",
      badge: "Core Design Tool",
      description: "Used for creating posters, advertisements, promotional brand graphics, social media collaterals, and structured document design.",
      useCases: ["Digital Posters", "Marketing Creatives", "Brand Identity Prototypes", "Editorial Flyers"]
    },
    {
      name: "ChatGPT",
      category: "Reasoning & Writing",
      badge: "Language & Ideation",
      description: "Leveraged for creative copywriting, prompt refinement, research synthesis, brainstorming conceptual hooks, and workflow scripting.",
      useCases: ["Prompt Construction", "Creative Copywriting", "Concept Brainstorming", "Technical Research"]
    },
    {
      name: "Google Gemini",
      category: "Multimodal AI",
      badge: "Multimodal Intelligence",
      description: "Utilized for real-time multimodal analysis, generative visual exploration, coding assistance, and comprehensive knowledge grounding.",
      useCases: ["Visual Analysis", "Creative Prototyping", "Multimodal Experimentation", "Knowledge Synthesis"]
    },
    {
      name: "Claude",
      category: "Analysis & Technical Writing",
      badge: "Deep Synthesis",
      description: "Employed for nuanced editorial writing, structured prompt engineering architectures, code inspection, and rigorous learning dialogues.",
      useCases: ["In-Depth Concept Structuring", "Document Refinement", "System Prompt Logic", "Technical Tutorials"]
    }
  ],
  projects: [
    {
      id: "proj-1",
      title: "Spectrum: Editorial Swiss Poster & Brand Identity",
      category: "Graphic Design",
      summary: "Modern minimalist editorial poster series experimenting with geometric spatial tension and futuristic luminescence.",
      description: "A structured graphic design study exploring Swiss typography, asymmetric layout grids, and electric blue/ultraviolet luminescence on deep matte backdrops. Crafted to demonstrate how minimal editorial elements and bold geometric forms command viewer focus in promotional contexts.",
      toolsUsed: ["Canva", "Editorial Typography", "Color Theory"],
      image: "/src/assets/images/project_graphic_design_1793759488359.jpg",
      metadata: {
        dimensions: "A3 High-Resolution Digital Poster",
        style: "Swiss Neo-Brutalism & Modern Editorial",
        format: "Vector & Raster Composite"
      }
    },
    {
      id: "proj-2",
      title: "Bioluminescent Flora & Cybernetic Synthesis",
      category: "AI-generated Images",
      summary: "High-resolution conceptual portrait exploring organic biomechanical integration and atmospheric volumetric lighting.",
      description: "An AI-generated visual exploration created via precision prompt engineering. The piece balances ethereal organic botanicals with intricate mechanical cyberware, using a calibrated violet-blue palette to create a sense of poetic futuristic humanity.",
      toolsUsed: ["Prompt Engineering", "Google Gemini", "Generative Diffusion"],
      image: "/src/assets/images/project_ai_imagery_1793759488527.jpg",
      metadata: {
        prompt: "Breathtaking ethereal portrait fused with biomechanical and bioluminescent flora, subtle violet and deep blue luminescence, cinematic depth of field, high resolution digital concept art",
        style: "Cyber-Biophilic Futurism",
        dimensions: "4:3 High-Fidelity Render"
      }
    },
    {
      id: "proj-3",
      title: "Aura Harmonics: Synthetic Audio Architecture",
      category: "AI Music",
      summary: "Ambient generative musical piece balancing polyphonic modular textures, deep resonant sub-bass, and melodic arpeggios.",
      description: "An experimental generative music project developed using AI composition prompts and harmonic structuring. The piece is designed to accompany futuristic digital media, featuring atmospheric pad layers, rhythmic modular clicks, and melodic frequency sweeps.",
      toolsUsed: ["Generative Audio Models", "Harmonic Prompting", "Sound Design"],
      image: "/src/assets/images/project_ai_music_1793759488768.jpg",
      metadata: {
        duration: "02:45 min",
        sampleRate: "48kHz / 24-bit Flac",
        style: "Ambient Cyber-Electronics & Downtempo"
      }
    },
    {
      id: "proj-4",
      title: "Echo Paradigm: Neural Speech & Voice Modeling",
      category: "AI Speeches",
      summary: "Synthesized narrative voice experiment highlighting pacing control, pitch inflection, and natural acoustic resonance.",
      description: "A research project into synthetic voice generation and neural speech modeling. Focused on tuning prosody, emotional cadence, and conversational clarity to produce lifelike educational voiceovers without robotic artifacts.",
      toolsUsed: ["Neural Speech Synthesis", "Prosody Tuning", "Voice Modeling"],
      image: "/src/assets/images/project_ai_speech_1793759489047.jpg",
      metadata: {
        duration: "01:15 min",
        sampleRate: "Wideband Neural Voice",
        format: "Binaural Acoustic Modeling"
      }
    },
    {
      id: "proj-5",
      title: "Nova Horizon: Digital Promotional Campaign",
      category: "Advertisements",
      summary: "Multi-channel digital marketing ad creative designed for social engagement and clean conversion hierarchy.",
      description: "A digital marketing advertising suite developed following the 20-day digital marketing training. Combines high-contrast call-to-actions, uncluttered product framing, and tailored messaging for Gen Z and tech-savvy digital audiences.",
      toolsUsed: ["Canva", "Digital Marketing Strategy", "ChatGPT"],
      image: "/src/assets/images/project_graphic_design_1793759488359.jpg",
      metadata: {
        style: "High-CTR Digital Advertising",
        dimensions: "1080x1350 & 1080x1920 Formats",
        format: "Social Campaign Suite"
      }
    }
  ],
  timeline: [
    {
      yearOrPhase: "2082 BS",
      title: "Secondary Education Examination (SEE) Completion",
      subtitle: "Foundation in Science & Computing",
      description: "Successfully graduated from secondary school in Nepal with a strong academic orientation in mathematics and computer science, sparking a passionate curiosity for digital media and computation.",
      type: "education"
    },
    {
      yearOrPhase: "Milestone",
      title: "Digital Marketing Certification (20 Days)",
      subtitle: "Strategic Communication & Promotional Creatives",
      description: "Completed an intensive 20-day training course in digital marketing fundamentals, mastering campaign structuring, audience engagement, social branding, and promotional visual workflows.",
      type: "training"
    },
    {
      yearOrPhase: "Present",
      title: "Grade 11 Computer Science at Morning Glory Secondary School",
      subtitle: "Higher Secondary Academic Pursuit",
      description: "Enrolled in Higher Secondary Computer Science curriculum at Morning Glory Secondary School in Nepal, studying core CS fundamentals, programming logic, and algorithm basics.",
      type: "education"
    },
    {
      yearOrPhase: "In Progress",
      title: "Artificial Intelligence Specialization Training (20 Days)",
      subtitle: "Hands-on Generative AI & Prompt Engineering",
      description: "Actively pursuing an intensive 20-day AI training program focusing on prompt architecture, generative imagery, synthetic audio, and building real-world creative solutions with modern AI models.",
      type: "training"
    },
    {
      yearOrPhase: "Future Horizon",
      title: "Internship & Creative Technology Collaborations",
      subtitle: "Continuous Growth & Real-World Impact",
      description: "Seeking beginner-level internship opportunities to collaborate with professional tech and design teams, deepen web development skills, and pioneer creative AI workflows.",
      type: "ambition"
    }
  ]
};
