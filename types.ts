
export interface Skill {
  name: string;
  icon: React.ReactNode;
  status: 'Asosiy' | 'O\'rganilmoqda';
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  link: string;
}

export interface JourneyStep {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}
