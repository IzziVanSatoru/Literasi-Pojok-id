# Literasi Pojok id

A simple web application built with **Vite + Lit (TypeScript)** to track visitors and book borrowing in a small literacy corner.

## Features
- 📊 **Visitor Counter** – Add and display total visitors.
- 📚 **Book Borrowing Form** – Submit name and book title to borrow.
- 📝 **Visitor List** – Display all visitors and their borrowed books.

## Tech Stack
- [Vite](https://vitejs.dev/) – Fast development build tool
- [Lit](https://lit.dev/) – Lightweight Web Components framework
- TypeScript – Strongly typed JavaScript

## Project Structure
```
src/
 ┣ components/
 ┃ ┣ PengunjungCounter.ts   # Visitor counter logic
 ┃ ┣ PeminjamanBuku.ts      # Borrow book form
 ┃ ┗ VisitorList.ts         # Visitor and borrowed books list
 ┣ App.scss                 # Global styles
 ┗ my-element.ts            # Root app (literasi-pojok-id)
```

## Usage
1. Install dependencies:
   ```bash
   npm install
   ```
2. Run development server:
   ```bash
   npm run dev
   ```
3. Open in browser:
   ```
   http://localhost:5173
   ```

---
✨ Simple literacy corner tracker app – **Literasi Pojok id**.