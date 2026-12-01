#!/usr/bin/env bash
# Restart Docker and rebuild goodPanda frontend (Ubuntu)
DIR="$HOME/Downloads/goodPandaSELabV1/frontend"

sudo systemctl restart docker || { echo "Docker restart failed"; exit 1; }
cd "$DIR" || { echo "Folder not found: $DIR"; exit 1; }
docker compose down
docker compose up --build
