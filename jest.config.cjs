// Jest configuration, ported from the defaults react-scripts 3.4 used
// (createJestConfig) plus the overrides that lived in package.json.
// Date assertions in the tests (e.g. Support.test.js) were written in Nepal
// time. Pin the zone so they pass on any machine or CI runner; Jest workers
// inherit it from this process.
process.env.TZ = 'Asia/Kathmandu';

module.exports = {
  roots: ['<rootDir>/src'],
  testMatch: [
    '<rootDir>/src/**/__tests__/**/*.{js,jsx,ts,tsx}',
    '<rootDir>/src/**/*.{spec,test}.{js,jsx,ts,tsx}',
  ],
  testEnvironment: 'jsdom',
  setupFiles: ['jest-canvas-mock'],
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.js'],
  transform: {
    '^.+\\.(js|jsx|mjs|cjs|ts|tsx)$': 'babel-jest',
    '^(?!.*\\.(js|jsx|mjs|cjs|ts|tsx|css|json)$)': '<rootDir>/config/jest/fileTransform.cjs',
  },
  transformIgnorePatterns: [
    // These packages ship only as ES modules, so Babel must convert them for Jest.
    '/node_modules/(?!(domutils|domhandler|domelementtype|dom-serializer|entities|linkify-it|uc\\.micro)/)',
    '^.+\\.module\\.(css|sass|scss)$',
  ],
  moduleNameMapper: {
    '\\.(css|less|sass|scss)$': 'identity-obj-proxy',
  },
  moduleFileExtensions: ['web.js', 'js', 'web.ts', 'ts', 'web.tsx', 'tsx', 'json', 'web.jsx', 'jsx', 'node'],
  resetMocks: false,
  // react-scripts 3.4 (Jest 24) used legacy fake timers.
  fakeTimers: { legacyFakeTimers: true },
  coverageReporters: ['lcov'],
  coverageThreshold: {
    global: { branches: 0, functions: 0, lines: 0, statements: 0 },
  },
  collectCoverageFrom: ['src/**/*.{js,jsx,ts,tsx}', '!src/**/*.d.ts'],
  coveragePathIgnorePatterns: ['<rootDir>/src/redux', '<rootDir>/src/services', '<rootDir>/src/theme'],
};
