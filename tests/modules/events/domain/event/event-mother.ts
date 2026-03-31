import { faker } from '@faker-js/faker';
import {
  createEvent,
  Event,
  EventCreateParams
} from '@modules/events/domain/event/event.js';
import { Nullable } from '@shared/utils/nullable.js';

type EventMotherOverrides = Partial<{
  id: string;
  title: string;
  source: Partial<{
    provider: string;
    externalId: string;
  }>;
  time: Partial<{
    startAt: Date;
    endAt: Nullable<Date>;
  }>;
  price: Partial<{
    min: Nullable<number>;
    max: Nullable<number>;
  }>;
}>;

export const eventMother = {
  random(): Event {
    return createEvent(randomDefaults());
  },

  with(overrides: EventMotherOverrides = {}): Event {
    const base = randomDefaults();

    return createEvent({
      id: overrides.id ?? base.id,
      title: overrides.title ?? base.title,
      source: { ...base.source, ...overrides.source },
      time: { ...base.time, ...overrides.time },
      price: { ...base.price, ...overrides.price }
    });
  },

  withoutPrice(overrides: EventMotherOverrides = {}): Event {
    return this.with({
      ...overrides,
      price: { min: null, max: null }
    });
  }
};

function randomDefaults(): EventCreateParams {
  const startAt = faker.date.future();
  const endAt = faker.datatype.boolean()
    ? faker.date.soon({ refDate: startAt })
    : null;

  return {
    id: faker.string.uuid(),
    source: {
      provider: faker.company.name(),
      externalId: faker.string.alphanumeric(10)
    },
    title: faker.lorem.words(3),
    time: {
      startAt,
      endAt
    },
    price: {
      min: faker.number.int({ min: 1, max: 50 }),
      max: faker.number.int({ min: 50, max: 100 })
    }
  };
}
