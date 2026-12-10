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

Build with `npm run build`; start the compiled server with `npm run start`. Run `npm run lint` for the TypeScript check.

## Responsible use and known limitations

AI-generated résumé content must not invent employment history, companies, job titles, dates, measurable results, education, or certifications. Every statement must come from information supplied and confirmed by the candidate. If information is missing, the application should ask the candidate instead of fabricating it.

Before public deployment, review authentication, request limits, input validation, error handling, privacy notices, retention, and the handling of personal data sent to the AI provider.

Use fictional test data while these safeguards are being verified. Never commit API keys or real candidate information.

## Screenshots

Add current screenshots under `docs/screenshots/` after checking that they contain no personal information and may be shared.

## What I am learning

This project is a place to study a React app with TypeScript, server configuration, automated checks, and integration with an AI service.

## Next steps

- Verify that AI responses preserve candidate-provided facts without fabricating details.
- Add tests for missing, malformed, and partial candidate information.
- Review privacy and security controls before any public deployment.
- Document the exact features that work in the current version.

## Status

Experimental and under development. Check the code and configuration before using the app.
