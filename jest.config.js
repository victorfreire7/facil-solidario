module.exports = {
    testEnvironment: 'node',
    testMatch: ['**/tests/**/*.test.js'],
    collectCoverageFrom: ['src/middlewares/**/*.js'],
    coverageDirectory: 'coverage'
};
