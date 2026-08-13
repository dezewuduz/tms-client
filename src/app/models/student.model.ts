export interface Student {
  id: number;
  registrationNumber: string;
  name: string;
  gpa: number;
  isActive: boolean;
  isDeleted: boolean;
  version: number;
  enrollments: unknown[];
  certificates: unknown[];
}