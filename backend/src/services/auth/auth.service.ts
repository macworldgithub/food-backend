import bcrypt from 'bcrypt';
import jwt, { SignOptions } from 'jsonwebtoken';
import crypto from 'crypto';
import { PasswordResetToken } from '../../models/user/password.model';
import { User, UserRole } from '../../models/user/User.model';
import { Workspace } from '../../models//workspace/workspace.model';

interface RegisterData {
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
  workspaceName: string;
  role?: UserRole;
}

interface LoginData {
  email: string;
  password: string;
}

export class AuthService {
  async register(data: RegisterData) {
    const { email, password, firstName, lastName, workspaceName, role = UserRole.ADMIN } = data;

    // 1. Check if email already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      throw new Error('Email already registered');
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
      role,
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
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      throw new Error('Invalid email or password');
    }

    if (!user.isActive) {
      throw new Error('Account is disabled');
    }

    // Compare password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw new Error('Invalid email or password');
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

  async forgotPassword(email: string) {
    const user = await User.findOne({
      email: email.toLowerCase().trim(),
    });

    // Don't reveal whether email exists
    if (!user) {
      return;
    }

    // Remove previous reset tokens
    await PasswordResetToken.deleteMany({
      userId: user._id,
    });

    // Generate random token
    const rawToken = crypto.randomBytes(32).toString('hex');

    // Hash token before saving
    const hashedToken = crypto.createHash('sha256').update(rawToken).digest('hex');

    // Token valid for 15 minutes
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000);

    await PasswordResetToken.create({
      userId: user._id,
      token: hashedToken,
      expiresAt,
    });

    // TODO: Send email
    console.log(`Password reset token for ${user.email}: ${rawToken}`);

    return;
  }

  async getMe(userId: string) {
    const user = await User.findById(userId).select('-password');

    if (!user) {
      throw new Error('User not found');
    }

    return {
      id: user._id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      workspaceId: user.workspaceId,
      isActive: user.isActive,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }

  private generateToken(payload: { userId: string; workspaceId: string; role: string }) {
    const jwtSecret = process.env.JWT_SECRET;
    const jwtExpiresIn = process.env.JWT_EXPIRES_IN;

    if (!jwtSecret) {
      throw new Error('JWT_SECRET is not configured');
    }

    return jwt.sign(payload, jwtSecret, {
      expiresIn: (jwtExpiresIn || '7d') as SignOptions['expiresIn'],
    });
  }

  async resetPassword(token: string, newPassword: string) {
    const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

    const resetToken = await PasswordResetToken.findOne({
      token: hashedToken,
      expiresAt: { $gt: new Date() },
    });

    if (!resetToken) {
      throw new Error('Invalid or expired password reset token');
    }

    const user = await User.findById(resetToken.userId);

    if (!user) {
      throw new Error('User not found');
    }

    const hashedPassword = await bcrypt.hash(newPassword, 12);

    user.password = hashedPassword;

    await user.save();

    // Token can no longer be reused
    await PasswordResetToken.deleteOne({
      _id: resetToken._id,
    });

    return true;
  }

  async changePassword(userId: string, currentPassword: string, newPassword: string) {
    const user = await User.findById(userId).select('+password');

    if (!user) {
      throw new Error('User not found');
    }

    const isPasswordValid = await bcrypt.compare(currentPassword, user.password);

    if (!isPasswordValid) {
      throw new Error('Current password is incorrect');
    }

    const hashedPassword = await bcrypt.hash(newPassword, 12);

    user.password = hashedPassword;

    await user.save();

    return true;
  }
}

export const authService = new AuthService();
