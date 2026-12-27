# Playwright API Automation Framework

A reusable API automation framework built using **JavaScript, Node.js and Playwright Test**. This project automates REST API testing of the [Restful Booker](https://restful-booker.herokuapp.com/) application.

## Technology Stack

- JavaScript (ES Modules)
- Node.js
- Playwright Test
- REST API
- AJV – JSON Schema Validation
- CSV Parse – Data-driven testing
- Allure – Test Reporting
- GitHub Actions – CI/CD
- dotenv – Environment Configuration

## Framework Architecture

```text
playwright-api-framework/
│
├── .github/
│   └── workflows/
│       └── api-tests.yml
│
├── clients/
│   ├── authClient.js
│   ├── baseClient.js
│   └── bookingClient.js
│
├── config/
│   └── config.js
│
├── fixtures/
│   └── api.fixture.js
│
├── models/
│   └── booking.model.js
│
├── schemas/
│   ├── auth.schema.json
│   └── booking.schema.json
│
├── test-data/
│   ├── bookingData.csv
│   └── bookingData.json
│
├── tests/
│   ├── negative/
│   ├── auth.spec.js
│   ├── authenticated-api.spec.js
│   ├── booking-client.spec.js
│   ├── booking-csv.spec.js
│   ├── booking-data-driven.spec.js
│   ├── health-check.spec.js
│   └── schema-validation.spec.js
│
├── utils/
│   ├── apiAssertions.js
│   ├── dataReader.js
│   └── schemaValidator.js
│
├── global-setup.js
├── playwright.config.js
├── package.json
└── README.md
```

## Features

- Reusable API client architecture.
- Authentication and token management.
- Custom Playwright fixtures.
- Automated booking CRUD operations.
- Automatic test-data cleanup.
- JSON and CSV-driven testing.
- JSON Schema validation using AJV.
- Positive and negative API testing.
- Environment-based configuration.
- HTML and Allure reporting.
- GitHub Actions CI/CD integration.
- Parallel test execution.

## Installation

### Prerequisites

- Node.js
- npm
- Git
- Java JDK (required for Allure report generation)

### Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd playwright-api-framework
```

### Install dependencies

```bash
npm ci
```

## Environment Configuration

Create a `.env.qa` file in the project root.

```env
API_BASE_URL=https://restful-booker.herokuapp.com
API_USERNAME=admin
API_PASSWORD=password123
```

The `.env.qa` file is excluded from Git.

## Execute Tests

Run all tests:

```bash
npm test
```

Run API tests:

```bash
npm run test:api
```

Run QA environment tests:

```bash
npm run test:qa
```

Run a specific test:

```bash
npx playwright test tests/health-check.spec.js
```

Run tests in debug mode:

```bash
npm run test:debug
```

## Test Reporting

### Playwright HTML Report

```bash
npm run report
```

### Allure Report

Execute tests:

```bash
npm run test:allure
```

Generate the report:

```bash
npm run allure:generate
```

Open the report:

```bash
npm run allure:open
```

## CI/CD

GitHub Actions executes API tests automatically on:

- Push to the main branch.
- Pull requests targeting the main branch.
- Manual workflow execution.

Configure the following GitHub repository secrets:

- `API_BASE_URL`
- `API_USERNAME`
- `API_PASSWORD`

## Test Coverage

| Category | Coverage |
|---|---|
| Health Check | API availability |
| Authentication | Valid and invalid credentials |
| CRUD | Create, retrieve, update and delete bookings |
| Authenticated APIs | Token-based operations |
| Negative Testing | Invalid requests and unauthorized operations |
| Data-driven Testing | JSON and CSV test data |
| Schema Validation | API response contract validation |

## Learning Objectives

This project demonstrates practical skills in:

- JavaScript-based API automation.
- Playwright Test framework design.
- API client abstraction.
- Authentication handling.
- Data-driven testing.
- JSON Schema validation.
- Test isolation and cleanup.
- CI/CD pipeline integration.

## Author

**Wasim Khan**

QA Automation Engineer | SDET Enthusiast

GitHub: YOUR_GITHUB_PROFILE_URL