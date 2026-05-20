# Lotto Number Generator

## Overview

This is a simple web application that generates random lottery numbers. It features a modern, responsive design with support for both light and dark modes.

## Features

*   **Number Generation**: Generates 6 unique random numbers between 1 and 45.
*   **Sequential Animation**: Numbers are displayed one by one with a smooth transition.
*   **Theming**: Toggle between Dark Mode and Light Mode with persistence via `localStorage`.
*   **Visual Design**: Modern aesthetic using CSS Cascade Layers, logical properties, and glassmorphism-inspired container.
*   **Responsive**: Works perfectly on both desktop and mobile devices.

## Current Project State

*   **index.html**: Main structure with a theme toggle button and lottery number placeholders.
*   **style.css**: Styled using CSS Cascade Layers (`@layer`) and CSS variables for theming.
*   **main.js**: Handles number generation logic, animations, and theme state management.

## Plan & Steps

1.  **Implemented CSS Variables**: Defined colors for both light and dark themes.
2.  **Added Theme Toggle**: Integrated a toggle button in the UI.
3.  **Persistence**: used `localStorage` to remember the user's theme preference.
4.  **Refinement**: Sorted generated numbers for better readability.
