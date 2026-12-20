const shared = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  setupFiles: ['dotenv/config'],
  roots: ['<rootDir>/src', '<rootDir>/tests'],
  modulePathIgnorePatterns: ['<rootDir>/dist'],
  transform: {
    '^.+\\.tsx?$': ['ts-jest', { tsconfig: 'tsconfig.jest.json' }],
    '^.+@faker-js/faker.+\\.js$': 'babel-jest'
  },
  transformIgnorePatterns: ['/node_modules/(?!.*@faker-js/faker)'],
  moduleNameMapper: {
    '^@config/(.*)\\.js$': '<rootDir>/src/config/$1',
    '^@modules/(.*)\\.js$': '<rootDir>/src/modules/$1',
    '^@shared/(.*)\\.js$': '<rootDir>/src/shared/$1',
    '^@api/(.*)\\.js$': '<rootDir>/src/apps/api/$1',
    '^(\\.\\./|\\./)(.*)\\.js$': '$1$2'
  }
};

// eslint-disable-next-line no-undef
module.exports = {
  projects: [
    {
      displayName: 'unit',
      ...shared,
      testMatch: ['**/*.test.ts'],
      collectCoverageFrom: ['src/**/*.ts', '!src/**/*.test.ts']
    },
    {
      displayName: 'integration',
      ...shared,
      setupFiles: [...shared.setupFiles, '<rootDir>/tests/check-db.cjs'],
      testMatch: ['**/*.integration.ts'],
      testTimeout: 30_000,
      collectCoverageFrom: []
    },
    {
      displayName: 'e2e',
      ...shared,
      setupFiles: [...shared.setupFiles, '<rootDir>/tests/check-db.cjs'],
      testMatch: ['**/*.e2e.ts'],
      testTimeout: 30_000,
      collectCoverageFrom: []
    }
  ]
};
