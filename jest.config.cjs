// eslint-disable-next-line no-undef
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/src', '<rootDir>/tests'],
  modulePathIgnorePatterns: ['<rootDir>/dist'],
  collectCoverageFrom: ['src/**/*.ts', '!src/**/*.test.ts'],
  transform: {
    '^.+\\.tsx?$': ['ts-jest', { tsconfig: 'tsconfig.jest.json' }],
    '^.+@faker-js/faker.+\\.js$': 'babel-jest'
  },
  transformIgnorePatterns: ['/node_modules/(?!.*@faker-js/faker)'],
  moduleNameMapper: {
    '^@modules/(.*)\\.js$': '<rootDir>/src/modules/$1',
    '^@shared/(.*)\\.js$': '<rootDir>/src/shared/$1',
    '^@api/(.*)\\.js$': '<rootDir>/src/apps/api/$1',
    '^(\\.\\./|\\./)(.*)\\.js$': '$1$2'
  }
};
