export enum ModuleType {
  // --- LEVEL 1: CS Foundation (Visualizers) ---
  BINARY = 'BINARY',
  LOGIC_GATES = 'LOGIC_GATES',
  
  // --- LEVEL 2: Algorithms & Data Structures (Visualizers + AI) ---
  SEARCH = 'SEARCH',
  SORTING = 'SORTING',
  DATA_STRUCTURES = 'DATA_STRUCTURES', // Linked List
  STACK_QUEUE = 'STACK_QUEUE',
  TOPIC_TREES = 'TOPIC_TREES', // Binary Search Trees, DOM
  TOPIC_GRAPHS = 'TOPIC_GRAPHS', // DFS, BFS, Network routing
  TOPIC_HASH_TABLES = 'TOPIC_HASH_TABLES', // Hashing, Collisions
  TOPIC_BIG_O = 'TOPIC_BIG_O', // Time/Space Complexity
  
  // --- LEVEL 3: Systems & OS (AI Lectures) ---
  TOPIC_MEMORY_POINTERS = 'TOPIC_MEMORY_POINTERS', // Heap vs Stack
  TOPIC_PROCESS_THREAD = 'TOPIC_PROCESS_THREAD', // Concurrency, Deadlocks
  TOPIC_NETWORKING = 'TOPIC_NETWORKING', // TCP/IP, DNS, HTTP/HTTPS, CORS
  
  // --- LEVEL 4: Software Engineering & Data (AI Lectures) ---
  TOPIC_DB_DESIGN = 'TOPIC_DB_DESIGN', // SQL, Normalization, ACID
  TOPIC_API_DESIGN = 'TOPIC_API_DESIGN', // REST, GraphQL, Status Codes
  TOPIC_AUTH = 'TOPIC_AUTH', // JWT, OAuth, Sessions
  TOPIC_GIT_DEVOPS = 'TOPIC_GIT_DEVOPS', // Git flow, CI/CD, Docker
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export enum GateType {
  AND = 'AND',
  OR = 'OR',
  NOT = 'NOT',
  XOR = 'XOR'
}

export interface GateDefinition {
  type: GateType;
  description: string;
  truthTable: { a: number; b: number | null; out: number }[];
}

export interface LinkedListNode {
  id: string;
  value: string;
  nextId: string | null;
  highlight?: boolean;
}

export interface CurriculumItem {
  id: ModuleType;
  level: string; // e.g., "Level 1: Foundation"
  title: string;
  description: string;
  icon: any; 
  hasVisualizer: boolean;
}
