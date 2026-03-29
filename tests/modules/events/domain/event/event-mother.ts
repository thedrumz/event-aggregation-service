import { faker } from '@faker-js/faker';
import { createEvent } from '@modules/events/domain/event/event.js';

export const eventMother = {
  random() {
    const startAt = faker.date.future();
    const endAt = faker.datatype.boolean()
      ? faker.date.soon({ refDate: startAt })
      : null;

    return createEvent({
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
    });
  },

  with(overrides = {}) {
    return {
      ...this.random(),
      ...overrides
    };
  },

  withoutPrice(overrides = {}) {
    return this.with({
      ...overrides,
      price: { min: null, max: null }
    });
  }
};
