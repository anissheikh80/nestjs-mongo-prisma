import { Role } from '../common/role';

/** Prisma `select` that never loads `password`. */
export const USER_PUBLIC_SELECT = {
  id: true,
  email: true,
  role: true,
  createdAt: true,
  updatedAt: true,
} as const;

export type UserPublic = {
  id: string;
  email: string;
  role: Role;
  createdAt: Date;
  updatedAt: Date;
};
