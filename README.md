# Prism Music App

A music web application built with Django and Django REST Framework on the backend, paired with Tailwind CSS and custom JavaScript on the frontend.

## What It Does

- **Home & Player (`home.html` / `home.js`):** Browse songs, search by song, artist, or album, play tracks with a spinning vinyl visual, and control playback from the bottom audio bar.
- **Liked Songs (`liked.html` / `liked.js`):** View liked tracks, toggle a side player or song detail view, and control playback/queue options.
- **Login (`login.html`):** Basic login screen with username and password fields.
- **Backend API & Models (`models.py`, `views.py`, `urls.py`):** Models songs, artists, albums, playlists, liked songs, followed artists, and play history, with a `/songs/` search/list endpoint.

## Getting Started

```bash
cd backend
python -m venv .venv
source .venv/Scripts/activate   # Windows (Git Bash)
# source .venv/bin/activate     # macOS / Linux
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
