import { Controller, Get } from '@nestjs/common';

@Controller('auth')
export class AuthController {
     @Get() // מאזין לבקשת GET
  getAuthStatus() {
    return { message: 'Auth endpoint is working!' };
  }
}
