# Hashir AI Support

A responsive customer-support chat website with a Node.js/Express backend and Gemini API integration.

## Project structure

```text
public/index.html
backend/server.js
package.json
.gitignore
render.yaml
README.md
```

## Run locally

1. Install Node.js 20 or newer.
2. In this folder run `npm install`.
3. Set `GEMINI_API_KEY` as an environment variable (do not put it in HTML or commit it).
4. Run `npm start`.
5. Open `http://localhost:3000`.

## Deploy to Render

1. Push the whole project to a GitHub repository.
2. In Render choose **New + → Web Service** and connect that repository.
3. Use:
   - Runtime: Node
   - Build command: `npm install`
   - Start command: `npm start`
4. In the service's **Environment** settings add:
   - Key: `GEMINI_API_KEY`
   - Value: your Gemini API key (private; do not share it)
   - Optional: `GEMINI_MODEL` = `gemini-2.5-flash`
5. Deploy. Open the Render URL and use **Setup & status** to check the backend.

The included `render.yaml` can also be used for a Render Blueprint, but you still need to add the secret environment variable in Render.

## Notes

- The API key is read only by the server from `process.env.GEMINI_API_KEY`.
- Business settings are currently stored in the visitor's browser using localStorage. They are not a shared multi-user admin database.
- Add rate limiting, abuse protection, authentication, privacy notice, and appropriate production monitoring before making the service public.
- API availability and charges depend on the Google AI Studio account and its current terms/limits.
