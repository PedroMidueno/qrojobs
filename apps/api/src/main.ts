import { NestFactory } from '@nestjs/core'
import { NestNodeApplication, NodeAdapter } from '@nestjs/platform-node'
import { AppModule } from './app.module.js'
import { Logger } from '@nestjs/common'

const PORT = process.env.PORT ?? 3000

async function bootstrap() {
  const app = await NestFactory.create<NestNodeApplication>(
    AppModule,
    new NodeAdapter(),
    { bodyParser: false }
  )
  const logger = new Logger('Bootstrap')

  app.setGlobalPrefix('api')

  app.enableShutdownHooks()

  await app.listen(PORT)

  logger.log(`API running on: http://localhost:${PORT}/api`)
}

await bootstrap()
