import { faker } from '@faker-js/faker';

export const externalEventMother = {
  random() {
    const startAt = faker.date.future();
    const endAt = faker.datatype.boolean()
      ? faker.date.soon({ refDate: startAt })
      : null;

    return {
      externalId: faker.string.uuid(),
      provider: faker.company.name(),
      title: faker.lorem.words(3),
      startAt: startAt,
      endAt: endAt,
      price: {
        min: faker.number.int({ min: 1, max: 50 }),
        max: faker.number.int({ min: 50, max: 100 })
      }
    };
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
