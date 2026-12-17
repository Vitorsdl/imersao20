import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuthService implements OnModuleInit {
  private readonly logger = new Logger(AuthService.name);

  constructor(private readonly prisma: PrismaService) {}

  async onModuleInit() {
    const email = process.env.ADMIN_EMAIL ?? 'admin@routes.local';
    const password = process.env.ADMIN_PASSWORD ?? 'admin123';

    const existing = await this.prisma.user.findUnique({ where: { email } });
    if (existing) {
      return;
    }

    await this.prisma.user.create({
      data: {
        email,
        name: 'Administrador',
        password: await this.hashPassword(password),
      },
    });

    this.logger.log(`Usuário padrão criado: ${email}`);
  }

  hashPassword(password: string) {
    return bcrypt.hash(password, 10);
  }

  async validateUser(email: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });

    if (!user) {
      return null;
    }

    const passwordMatches = await bcrypt.compare(password, user.password);
    if (!passwordMatches) {
      return null;
    }

    return {
      id: user.id,
      email: user.email,
      name: user.name,
    };
  }
}
