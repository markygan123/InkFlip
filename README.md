# Inkflip

A simple, fully offline frame-by-frame animation app for graphics tablets. Draw each frame with a pressure-sensitive pen, flip through them, and export your animation as a video or as manga-style pages.

## Features

- Pressure-sensitive pen, eraser, brush size, undo/redo
- Color picker with hex input, saved palette, recent colors, and a color-pick tool
- Fill tool (works like the paint bucket in MS Paint)
- One drawing layer per frame, with a frame strip you can reorder by drag and drop
- Onion skinning (faint previous and next frames)
- Playback at an adjustable frame rate, plus full-screen play
- Save/open `.flip` project files, with autosave
- Export: PNG frame sequence, MP4 (at your chosen fps), and manga pages (paged grid, A4 or B5, with live preview)

## Run it

You need [Node.js](https://nodejs.org).

```bash
npm install
npm start
```

## Build a portable Windows .exe

```bash
npm run dist
```

The exe appears in the `dist` folder.

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| B / E / I / G | Pen / Eraser / Pick color / Fill |
| Ctrl+Z, Ctrl+Y | Undo, redo |
| Space | Play / stop |
| , and . | Previous / next frame |

## Tablet tips

Pressure needs a working tablet driver. If every line comes out the same thickness, enable Windows Ink in your tablet driver settings.

## Status

Early version. Planned: GIF export, PDF export for manga pages, canvas size presets.
