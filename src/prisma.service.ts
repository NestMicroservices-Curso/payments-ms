// import { Injectable, Logger } from '@nestjs/common';
// import { PrismaClient }       from '../generated/prisma/client';
// import { PrismaPg }           from '@prisma/adapter-pg';
// import { envs }               from './config';

// @Injectable()
// export class PrismaService extends PrismaClient {
//   private logger = new Logger('PrismaService');

//   constructor() {
//     const adapter = new PrismaPg({ connectionString: envs.databaseUrl });
//     super({ adapter });
//     this.logger.log('Database connected');
//   }
// }