import { faker } from '@faker-js/faker';

import { ExternalEvent } from '@modules/events/application/ingest-events/external-event.js';
import { Nullable } from '@shared/utils/nullable.js';

type ExternalEventMotherOverrides = Partial<{
  externalId: string;
  provider: string;
  title: string;
  startAt: Date;
  endAt: Nullable<Date>;
  price: Partial<{
    min: Nullable<number>;
    max: Nullable<number>;
  }>;
}>;

export const externalEventMother = {
  random(): ExternalEvent {
    return randomDefaults();
  },

  with(overrides: ExternalEventMotherOverrides = {}): ExternalEvent {
    const base = randomDefaults();

    return {
      externalId: overrides.externalId ?? base.externalId,
      provider: overrides.provider ?? base.provider,
      title: overrides.title ?? base.title,
      startAt: overrides.startAt ?? base.startAt,
      endAt: overrides.endAt ?? base.endAt,
      price: { ...base.price, ...overrides.price }
    };
  },

  withoutPrice(overrides: ExternalEventMotherOverrides = {}): ExternalEvent {
    return this.with({
      ...overrides,
      price: { min: null, max: null }
    });
  }
};

function randomDefaults(): ExternalEvent {
  const startAt = faker.date.future();
  const endAt = faker.datatype.boolean()
    ? faker.date.soon({ refDate: startAt })
    : null;

  return {
    externalId: faker.string.uuid(),
    provider: faker.company.name(),
    title: faker.lorem.words(3),
    startAt,
    endAt,
    price: {
      min: faker.number.int({ min: 1, max: 50 }),
      max: faker.number.int({ min: 50, max: 100 })
    }
  };
}
