import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { AppController } from './app.controller.js'
import { AppService } from './app.service.js'
import { envVariablesSchema } from './schemas/index.js'

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: envVariablesSchema
    })
  ],
  controllers: [AppController],
  providers: [AppService]
})
export class AppModule {}
