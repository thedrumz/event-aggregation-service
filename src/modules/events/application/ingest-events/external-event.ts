import { Nullable } from '@shared/utils/nullable.js';

export interface ExternalEvent {
  externalId: string;
  provider: string;
  title: string;
  startAt: Date;
  endAt: Nullable<Date>;
  price: {
    min: Nullable<number>;
    max: Nullable<number>;
  };
}
