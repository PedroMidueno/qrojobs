import { Module } from '@nestjs/common'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { AuthModule as BetterAuthModule } from '@thallesp/nestjs-better-auth'
import { PrismaModule } from '@/prisma/prisma.module.js'
import { PrismaService } from '@/prisma/prisma.service.js'
import { createAuth } from './auth.factory.js'
import { EnvVariables } from '@/schemas/env.js'

@Module({
  imports: [
    BetterAuthModule.forRootAsync({
      imports: [
        ConfigModule,
        PrismaModule
      ],
      inject: [
        PrismaService,
        ConfigService
      ],
      useFactory: (prisma: PrismaService, configService: ConfigService<EnvVariables, true>) => ({
        auth: createAuth(
          prisma,
          configService
        )
      }),

      // Por ahora no queremos proteger globalmente
      // todos los endpoints de nuestra aplicación.
      disableGlobalAuthGuard: true
    })
  ]
})
export class AuthModule {}
