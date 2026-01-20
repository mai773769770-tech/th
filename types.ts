export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isTyping?: boolean;
}

export interface QuickAction {
  id: string;
  icon: string; // Material Icon name
  title: string;
  colorClass: string; // Tailwind text color class
  bgClass: string; // Tailwind bg color class
  prompt: string;
}

export interface NavItem {
  id: string;
  label: string;
  icon: string;
  active?: boolean;
}

export interface SubNavItem {
  id: string;
  label: string;
  icon: string;
  category: string;
}