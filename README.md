# VG Currículos IA

An experimental web app for résumé and cover-letter drafting and interview preparation with AI features.

> **Status: work in progress. Do not rely on generated content as factual or use real candidate data until the safeguards and privacy controls are verified.**

## Technologies

React, TypeScript, Vite, Express, and Google Gemini integration.

## Run locally

1. Install Node.js and npm.
2. Copy `.env.example` to `.env` and set the environment variable required for the AI integration. Never commit API keys.
3. Install dependencies with `npm install`.
4. Start the app with `npm run dev`.
5. Open the local address shown in the terminal.

Build with `npm run build`; start the compiled server with `npm run start`. Run `npm run lint` for the TypeScript check and `npm test` for the data-integrity tests.

## Responsible use and known limitations

The resume-generation flow preserves candidate-provided experience entries and declared skills, while keeping suggested skills separate. The AI instructions also prohibit inventing employers, roles, dates, achievements, education, or certifications.

These safeguards reduce the risk of fabricated content, but they do not guarantee that every generated sentence is correct. The candidate must review and confirm every statement before exporting or sharing a résumé or cover letter.

Before public deployment, review authentication, request limits, input validation, error handling, privacy notices, retention, and the handling of personal data sent to the AI provider.

Use fictional test data while these safeguards are being verified. Never commit API keys or real candidate information.

## Automated checks

GitHub Actions runs the focused data-integrity tests, TypeScript check, and production build on relevant pushes and pull requests.

## Screenshots

Add current screenshots under `docs/screenshots/` after checking that they contain no personal information and may be shared.

## What I am learning

This project is a place to study a React app with TypeScript, server configuration, automated checks, and integration with an AI service.

## Next steps

- Add tests for malformed and partial candidate information.
- Review privacy and security controls before any public deployment.
- Document the exact features that work in the current version.
- Review generated summaries and cover letters with fictional test cases.

## Status

Experimental and under development. Check the code and configuration before using the app.
