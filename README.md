# VG Currículos IA

An experimental web app that supports resume and cover-letter drafting and interview preparation with AI features.

## Technologies

React, TypeScript, Vite, Express, and Google Gemini integration.

## Run locally

1. Install Node.js and npm.
2. Copy `.env.example` to `.env` and set the environment variable required for the AI integration. Never commit API keys.
3. Install dependencies with `npm install`.
4. Start the app with `npm run dev`.
5. Open the local address shown in the terminal.

Build with `npm run build`; start the compiled server with `npm run start`. Run the focused data-integrity tests with `npm test` (Node.js built-in test runner; no extra test framework is required).

## Screenshots

Add current screenshots of the application here when available, for example under `docs/screenshots/`.

## What I am learning

This project is a place to study a React app with TypeScript, server configuration, and integration with an AI service.

## AI use, factual accuracy, and authorship

The application includes a Google Gemini integration. Generated text is a draft and must be checked by the candidate before use.

The resume-generation endpoint is designed not to create fictional employers, roles, dates, achievements, or results. Existing experience entries are preserved from the candidate's input, and suggested skills are kept separate from the candidate's declared skills. The candidate remains responsible for confirming every statement before exporting or sharing a resume.

This safeguard reduces the risk of invented resume content, but it does not guarantee that every generated sentence is factually correct. Review all generated text and correct or remove unsupported claims.

When presenting this project, describe what you implemented, adapted, and reviewed, and include only details you can explain.

## Status

Work in progress. Check the current code and configuration before using the app.