import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Request } from 'express';
import { Public } from '../common/decorators/public.decorator';
import { RequestUser } from '../common/guards/roles.guard';
import { ApiOkWrapped } from '../common/swagger/api-ok-wrapped.decorator';
import { UserResponseDto } from '../users/dto/user-response.dto';
import { AuthService } from './auth.service';
import { LoginPayloadDto } from './dto/login-response.dto';
import { LoginDto } from './dto/login.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { RefreshJwtAuthGuard } from './refresh-jwt-auth.guard';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Public()
  @Post('login')
  @ApiOperation({
    summary:
      'Login; returns access + refresh JWTs and public user profile (no password).',
  })
  @ApiOkWrapped(LoginPayloadDto, UserResponseDto)
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

  @Public()
  @UseGuards(RefreshJwtAuthGuard)
  @Post('refresh')
  @ApiBody({ type: RefreshTokenDto })
  @ApiOperation({
    summary:
      'Exchange refresh_token for new access + refresh tokens (rotation).',
  })
  @ApiOkWrapped(LoginPayloadDto, UserResponseDto)
  refresh(
    @Body() _dto: RefreshTokenDto,
    @Req() req: Request & { user: { userId: string } },
  ) {
    return this.authService.refresh(req.user.userId);
  }

  @Get('me')
  @ApiBearerAuth('JWT')
  @ApiOperation({ summary: 'Current user (password never included).' })
  @ApiOkWrapped(UserResponseDto)
  me(@Req() req: Request & { user: RequestUser }) {
    return this.authService.me(req.user.userId);
  }
}
