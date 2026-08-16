export interface NewsArticle {
  id: number;
  title: string;
  source: string;
  date: string;
  image: string;
  link: string;
  rotation: string;
}

export interface ArchiveArticle extends NewsArticle {
  aspectRatio: string;
}

export const newsArticles: NewsArticle[] = [
  {
    id: 1,
    title: "Foundation Distributes School Uniforms to Needy Students",
    source: "The Chronicle",
    date: "September 2024",
    image: "/news/heritage.jpg",
    link: "#",
    rotation: "-rotate-2",
  },
  {
    id: 2,
    title: "Students Receive Free Notebooks Ahead of New Academic Session",
    source: "Education Times",
    date: "August 2024",
    image: "/news/education.jpg",
    link: "#",
    rotation: "rotate-2",
  },
  {
    id: 3,
    title: "Students Encouraged to Embrace Heritage",
    source: "Civic Gazette",
    date: "October 2024",
    image: "/news/charity.jpg",
    link: "#",
    rotation: "-rotate-1",
  },
  {
    id: 4,
    title: "Traditional House Restored to Preserve Cultural Legacy",
    source: "Heritage Weekly",
    date: "November 2024",
    image: "/news/festival.jpg",
    link: "#",
    rotation: "rotate-1",
  },
  {
    id: 5,
    title: "Rare Manuscripts Donated to Enrich Public Library Collection",
    source: "National Archives",
    date: "December 2024",
    image: "/news/manuscripts.jpg",
    link: "#",
    rotation: "-rotate-3",
  },
];

export const archiveArticles: ArchiveArticle[] = [
  { ...newsArticles[0], aspectRatio: "4/5" },
  { ...newsArticles[1], id: 101, title: "A New Learning Season Begins With Care and Confidence", aspectRatio: "3/4" },
  { ...newsArticles[2], id: 102, title: "Young Minds Celebrate Culture Through Community Outreach", aspectRatio: "4/6" },
  { ...newsArticles[3], id: 103, title: "Heritage Restoration Inspires Pride Across the Region", aspectRatio: "3/5" },
  { ...newsArticles[4], id: 104, title: "Library Donation Keeps Knowledge Alive for Future Generations", aspectRatio: "5/7" },
  { ...newsArticles[0], id: 105, title: "School Uniform Drive Brings Dignity and Belonging to Students", aspectRatio: "4/3" },
  { ...newsArticles[1], id: 106, title: "Student Support Efforts Reach More Families With Each Initiative", aspectRatio: "3/4" },
  { ...newsArticles[2], id: 107, title: "Community Programs Spotlight Culture, Learning, and Service", aspectRatio: "4/5" },
  { ...newsArticles[3], id: 108, title: "Restoration Work Keeps a Historic Home Connected to Its Roots", aspectRatio: "5/6" },
  { ...newsArticles[4], id: 109, title: "Document Preservation Efforts Receive Public Appreciation", aspectRatio: "3/4" },
  { ...newsArticles[0], id: 110, title: "A Caring Community Response Makes New Beginnings Possible", aspectRatio: "4/6" },
  { ...newsArticles[2], id: 111, title: "Education and Heritage Move Forward Together in Everyday Life", aspectRatio: "3/5" },
  { ...newsArticles[1], id: 112, title: "Students and Families Welcome Fresh Opportunities With Hope", aspectRatio: "4/5" },
  { ...newsArticles[3], id: 113, title: "Cultural Legacy Is Strengthened by Shared Memory and Action", aspectRatio: "4/3" },
];