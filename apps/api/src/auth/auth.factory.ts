import { betterAuth } from 'better-auth'
import { prismaAdapter } from 'better-auth/adapters/prisma'
import { ConfigService } from '@nestjs/config'
import { PrismaService } from '@/prisma/prisma.service.js'
import { EnvVariables } from '@/schemas/env.js'

export function createAuth(prisma: PrismaService, configService: ConfigService<EnvVariables, true>) {
  return betterAuth({
    database: prismaAdapter(prisma, { provider: 'postgresql' }),
    secret: configService.getOrThrow<string>('BETTER_AUTH_SECRET'),
    baseURL: configService.getOrThrow<string>('BETTER_AUTH_URL'),
    trustedOrigins: [configService.getOrThrow<string>('FRONTEND_URL')],
    emailAndPassword: {
      enabled: true,
      minPasswordLength: 10
    },
    socialProviders: {
      google: {
        clientId: configService.getOrThrow<string>('GOOGLE_CLIENT_ID'),
        clientSecret: configService.getOrThrow<string>('GOOGLE_CLIENT_SECRET')
      }
    },
    account: {
      accountLinking: {
        enabled: true,
        disableImplicitLinking: false,
        allowDifferentEmails: false
      }
    },
    session: {
      expiresIn: 60 * 60 * 24 * 7,
      updateAge: 60 * 60 * 24
    }
  })
}
