const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("boardieNative", {
  minimize: () => ipcRenderer.send("window:minimize"),
  close: () => ipcRenderer.send("window:close"),
  toggleMaximize: () => ipcRenderer.invoke("window:toggle-maximize"),
  capturePage: (callback) => {
    ipcRenderer.invoke("window:capture-page")
      .then((dataUrl) => callback(dataUrl))
      .catch(() => callback(null));
  }
});
