export const COLORS = [
  '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', 
  '#F7DC6F', '#BB8FCE', '#82E0AA', '#F1948A', '#85C1E9'
];

export const AA_TECHNIQUES = [
  {
    id: 'high-res',
    title: 'High Resolution',
    description: 'Simply adding more pixels! When pixels are tiny, the "jaggies" become invisible to the human eye.',
    example: 'Think of a mosaic made of tiny tiles vs. big blocks.'
  },
  {
    id: 'area-sampling',
    title: 'Area Sampling',
    description: 'Instead of a pixel being just black or white, we color it based on how much of the shape covers it.',
    example: 'If a black line covers 50% of a white pixel, we make that pixel gray!'
  },
  {
    id: 'supersampling',
    title: 'Supersampling (SSAA)',
    description: 'The computer draws the image at a much higher resolution internally, then shrinks it down.',
    example: 'Drawing a giant masterpiece and then taking a high-quality photo of it to fit your screen.'
  }
];

export const CPU_ALGORITHMS = [
  {
    id: 'fcfs',
    title: 'First-Come, First-Served (FCFS)',
    description: 'The simplest one! Whoever arrives first gets the CPU first. Just like a line at the grocery store.',
    pros: 'Simple, fair in order.',
    cons: 'A long task can make everyone else wait (Convoy Effect).'
  },
  {
    id: 'sjf',
    title: 'Shortest Job First (SJF)',
    description: 'The CPU looks at all waiting tasks and picks the one that will finish the fastest.',
    pros: 'Minimizes average waiting time.',
    cons: 'Hard to know exactly how long a task will take beforehand.'
  },
  {
    id: 'priority',
    title: 'Priority Scheduling',
    description: 'Each task has a priority level. The most important tasks get the CPU first.',
    pros: 'Important work gets done fast.',
    cons: 'Low priority tasks might never get a turn (Starvation).'
  },
  {
    id: 'round-robin',
    title: 'Round Robin (RR)',
    description: 'Everyone gets a small "time slice" (quantum). If you don\'t finish, you go to the back of the line.',
    pros: 'Fair, responsive.',
    cons: 'Lots of switching can slow things down.'
  }
];
