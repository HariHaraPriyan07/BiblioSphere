export interface Book {
  id: number;
  title: string;
  author: string;
  image: string;
  rating: number;
  category: string;
  description?: string;
  publishYear?: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  favorites: number[];
  avatar?: string;
}

export interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

export type Theme = 'light' | 'dark';

export interface AuthForm {
  email: string;
  password: string;
  name?: string;
  confirmPassword?: string;
}