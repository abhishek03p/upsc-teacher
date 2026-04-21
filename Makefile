#!/bin/bash

# Makefile equivalent for common tasks

.PHONY: help install dev build start clean lint test setup

help:
	@echo "UPSC Answer Evaluator - Available Commands"
	@echo "=========================================="
	@echo ""
	@echo "Setup:"
	@echo "  make setup          Install all dependencies"
	@echo "  make install        Install npm packages"
	@echo ""
	@echo "Development:"
	@echo "  make dev            Start both frontend and backend"
	@echo "  make dev-backend    Start backend dev server"
	@echo "  make dev-frontend   Start frontend dev server"
	@echo ""
	@echo "Production:"
	@echo "  make build          Build frontend for production"
	@echo "  make start-prod     Start production servers"
	@echo ""
	@echo "Utilities:"
	@echo "  make clean          Remove node_modules and build files"
	@echo "  make lint           Run ESLint"
	@echo "  make test           Run tests (if available)"
	@echo ""

setup:
	@echo "Setting up UPSC Answer Evaluator..."
	@bash dev-setup.sh

install:
	@echo "Installing dependencies..."
	cd backend && npm install
	cd ../frontend && npm install

dev:
	@echo "Starting development servers..."
	@echo "Run in separate terminals:"
	@echo "  Terminal 1: cd backend && npm run dev"
	@echo "  Terminal 2: cd frontend && npm run dev"

dev-backend:
	cd backend && npm run dev

dev-frontend:
	cd frontend && npm run dev

build:
	@echo "Building for production..."
	cd frontend && npm run build

start-prod:
	@echo "Starting production servers..."
	cd backend && npm start
	cd ../frontend && npm start

clean:
	@echo "Cleaning up..."
	rm -rf backend/node_modules
	rm -rf frontend/node_modules
	rm -rf frontend/.next
	rm -rf backend/dist

lint:
	cd frontend && npm run lint

test:
	@echo "No tests configured yet"
	@echo "Add test scripts to package.json files"

.DEFAULT_GOAL := help
