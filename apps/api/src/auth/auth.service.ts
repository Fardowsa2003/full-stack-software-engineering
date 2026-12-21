import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import bcrypt from 'bcrypt';
import { createHash, randomUUID } from 'node:crypto';
import { User } from '../core/users/user.schema.js';
import { LoginDto, RegisterDto } from './auth.dto.js';

const sha256 = (v: string) => createHash('sha256').update(v).digest('hex');

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private users: Model<User>,
    private jwt: JwtService,
    private config: ConfigService,
  ) {}

  async register({ password, ...profile }: RegisterDto) {
    if (await this.users.exists({ email: profile.email })) {
      throw new ConflictException('Email already registered');
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await this.users.create({ ...profile, passwordHash });
    return this.issueTokens(user._id.toString());
  }

  async login({ email, password }: LoginDto) {
    const user = await this.users.findOne({ email }).select('+passwordHash');
    if (!user?.passwordHash || !(await bcrypt.compare(password, user.passwordHash))) {
      throw new UnauthorizedException('Invalid credentials');
    }
    return this.issueTokens(user._id.toString());
  }

  async refresh(token?: string) {
    const userId = await this.verifyRefresh(token);
    return this.issueTokens(userId);
  }

  async logout(token?: string) {
    const userId = await this.verifyRefresh(token);
    await this.users.updateOne({ _id: userId }, { refreshTokenHash: null });
  }

  private async verifyRefresh(token?: string) {
    if (!token) throw new UnauthorizedException();
    const { sub } = await this.jwt
      .verifyAsync<{ sub: string }>(token, {
        secret: this.config.getOrThrow<string>('JWT_REFRESH_SECRET'),
      })
      .catch(() => {
        throw new UnauthorizedException();
      });
    const user = await this.users.findById(sub).select('+refreshTokenHash');
    if (user?.refreshTokenHash !== sha256(token)) throw new UnauthorizedException();
    return sub;
  }

  private async issueTokens(sub: string) {
    const accessToken = await this.jwt.signAsync(
      { sub },
      { secret: this.config.getOrThrow<string>('JWT_ACCESS_SECRET'), expiresIn: '15m' },
    );
    const refreshToken = await this.jwt.signAsync(
      { sub, jti: randomUUID() },
      { secret: this.config.getOrThrow<string>('JWT_REFRESH_SECRET'), expiresIn: '7d' },
    );
    await this.users.updateOne({ _id: sub }, { refreshTokenHash: sha256(refreshToken) });
    return { accessToken, refreshToken };
  }
}