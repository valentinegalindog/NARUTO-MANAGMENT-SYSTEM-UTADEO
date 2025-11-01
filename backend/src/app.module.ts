import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
// import { ConfigModule } from '@nestjs/config'; // Temporalmente comentado
import { NinjasModule } from './ninjas/ninjas.module';
import { MisionesModule } from './misiones/misiones.module';
import { AldeasModule } from './aldeas/aldeas.module';
import { JutsusModule } from './jutsus/jutsus.module';
import { ReportesModule } from './reportes/reportes.module';

@Module({
  imports: [
    // ConfigModule.forRoot(), // Temporalmente comentado
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'ninja',
      password: 'chakra123',
      database: 'naruto_db',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: false,
      logging: true,
    }),
    NinjasModule,
    MisionesModule,
    AldeasModule,
    JutsusModule,
    ReportesModule,
  ],
})
export class AppModule {}