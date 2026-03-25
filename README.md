# Smart AI Web Summarizer

![Project Banner](https://i.imgur.com/V8S7R5A.png)

**Smart AI Web Summarizer** is a powerful Chrome extension that uses advanced AI to generate high-quality, abstractive summaries of any webpage. Go beyond simple text extraction and get human-like summaries, key insights, and the ability to chat with the content of the page.

This project is built with a modern tech stack, including **React**, **Vite**, **Tailwind CSS**, and the **Gemini API**, all running on a **RAG (Retrieval-Augmented Generation)** architecture.

## Features

- **One-Click Summarization:** Instantly generate a summary of any webpage with a single click.
- **Multiple Summary Modes:** Choose from different summary formats to fit your needs:
  - **TL;DR:** A short, concise summary of the content.
  - **Detailed:** A more in-depth, structured explanation.
  - **Key Insights:** A bulleted list of the most important takeaways.
- **Context-Aware Chat:** Ask questions about the webpage and get intelligent answers based on the content.
- **Save Summaries:** Store your favorite summaries locally in your browser for easy access later.
- **Secure API Key Management:** Your Gemini API key is stored securely in Chrome's local storage.

## Tech Stack

- **Frontend:**
  - [React](https://reactjs.org/) - A JavaScript library for building user interfaces.
  - [Vite](https://vitejs.dev/) - A next-generation frontend tooling that is fast and lightweight.
  - [Tailwind CSS](https://tailwindcss.com/) - A utility-first CSS framework for rapid UI development.
- **AI & Backend:**
  - [Gemini API](https://ai.google.dev/) - Google's latest and most capable AI model.
  - [Transformers.js](https://github.com/xenova/transformers.js) - A JavaScript library for running machine learning models directly in the browser.
- **Database:**
  - [IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API) - A low-level API for client-side storage of significant amounts of structured data.
  - [Dexie.js](https://dexie.org/) - A minimalistic wrapper for IndexedDB.

## Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git
   ```
2. **Navigate to the project directory:**
   ```bash
   cd smart-ai-web-summarizer
   ```
3. **Install the dependencies:**
   ```bash
   npm install
   ```
4. **Build the project:**
   ```bash
   npm run build
   ```

## Loading the Extension in Chrome

1. Open Chrome and navigate to `chrome://extensions`.
2. Enable **Developer mode** in the top-right corner.
3. Click **Load unpacked** and select the `dist` folder inside the project directory.

## Usage

1. **Set Your API Key:**
   - Once the extension is loaded, click on its icon in the Chrome toolbar.
   - Go to the **Settings** tab.
   - Enter your Gemini API key and click **Save**.
2. **Summarize a Page:**
   - Navigate to any webpage you want to summarize.
   - Open the extension, select your desired summary mode, and click **Summarize**.
3. **Chat with a Page:**
   - Go to the **Chat** tab and ask any questions you have about the content of the page.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
