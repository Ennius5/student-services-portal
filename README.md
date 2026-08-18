# Student Services Portal

## Project Description

The **Student Services Portal** is the foundational codebase for a University Student Services Portal. This repository does not contain the complete system: its purpose is to establish a professional, production-ready project environment that a development team can build future features on top of.

The project is built with **TypeScript** and Node.js, and includes:

- A typed data model for student records (`Student`, `ApiResponse<T>`)
- Runtime validation for handling untrusted/external data
- Linting and formatting tooling (ESLint + Prettier)
- A Git/GitHub-based collaboration workflow (issues, feature branches, pull requests, code review)
- A documented policy for the responsible use of AI coding assistants

## Requirements

- [Git](https://git-scm.com/)
- A [GitHub](https://github.com/) account
- [Node.js](https://nodejs.org/) (LTS recommended)
- npm (bundled with Node.js) or [pnpm](https://pnpm.io/)
- [Visual Studio Code](https://code.visualstudio.com/) or another approved code editor
- A modern web browser
- An instructor-approved AI coding assistant (optional, for AI-assisted development exercises)

## Installation Instructions

1. Clone the repository:
   ```bash
   git clone https://github.com/<your-username>/student-services-portal.git
   cd student-services-portal
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
   or, if using pnpm:
   ```bash
   pnpm install
   ```

## How to Run the Project

Compile and run the TypeScript source:

```bash
npx tsc
node dist/index.js
```

Alternatively, if a dev script is configured (e.g. using `ts-node` or `tsx`):

```bash
npm run dev
```

## How to Run Linting

```bash
npm run lint
```

This runs ESLint against the project source to catch potential errors and enforce code quality rules.

## How to Format Code

```bash
npm run format
```

This runs Prettier to automatically format all project files according to the configured style rules.

## Development Workflow

This project follows a standard feature-branch Git workflow:

1. Create a GitHub Issue describing the feature or fix.
2. Create a feature branch from `main`:
   ```bash
   git switch -c feature/<feature-name>
   ```
3. Implement and test the feature on the branch.
4. Commit changes with clear, meaningful commit messages.
5. Push the branch and open a Pull Request:
   ```bash
   git push -u origin feature/<feature-name>
   ```
6. Link the Pull Request to its related Issue.
7. Request a code review. Address any feedback with additional commits.
8. Once approved, merge the Pull Request into `main`.

All code should pass TypeScript type checks, linting, and formatting checks before being committed.

## AI Usage Policy

AI tools may be used to assist development (e.g. suggesting implementations, explaining code, or identifying edge cases).

**All AI-generated code must be:**

- Reviewed for correctness and adherence to project conventions
- Modified when necessary to fit project requirements
- Verified against official documentation for any unfamiliar syntax, library, or API
- Tested before being committed

AI usage must be documented, including the tool used, the prompt given, the AI's recommendation, and whether that recommendation was accepted, modified, or rejected (with reasoning). AI-generated code should never be committed without being understood and verified by the developer.
