export interface School {
  id: number;
  name: string;
  number: number;
  address: string;
  logoUrl: string | null;
  accessCode: string;
  isActive: boolean;
  createdAt: Date;
}

export interface WorkType {
  id: number;
  name: string;
  points: number;
  icon: string | null;
}

export interface Work {
  id: number;
  schoolId: number;
  typeId: number;
  title: string;
  description: string;
  workDate: Date;
  status: 'pending' | 'approved' | 'rejected';
  rejectReason: string | null;
  createdAt: Date;
  school?: School;
  type?: WorkType;
  images?: WorkImage[];
}

export interface WorkImage {
  id: number;
  workId: number;
  imageUrl: string;
}

export interface SchoolStats {
  schoolId: number;
  schoolName: string;
  schoolNumber: number;
  totalPoints: number;
  approvedWorks: number;
  rank: number;
}
