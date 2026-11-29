import { api } from "@/services/api";
import type {
  ActivityLog,
  AdminDashboard,
  AdminStatistics,
  Complaint,
  MissingPersonReport,
  ReportStatus,
  SafeUser,
  SuspiciousReport,
  UserRole,
} from "@/types/admin.types";

function authHeaders(token: string) {
  return { headers: { Authorization: `Bearer ${token}` } };
}

export function adminService(token: string) {
  return {
    getDashboard: () =>
      api.get<AdminDashboard>("/admin/dashboard", authHeaders(token)).then((response) => response.data),
    getUsers: (role?: UserRole) =>
      api.get<SafeUser[]>("/admin/users", {
        ...authHeaders(token),
        params: role ? { role } : undefined,
      }).then((response) => response.data),
    getUser: (id: string) =>
      api.get<SafeUser>(`/admin/users/${id}`, authHeaders(token)).then((response) => response.data),
    updateUserStatus: (id: string, isActive: boolean) =>
      api.patch<SafeUser>(`/admin/users/${id}/status`, { isActive }, authHeaders(token)).then((response) => response.data),
    deleteUser: (id: string) =>
      api.delete<{ message: string }>(`/admin/users/${id}`, authHeaders(token)).then((response) => response.data),
    getCaseOfficers: () =>
      api.get<SafeUser[]>("/admin/case-officers", authHeaders(token)).then((response) => response.data),
    createCaseOfficer: (body: { name: string; username: string; email: string; password: string }) =>
      api.post<SafeUser>("/admin/case-officers", body, authHeaders(token)).then((response) => response.data),
    getReports: (status?: ReportStatus) =>
      api.get<MissingPersonReport[]>("/admin/reports", {
        ...authHeaders(token),
        params: status ? { status } : undefined,
      }).then((response) => response.data),
    getReport: (id: string) =>
      api.get<MissingPersonReport>(`/admin/reports/${id}`, authHeaders(token)).then((response) => response.data),
    updateReportStatus: (id: string, status: ReportStatus) =>
      api.patch<MissingPersonReport>(`/admin/reports/${id}/status`, { status }, authHeaders(token)).then((response) => response.data),
    getComplaints: () =>
      api.get<Complaint[]>("/admin/complaints", authHeaders(token)).then((response) => response.data),
    getSuspiciousReports: () =>
      api.get<SuspiciousReport[]>("/admin/suspicious-reports", authHeaders(token)).then((response) => response.data),
    getActivities: () =>
      api.get<ActivityLog[]>("/admin/activities", authHeaders(token)).then((response) => response.data),
    getStatistics: () =>
      api.get<AdminStatistics>("/admin/statistics", authHeaders(token)).then((response) => response.data),
  };
}
