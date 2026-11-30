import * as bcrypt from 'bcrypt';
import { UnauthorizedException } from '@nestjs/common';
import { User } from '../entities/user.entity';

export async function hashNewPasswordAfterVerification(
  user: Pick<User, 'password'>,
  currentPassword: string,
  newPassword: string,
): Promise<string> {
  if (!(await bcrypt.compare(currentPassword, user.password))) {
    throw new UnauthorizedException('Current password is incorrect');
  }
  return bcrypt.hash(newPassword, 10);
}
