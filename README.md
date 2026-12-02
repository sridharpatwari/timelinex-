# TimelineX – AI-Powered Interactive History Learning Platform

TimelineX is an interactive, AI-powered web application designed to make learning history more engaging, accessible, and interesting. It brings historical events to life through AI-generated descriptions and multimedia content, including audio, images, and videos.

The platform organizes historical information into themes, subthemes, and individual events, allowing users to explore historical topics through an interactive learning experience.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Objectives](#objectives)
- [Key Features](#key-features)
- [How TimelineX Works](#how-timelinex-works)
- [Technology Stack](#technology-stack)
- [Project Architecture](#project-architecture)
- [AI Generation Modules](#ai-generation-modules)
- [Backend and API](#backend-and-api)
- [Database](#database)
- [Installation and Setup](#installation-and-setup)
- [Running the Application](#running-the-application)
- [Project Structure](#project-structure)
- [Future Enhancements](#future-enhancements)

---

## Project Overview

Traditional history learning often relies on static textbooks and lengthy textual explanations. TimelineX aims to improve this experience by combining web technologies and Generative AI.

Users can explore historical themes, discover events, read AI-generated descriptions, and access supporting multimedia content.

The application brings together:

- Interactive frontend experience.
- Structured historical datasets.
- Backend APIs for application functionality.
- Database integration.
- Generative AI-powered content creation.
- Multimedia learning resources.

## Objectives

1. Make historical learning interactive and engaging.
2. Organize historical events into a structured format.
3. Generate informative descriptions using Generative AI.
4. Support audio-based learning through text-to-speech.
5. Enhance historical topics with visual and video content.
6. Provide an accessible web-based learning platform.

## Key Features

### 1. Interactive Dashboard
- Provides a central interface for exploring the platform.
- Displays historical learning content.
- Helps users navigate between different sections.

### 2. Theme and Subtheme Exploration
- Organizes historical information into themes and subthemes.
- Allows users to explore related historical events.
- Maintains a structured approach to content discovery.

### 3. Historical Event Details
- Displays information about selected historical events.
- Presents descriptions and available multimedia resources.
- Retrieves event information through backend API integration.

### 4. AI-Powered Text Generation
- Generates informative descriptions for historical events.
- Uses Generative AI modules to support content creation.

### 5. Text-to-Speech Audio Generation
- Converts generated descriptions into audio.
- Provides an alternative way to consume historical information.

### 6. AI-Based Image Generation
- Includes an image-generation module for creating visual content related to historical topics.

### 7. Video Generation
- Includes a video-generation pipeline for supporting multimedia-based historical learning.

### 8. User Authentication
- Includes login and signup interfaces.
- Integrates frontend authentication functionality and backend authentication modules.

### 9. Interactive Learning Games
- Includes a historical kings-themed game interface to make learning more engaging.

---

## How TimelineX Works

The application follows a frontend-backend architecture supported by AI content-generation modules.

**Application workflow:**

1. Users open the TimelineX web application.
2. They explore available themes and subthemes.
3. They select a historical event.
4. The frontend requests the relevant event information from the Flask backend.
5. The backend retrieves the required information and associated media.
6. The frontend displays the event description and available multimedia.
7. AI generation modules can produce supporting text, audio, images, and videos.

**AI content-generation workflow:**

Historical Dataset → Dataset Loader → AI Content Generation → Multimedia Generation → Generated Content

The generated content can then be used by the application to support the event-learning experience.

---

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js |
| Build Tool | Vite |
| Styling | CSS, Tailwind CSS |
| Backend | Python, Flask |
| ORM | Flask-SQLAlchemy |
| Database | SQLite |
| Text Generation | Generative AI modules |
| Image Generation | Stable Diffusion module |
| Audio Generation | gTTS |
| Video Generation | VideoCrafter pipeline |
| Frontend Authentication | Firebase integration |
| API Communication | REST APIs |
| Version Control | Git and GitHub |

The AI modules are organized separately to keep content generation independent from the main frontend application.

---

## Project Architecture

TimelineX is divided into the following major components:

### Frontend
The React application handles:
- User interface and navigation.
- Dashboard and event exploration.
- Login and signup screens.
- Event details and multimedia presentation.
- Communication with backend APIs.

### Backend
The Flask application handles:
- API requests.
- Authentication-related functionality.
- Event information retrieval.
- Integration with database components.
- Communication with application modules.

### Generative AI Module
The AI module contains separate components for:
- Dataset loading.
- Text generation.
- Image generation.
- Audio generation.
- Video generation.

### Database
The database layer manages application data using SQLite and SQLAlchemy.

---

## AI Generation Modules

The `gen_ai_module/` directory separates the AI functionality into individual modules.

| Module | Responsibility |
|---|---|
| `dataset_loader.py` | Loads and processes historical dataset information |
| `generator.py` | Coordinates the content-generation workflow |
| `text_generation/` | Generates historical event descriptions |
| `image_generation/` | Handles AI-based image generation |
| `audio_generation/` | Converts text into audio |
| `video_generation/` | Handles video-generation workflows |

### Text Generation
The text-generation module is responsible for producing descriptions and informative content for historical events.

### Image Generation
The image-generation module provides functionality for creating visual representations related to historical topics.

### Audio Generation
The audio-generation module uses text-to-speech functionality to convert descriptions into spoken content.

### Video Generation
The video-generation module contains the pipeline for generating video-based learning content.

---

## Backend and API

The backend is developed using Flask.

Important backend components include:

- `app.py` – Main Flask application.
- `app_auth.py` – Authentication-related backend functionality.
- `event_route.py` – Event-related API routes.
- `requirements.txt` – Backend Python dependencies.

An event-details API is used by the frontend to retrieve information about a selected event.

**Event Details Endpoint**

`GET /api/event/details`

The frontend sends the relevant theme, subtheme, and event information to retrieve the corresponding event details.

---

## Database

TimelineX uses SQLite for lightweight relational data storage and SQLAlchemy for database operations.

Database-related files:

- `database/__init__.py`
- `database/db_manager.py`
- `database/models.py`

These components organize database initialization, database management, and application data models.

---

## Installation and Setup

Follow these steps to run TimelineX locally.

### Prerequisites

Install the following:

- Python 3.10 or a compatible version supported by the installed dependencies.
- Node.js and npm.
- Git.
- A code editor such as Visual Studio Code.

### 1. Clone the Repository

```bash
git clone https://github.com/sridharpatwari/timelinex-.git
```

Navigate into the project:

```bash
cd timelinex-
```

### 2. Set Up the Backend

Create a Python virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

Install backend dependencies:

```bash
pip install -r backend/requirements.txt
```

### 3. Set Up the Frontend

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Return to the project root when needed:

```bash
cd ..
```

### 4. Set Up Generative AI Dependencies

The AI module has its own dependency file.

Install its dependencies in the appropriate Python environment:

```bash
pip install -r gen_ai_module/requirements.txt
```

Some AI features may require additional model downloads, provider credentials, or system-level dependencies depending on their configuration.

### 5. Configure Environment Variables

Configure the API credentials and service settings required by the enabled AI and authentication integrations.

Keep private credentials in local environment configuration. Never commit API keys, passwords, or private tokens to GitHub.

---

## Running the Application

### Start the Flask Backend

From the project root:

```bash
python backend/app.py
```

The backend is expected to run at:

```text
http://127.0.0.1:5000/
```

### Start the React Frontend

Open another terminal:

```bash
cd frontend
npm run dev
```

Open the local development URL displayed by Vite in your browser.

**Note:** The frontend and backend must both be running for features that require API communication.

---

## Project Structure

```text
timelinex/
│
├── backend/
│   ├── app.py
│   ├── app_auth.py
│   ├── event_route.py
│   ├── requirements.txt
│   └── static/
│
├── database/
│   ├── __init__.py
│   ├── db_manager.py
│   └── models.py
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── firebase.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── gen_ai_module/
│   ├── audio_generation/
│   │   └── gtts_audio.py
│   ├── image_generation/
│   │   └── image_generator.py
│   ├── text_generation/
│   │   ├── gemini_generator.py
│   │   └── stream_llm.py
│   ├── video_generation/
│   │   └── video_pipeline.py
│   ├── dataset.json
│   ├── dataset_loader.py
│   ├── generator.py
│   └── requirements.txt
│
├── dataset.json
├── package.json
├── package-lock.json
└── .gitignore
```

*Generated files, local databases, virtual environments, installed dependencies, and other local artifacts may not be included in the repository.*

---

## Future Enhancements

Potential areas for further development include:

- More interactive historical timelines.
- Improved AI-generated historical visualizations.
- More languages for text-to-speech.
- Personalized learning recommendations.
- Interactive quizzes and assessments.
- Improved multimedia content generation.
- Enhanced user progress tracking.
- Cloud-based deployment and scalable storage.

---

## Contribution

Contributions, suggestions, and improvements are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Commit your changes.
5. Submit a pull request.

---

## License

A license has not yet been specified. Please check the repository for licensing information before reusing or distributing the project.

---

## Author

**Sridhar Patwari**

GitHub: [@sridharpatwari](https://github.com/sridharpatwari)

---

**TimelineX – Making History Interactive, Intelligent, and Engaging.**
