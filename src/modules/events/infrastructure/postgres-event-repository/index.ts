import { dbClient } from '@config/db/index.js';
import { postgresEventRepositoryBuilder } from './postgres-event-repository.js';

export const eventRepository = postgresEventRepositoryBuilder(dbClient);
