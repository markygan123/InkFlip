const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const autoPath = () => path.join(app.getPath('userData'), 'autosave.json');
const filters = [{ name: 'Inkflip project', extensions: ['flip'] }];

app.whenReady().then(() => {
  const w = new BrowserWindow({
    width: 1440, height: 900, backgroundColor: '#1d1e24', autoHideMenuBar: true,
    webPreferences: { preload: path.join(__dirname, 'preload.js') }
  });
  w.loadFile('index.html');
});
app.on('window-all-closed', () => app.quit());

ipcMain.handle('save', async (e, json) => {
  const r = await dialog.showSaveDialog({ filters, defaultPath: 'animation.flip' });
  if (r.canceled) return false;
  fs.writeFileSync(r.filePath, json);
  return true;
});
ipcMain.handle('open', async () => {
  const r = await dialog.showOpenDialog({ filters, properties: ['openFile'] });
  return r.canceled ? null : fs.readFileSync(r.filePaths[0], 'utf8');
});
ipcMain.handle('auto', (e, json) => { fs.writeFileSync(autoPath(), json); });
ipcMain.handle('loadAuto', () => (fs.existsSync(autoPath()) ? fs.readFileSync(autoPath(), 'utf8') : null));
let ff = null;
ipcMain.handle('mp4Start', async (e, fps) => {
  const r = await dialog.showSaveDialog({ filters: [{ name: 'MP4 video', extensions: ['mp4'] }], defaultPath: 'animation.mp4' });
  if (r.canceled) return false;
  const bin = require('ffmpeg-static').replace('app.asar', 'app.asar.unpacked');
  const args = ['-y', '-framerate', String(fps), '-f', 'image2pipe', '-c:v', 'png', '-i', '-',
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '16', '-r', String(fps), '-movflags', '+faststart', r.filePath];
  const p = spawn(bin, args);
  ff = { p, err: '' };
  p.stderr.on('data', d => { ff.err += d; });
  p.stdin.on('error', () => {});
  ff.done = new Promise(res => { p.on('close', c => res(c)); p.on('error', err => { ff.err += err.message; res(-1); }); });
  return true;
});
ipcMain.handle('mp4Frame', (e, data) => new Promise(res => {
  const ok = ff.p.stdin.write(Buffer.from(data.split(',')[1], 'base64'));
  ok ? res() : ff.p.stdin.once('drain', res);
}));
ipcMain.handle('mp4End', async () => {
  ff.p.stdin.end();
  const code = await ff.done, err = ff.err; ff = null;
  return code === 0 ? '' : (err.slice(-400) || 'ffmpeg failed');
});
ipcMain.handle('exportFiles', async (e, files) => {
  const r = await dialog.showOpenDialog({ properties: ['openDirectory', 'createDirectory'], title: 'Choose export folder' });
  if (r.canceled) return false;
  for (const f of files) fs.writeFileSync(path.join(r.filePaths[0], f.name), Buffer.from(f.data.split(',')[1], 'base64'));
  return true;
});
