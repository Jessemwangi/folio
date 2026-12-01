export type ProjectCategory = "featured" | "earlier";
export type ProjectStatus = "live" | "ongoing" | "paused" | "completed";

export interface IProjectFigure {
  src: string;
  alt: string;
  caption: string;
}

export interface IProject {
  id: number;
  name: string;
  description: string;
  stack: string[];
  image: string;
  imageFit?: "cover" | "contain";
  category: ProjectCategory;

  // Case-study fields (all optional so earlier work can stay short)
  status?: ProjectStatus;
  period?: string;
  role?: string;
  challenge?: string;
  contributions?: string[];
  note?: string;
  figures?: IProjectFigure[];
  extraLinks?: { label: string; url: string }[];
  
  //URLs
  liveSiteUrl?: string;
  adminUrl?: string;
  learnerUrl?: string;
  backendUrl?: string;
  sourceCodeUrl?: string; 
  sourceCode?: {        
    [repoName: string]: string;
  };
}