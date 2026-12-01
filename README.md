# Gemini Chat

A conversational web app built on the Google Gemini large language model API. It was built to learn how an LLM API, prompt handling and response rendering fit into a React front end.

## Features

- Chat interface with prompt input and formatted model responses
- Sidebar with recent prompts and a new-chat option
- Shared state through React Context
- Responsive layout

## Tech stack

React 19 · Vite · Google Gemini API (`gemini-2.0-flash`, via `@google/generative-ai`)

## Getting started

```sh
git clone https://github.com/Jiya9115/gemini-clone.git
cd gemini-clone
npm install
npm run dev
```

Add your own Gemini API key in `src/config/gemini.js`; it currently holds the placeholder `YOUR_API_KEY`. For a public deployment, call Gemini from a small server-side function so the key is not shipped to the browser.

## Author

Jiya Unadkat · [Portfolio](https://myportfolio-seven-ebon-40.vercel.app) · [LinkedIn](https://www.linkedin.com/in/jiya-unadkat-55647931a/)
