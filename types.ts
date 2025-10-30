import React from 'react';

export interface Product {
  id: number;
  icon: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  features: { name: string; description: string }[];
  priceTiers: { name: string; price: string; features: string[] }[];
  url: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  imageUrl: string;
  category: string;
  url: string;
}

export interface Programme {
  id: number;
  title: string;
  category: string;
  instructor: string;
  instructorImage: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
  coverImage: string;
  url: string;
}

export interface CaseStudy {
  client: string;
  industry: string;
  results: {
    value: string;
    metric: string;
  }[];
  challenge: string;
  solution: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}