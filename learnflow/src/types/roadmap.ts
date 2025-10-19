export type RoadmapInput = {
  skill: string;
  timePerWeek: number;
  goal: string;
  style: "videos" | "articles" | "projects";
};

export type RoadmapResource = {
  type: "video" | "article" | "repo" | "pdf";
  title: string;
  url: string;
  notes?: string;
};

export type RoadmapModule = {
  title: string;
  weekNumber: number;
  objectives: string[];
  resources: RoadmapResource[];
  quiz: {
    questions: Array<{ question: string; options: string[]; correctIndex: number }>;
    passScore: number;
  };
  miniProject: { title: string; description: string };
  unlockCondition: "none" | "quiz" | "project";
};

export type GeneratedRoadmap = {
  title: string;
  skill: string;
  goal: string;
  timePerWeek: number;
  learningStyle: string;
  modules: RoadmapModule[];
};
