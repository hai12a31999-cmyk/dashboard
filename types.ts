
export enum ProjectLevel {
  NATIONAL = 'Quốc gia',
  MINISTRY = 'Bộ',
  PROVINCE = 'Tỉnh',
  UNIVERSITY = 'Cơ sở'
}

export enum ProjectStatus {
  APPROVED = 'Đã phê duyệt',
  ONGOING = 'Đang thực hiện',
  COMPLETED = 'Đã nghiệm thu',
  DELAYED = 'Chậm tiến độ'
}

export interface Project {
  id: string;
  title: string;
  code: string;
  level: ProjectLevel;
  piName: string;
  piGender: 'Nam' | 'Nữ';
  piDOB: string; 
  secondaryPIName?: string; 
  approvalYear: number;
  status: ProjectStatus;
  isInternational: boolean;
  partnersCount: number;
  intlConferencesCount: number;
  intlPapersCount: number;
  isEnterpriseCoop: boolean;
  hasPatent: boolean;
  hasUtilitySolution: boolean;
  hasSchoolInitiative: boolean;
  studentInvolved: boolean;
  studentPapersCount: number;
  studentAwardsCount: number;
  budget: number;
  transferRevenue: number;
  completionDate?: string;
  deadlineDate: string;
  isCompletedOnTime?: boolean;
}

export type PublicationType = 'ISI' | 'Scopus' | 'Q1' | 'Q2' | 'Q3' | 'Q4' | 'Khác';

export interface Publication {
  id: string;
  title: string;
  journal: string;
  type: PublicationType;
  otherTypeDetail?: string; 
  year: number;
  authors: string;
  correspondingAuthor: string;
  doi?: string;
  field?: string;
}

export interface HumanResource {
  id: string;
  name: string;
  dob: string;
  degree: string;
  field: string;
  unit: string;
}

export interface Commercialization {
  id: string;
  title: string;
  author: string;
  unit: string;
  enterprise: string;
  status: string;
  year: number; 
}

export interface AwardData {
  id: string;
  title: string;
  author: string;
  unit: string;
  date: string;
  awardName: string;
}

export interface EnterpriseCoop {
  id: string;
  enterpriseName: string;
  field: string;
  unit: string;
  product: string;
  note: string;
  year: number; 
}

export interface User {
  username: string;
  isAuthenticated: boolean;
}

export interface Notification {
  id: string;
  message: string;
  time: string;
  type: 'success' | 'error' | 'info' | 'warning';
  read: boolean;
}
