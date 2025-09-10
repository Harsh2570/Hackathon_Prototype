import { KnowledgeCard, ForumPost, Achievement, Habit, Resource, ChatMessage, MoodEntry } from '../types';

export const demoMoods: MoodEntry[] = [
  { id: '1', date: '2024-01-15', mood: 4, note: 'Had a great day with friends' },
  { id: '2', date: '2024-01-14', mood: 3, note: 'Feeling okay, bit stressed about exams' },
  { id: '3', date: '2024-01-13', mood: 5, note: 'Completed my project successfully!' },
  { id: '4', date: '2024-01-12', mood: 2, note: 'Feeling low today' },
  { id: '5', date: '2024-01-11', mood: 3, note: 'Average day' },
  { id: '6', date: '2024-01-10', mood: 4, note: 'Good workout session' },
  { id: '7', date: '2024-01-09', mood: 3, note: 'Balanced day' },
];

export const demoChatMessages: ChatMessage[] = [
  { id: '1', type: 'bot', content: 'Hello! I\'m here to support you. How are you feeling today?', timestamp: '2024-01-15T10:00:00' },
  { id: '2', type: 'user', content: 'I\'ve been feeling a bit anxious about my upcoming exams.', timestamp: '2024-01-15T10:01:00' },
  { id: '3', type: 'bot', content: 'I understand exam anxiety can be overwhelming. Let\'s try some breathing exercises. Take a deep breath in for 4 counts, hold for 4, and exhale for 4. Would you like to try this together?', timestamp: '2024-01-15T10:02:00' },
];

export const knowledgeCards: KnowledgeCard[] = [
  {
    id: '1',
    title: 'Understanding Anxiety',
    content: 'Anxiety is a normal response to stress, but when it becomes overwhelming, it can impact daily life. Learn coping strategies and when to seek help.',
    language: 'en',
    category: 'Mental Health',
    tags: ['anxiety', 'coping', 'mental health']
  },
  {
    id: '2',
    title: 'चिंता को समझना',
    content: 'चिंता तनाव की एक सामान्य प्रतिक्रिया है, लेकिन जब यह अत्यधिक हो जाती है, तो यह दैनिक जीवन को प्रभावित कर सकती है।',
    language: 'hi',
    category: 'Mental Health',
    tags: ['चिंता', 'मानसिक स्वास्थ्य']
  },
  {
    id: '3',
    title: 'Study-Life Balance',
    content: 'Maintaining a healthy balance between academic pursuits and personal well-being is crucial for long-term success and happiness.',
    language: 'en',
    category: 'Academic',
    tags: ['study', 'balance', 'wellness']
  },
  {
    id: '4',
    title: 'Mindfulness Techniques',
    content: 'Simple mindfulness practices that can be incorporated into your daily routine to reduce stress and improve focus.',
    language: 'en',
    category: 'Wellness',
    tags: ['mindfulness', 'meditation', 'stress']
  }
];

export const forumPosts: ForumPost[] = [
  {
    id: '1',
    author: 'Student123',
    title: 'Dealing with exam stress - tips that worked for me',
    content: 'I wanted to share some strategies that helped me manage my anxiety during finals week. Breaking tasks into smaller chunks really made a difference...',
    category: 'Academic Stress',
    upvotes: 15,
    replies: [
      {
        id: '1-1',
        author: 'Anonymous',
        content: 'Thank you for sharing! The pomodoro technique suggestion is really helpful.',
        timestamp: '2024-01-15T14:30:00',
        upvotes: 3
      }
    ],
    timestamp: '2024-01-15T12:00:00',
    isAnonymous: false
  },
  {
    id: '2',
    author: 'Anonymous',
    title: 'Feeling overwhelmed with coursework',
    content: 'I\'ve been struggling to keep up with my assignments and feeling really stressed. Any advice on time management?',
    category: 'General Support',
    upvotes: 8,
    replies: [],
    timestamp: '2024-01-15T10:00:00',
    isAnonymous: true
  }
];

export const achievements: Achievement[] = [
  {
    id: '1',
    title: 'First Steps',
    description: 'Started your mental health journey',
    icon: '🌱',
    unlocked: true,
    unlockedAt: '2024-01-15T10:00:00'
  },
  {
    id: '2',
    title: 'Mood Tracker',
    description: 'Logged your mood for 7 consecutive days',
    icon: '📊',
    unlocked: false
  },
  {
    id: '3',
    title: 'Community Helper',
    description: 'Helped 5 people in the community forum',
    icon: '🤝',
    unlocked: false
  },
  {
    id: '4',
    title: 'Mindful Streaker',
    description: 'Completed 30 days of mindfulness',
    icon: '🧘',
    unlocked: false
  }
];

export const habits: Habit[] = [
  {
    id: '1',
    title: 'Morning Meditation',
    description: 'Start your day with 5 minutes of mindfulness',
    completed: false,
    streak: 3
  },
  {
    id: '2',
    title: 'Gratitude Journal',
    description: 'Write down 3 things you\'re grateful for',
    completed: true,
    streak: 5
  },
  {
    id: '3',
    title: 'Evening Reflection',
    description: 'Reflect on your day and emotions',
    completed: false,
    streak: 1
  },
  {
    id: '4',
    title: 'Deep Breathing',
    description: 'Practice breathing exercises for 3 minutes',
    completed: false,
    streak: 0
  }
];

export const resources: Resource[] = [
  {
    id: '1',
    title: 'Managing Test Anxiety',
    type: 'article',
    content: 'Learn effective strategies to cope with pre-exam stress and perform better under pressure.',
    duration: '5 min read',
    category: 'Academic',
    bookmarked: false
  },
  {
    id: '2',
    title: 'Guided Relaxation Meditation',
    type: 'video',
    content: 'A soothing guided meditation to help you relax and unwind after a stressful day.',
    duration: '10 mins',
    category: 'Wellness',
    bookmarked: true
  },
  {
    id: '3',
    title: '4-7-8 Breathing Exercise',
    type: 'exercise',
    content: 'A simple but powerful breathing technique to reduce anxiety and promote better sleep.',
    duration: '3 mins',
    category: 'Exercises',
    bookmarked: false
  }
];

export const emergencyContacts = [
  {
    name: 'AASRA',
    phone: '91-9820466726',
    hours: '24/7',
    description: 'Suicide prevention helpline'
  },
  {
    name: 'iCALL',
    phone: '022-25521111',
    hours: '10 AM - 8 PM',
    description: 'Psychosocial helpline'
  },
  {
    name: 'Vandrevala Foundation',
    phone: '1860-2662-345',
    hours: '24/7',
    description: 'Mental health support'
  }
];

export const counselors = [
  {
    id: '1',
    name: 'Dr. Sarah Johnson',
    specialization: 'Anxiety & Depression',
    rating: 4.9,
    experience: '8 years',
    available: true,
    image: 'https://images.pexels.com/photos/5327580/pexels-photo-5327580.jpeg?auto=compress&cs=tinysrgb&w=200'
  },
  {
    id: '2',
    name: 'Dr. Rajesh Kumar',
    specialization: 'Academic Stress',
    rating: 4.8,
    experience: '12 years',
    available: true,
    image: 'https://images.pexels.com/photos/5327921/pexels-photo-5327921.jpeg?auto=compress&cs=tinysrgb&w=200'
  },
  {
    id: '3',
    name: 'Dr. Emily Chen',
    specialization: 'Relationship Issues',
    rating: 4.9,
    experience: '6 years',
    available: false,
    image: 'https://images.pexels.com/photos/5327656/pexels-photo-5327656.jpeg?auto=compress&cs=tinysrgb&w=200'
  }
]