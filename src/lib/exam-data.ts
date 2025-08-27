export interface Question {
  id: number;
  type: 'mcq' | 'true-false' | 'fill-in-the-blanks' | 'short-answer' | 'long-answer';
  question: string;
  options?: string[];
  marks: number;
}

export type Answers = {
  [key: number]: string;
};

export const questions: Question[] = [
  {
    id: 1,
    type: 'mcq',
    question: 'What is the capital of France?',
    options: ['London', 'Berlin', 'Paris', 'Madrid'],
    marks: 1,
  },
  {
    id: 2,
    type: 'true-false',
    question: 'The sun revolves around the Earth.',
    options: ['True', 'False'],
    marks: 1,
  },
  {
    id: 3,
    type: 'fill-in-the-blanks',
    question: 'The largest planet in our solar system is ________.',
    marks: 2,
  },
  {
    id: 4,
    type: 'short-answer',
    question: 'Explain the concept of photosynthesis in 50 words.',
    marks: 5,
  },
  {
    id: 5,
    type: 'long-answer',
    question: 'Describe the impact of the industrial revolution on society (100-120 words).',
    marks: 10,
  },
  {
    id: 6,
    type: 'mcq',
    question: 'Which element has the atomic number 1?',
    options: ['Helium', 'Oxygen', 'Hydrogen', 'Carbon'],
    marks: 1,
  },
];
