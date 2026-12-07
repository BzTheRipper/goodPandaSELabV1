#!/usr/bin/env bash
# Restart Docker and rebuild goodPanda backend (Ubuntu)

sudo systemctl restart docker || { echo "Docker restart failed"; exit 1; }
docker compose down
docker compose up --build
