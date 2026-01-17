export interface Blog {
  id: string | number;
  title: string;
  category: string[];
  description: string;
  date: string; 
  coverImage: string;
  content: string;
  author?: {
    name: string;
    avatar: string;
    role: string;
  };
}