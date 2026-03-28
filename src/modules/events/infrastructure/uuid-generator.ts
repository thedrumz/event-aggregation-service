import { randomUUID } from 'crypto';
import { IdGenerator } from '../application/ingest-events/id-generator.js';

export function uuidGenerator(): IdGenerator {
  return {
    generate: () => randomUUID()
  };
}
