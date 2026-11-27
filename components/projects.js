export const github = 'https://github.com/Parikshat-118'
export const projects = [
  {
    title: 'SHRUTI', category: 'Signal processing', image: 'shruti.webp',
    alt: 'SHRUTI telemetry console showing a signal constellation and its spectrum',
    summary: 'Follow a deep-space telemetry recording from raw samples to a decoded message.',
    detail: 'Step through two recorded missions in the browser. Each one shows how the signal was identified, how the bits were recovered, and how the recovered message compares with the original transmission.',
    note: 'The public repository includes the interface, waveform library, architecture, and Python foundation modules.',
    tech: ['Python', 'Digital signal processing', 'Web visualization'],
    repo: github + '/SHRUTI', demo: 'https://shruti-55e53.web.app/#/', action: 'Explore the missions',
  },
  {
    title: 'PRAMANA', category: 'Computer vision', image: 'pramana.webp',
    alt: 'PRAMANA model assurance interface', summary: 'An interactive model audit that traces a vision system back to the data and suppliers behind it.',
    detail: 'Follow two recorded assessment cases through a model inspection and examine the evidence behind each finding.',
    note: 'Developed as a Smart India Hackathon project.',
    tech: ['Python', 'Computer vision', 'Model assurance'], repo: github + '/PRAMANA', demo: 'https://pramana-f0eb7.web.app', action: 'Open case files',
  },
  {
    title: 'ElectroMentor', category: 'Applied AI', image: 'electromentor.webp',
    alt: 'ElectroMentor digital electronics study interface',
    summary: 'A study partner that turns digital-electronics course PDFs into conversations and practice quizzes.',
    detail: 'Ask a question across the course library or focus on one document. The backend indexes chunks of each PDF with document and page metadata, retrieves relevant passages, and uses them to generate responses.',
    note: 'Start with a question about the difference between a flip-flop and a logic gate.',
    tech: ['Next.js', 'FastAPI', 'Chroma', 'Groq'],
    repo: github + '/AGENTIC-AI-CHATBOT-FOR-DLCD', demo: 'https://electromentor.vercel.app/', action: 'Open study assistant',
  },
  {
    title: 'This Was a Bad Idea', category: 'Game development', image: 'bad-idea.webp',
    alt: 'A room in the two-player stealth platformer This Was a Bad Idea',
    summary: 'Two players, one keyboard. One sneaks through a facility while the other takes control of the building.',
    detail: 'Kennedy runs, jumps, and dashes through the facility. Hunnigan manipulates platforms, gates, and cameras. Every intervention stresses the system, changing the rules for both players.',
    note: 'Designed for two players on a desktop keyboard or two gamepads.',
    tech: ['JavaScript', 'Canvas', 'Local co-op'],
    repo: github + '/GAME-DEV-THIS-WAS-A-BAD-IDEA-', demo: 'https://laddi18.itch.io/it-was-a-bad-idea', action: 'Play on itch.io',
  },
]
