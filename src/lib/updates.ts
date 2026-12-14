export type UpdateType = 'Upcoming' | 'Update' | 'In Progress';

export interface UpdateEntry {
  id: string;
  date: string; // YYYY-MM-DD or Month YYYY
  displayDate: string;
  type: UpdateType;
  title: string;
  description: string;
  location?: string;
  link?: {
    label: string;
    url: string;
  };
  tags?: string[];
}

// Placeholder/template entries removed to prevent publishing fabricated updates.
// Add verified real updates here before enabling the /updates route.
export const updatesData: UpdateEntry[] = [];
