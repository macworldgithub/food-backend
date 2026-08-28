import bcrypt from "bcrypt";
import jwt, { SignOptions } from "jsonwebtoken";

import {User} from "../../models/user/User.model"
import { Workspace } from "../../models//workspace/workspace.model";

interface RegisterData {
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
  workspaceName: string;
}

interface LoginData {
  email: string;
  password: string;
}

export class AuthService {
  async register(data: RegisterData) {
    const {
      email,
      password,
      firstName,
      lastName,
      workspaceName,
    } = data;

    // 1. Check if email already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      throw new Error("Email already registered");
    }

    // 2. Create workspace
    const workspace = await Workspace.create({
      name: workspaceName,
    });

    // 3. Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // 4. Create user
    const user = await User.create({
      email,
      password: hashedPassword,
      firstName,
      lastName,
      workspaceId: workspace._id,
      role: "Admin",
    });

    // 5. Generate JWT
    const token = this.generateToken({
      userId: user._id.toString(),
      workspaceId: workspace._id.toString(),
      role: user.role,
    });

    return {
      user: {
        id: user._id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        workspaceId: user.workspaceId,
      },
      token,
    };
  }

  async login(data: LoginData) {
    const { email, password } = data;

    // password has select:false
    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      throw new Error("Invalid email or password");
    }

    if (!user.isActive) {
      throw new Error("Account is disabled");
    }

    // Compare password
    const isPasswordValid = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordValid) {
      throw new Error("Invalid email or password");
    }

    const token = this.generateToken({
      userId: user._id.toString(),
      workspaceId: user.workspaceId.toString(),
      role: user.role,
    });

    return {
      user: {
        id: user._id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        workspaceId: user.workspaceId,
      },
      token,
    };
  }

  private generateToken(payload: {
    userId: string;
    workspaceId: string;
    role: string;
  }) {
    const jwtSecret = process.env.JWT_SECRET;
    const jwtExpiresIn = process.env.JWT_EXPIRES_IN;

    if (!jwtSecret) {
      throw new Error("JWT_SECRET is not configured");
    }

    return jwt.sign(payload, jwtSecret, {
      expiresIn: (jwtExpiresIn || "7d") as SignOptions["expiresIn"],
    });
  }
}

export const authService = new AuthService();