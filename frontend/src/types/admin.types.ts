export type UserRole = "ADMIN" | "MPR" | "VOLUNTEER" | "CASE_OFFICER";
export type ReportStatus = "PENDING" | "ACTIVE" | "FOUND" | "CLOSED" | "REJECTED";

export interface SafeUser {
  id: string;
  name: string;
  email: string;
  username: string;
  phone: string | null;
  address: string | null;
  role: UserRole;
  isActive: boolean;
  isEmailVerified: boolean;
  createdAt: string;
}

export interface MissingPersonReport {
  id: string;
  personName: string;
  description: string | null;
  age: number | null;
  gender: string | null;
  physicalDescription: string | null;
  photographPath: string | null;
  lastSeenLocation: string | null;
  lastSeenDate: string | null;
  additionalInformation: string | null;
  contactPhone: string | null;
  contactEmail: string | null;
  status: ReportStatus;
  reporterId: string;
  reporter?: SafeUser;
  caseOfficerId: string | null;
  caseOfficer?: SafeUser | null;
  createdAt: string;
  updatedAt: string;
}

export interface Complaint {
  id: string;
  subject: string;
  description: string;
  submittedBy: string | null;
  createdAt: string;
}

export interface SuspiciousReport {
  id: string;
  subject: string;
  description: string;
  submittedBy: string | null;
  createdAt: string;
}

export interface ActivityLog {
  id: string;
  action: string;
  description: string;
  userId: string | null;
  createdAt: string;
}

export interface AdminDashboard {
  totalUsers: number;
  totalReports: number;
  activeCases: number;
  closedCases: number;
  volunteers: number;
  caseOfficers: number;
  recentActivities: ActivityLog[];
}

export interface AdminStatistics {
  users: number;
  reports: number;
  complaints: number;
  suspiciousReports: number;
}
