export default {
  testEnvironment: 'jsdom',
  transform: { '^.+\\.tsx?$': ['ts-jest', { tsconfig: 'tsconfig.json' }] },
  moduleFileExtensions: ['ts', 'tsx', 'js'],
  moduleNameMapper: {
    '^@book-tracker/ui-library$': '<rootDir>/../ui-library/src/index.ts',
    '\\.module\\.css$': 'identity-obj-proxy'
  },
  setupFilesAfterEnv: ['@testing-library/jest-dom', '<rootDir>/src/jest.setup.ts']
}