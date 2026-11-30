import { IsNotEmpty, IsString } from 'class-validator';

export class ResendPasswordResetOtpDto {
  @IsString()
  @IsNotEmpty()
  verificationToken: string;
}
