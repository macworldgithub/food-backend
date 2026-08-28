import { UserRole } from "../models/user/User.model";

export interface RegisterInput {
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
  workspaceName: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface JwtPayload {
  userId: string;
  workspaceId: string;
  role: UserRole;
}