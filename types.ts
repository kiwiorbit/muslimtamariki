export type Color = 'sky' | 'lime' | 'rose' | 'amber' | 'violet' | 'teal' | 'orange' | 'cyan';

export interface Activity {
  title: string;
  icon: string;
  color: Color;
  items: string[];
}

export interface RoutineDay {
  day: number;
  theme: string;
  activities: Activity[];
}
