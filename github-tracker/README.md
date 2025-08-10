# GitHub Commit Tracker

This is a simple web application built with Deno and Fresh that tracks the latest commits from a configurable list of GitHub repositories.

## Features

- **Backend Tracker**: Periodically queries the GitHub API for new commits and caches them in a local SQLite database.
- **Web Frontend**: A viewer that shows the recent commits in a clean, chronological list (newest first).
- **Repository Management**: A sidebar UI to add, remove, and filter repositories.
- **Modern Stack**: Built with Deno, Fresh 2, Preact, and styled with daisyUI.

## Setup and Installation

### Prerequisites

- [Deno](https://deno.com/manual@v1.37/getting_started/installation) installed on your system.

### 1. Clone the Repository

Clone this repository to your local machine.

### 2. Set Up GitHub API Token

This application requires a GitHub Personal Access Token (PAT) to interact with the GitHub API. The token is used to avoid rate limits.

1.  Create a PAT with the `repo` scope from your [GitHub Developer Settings](https://github.com/settings/tokens).
2.  Create a `.env` file in the root of the project directory.
3.  Add your token to the `.env` file like this:

    ```
    GITHUB_PAT=your_github_personal_access_token_here
    ```

The application uses `Deno.env.get()` to read this variable.

### 3. Run the Application

Start the development server using the following Deno task:

```sh
deno task dev
```

This will start the web server and the background tracker process. The server will automatically watch for file changes and restart when necessary.

Open your browser and navigate to `http://localhost:8000` to see the application in action.
