const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld("novaHrLite", {
  appName: "NOVA HR Lite"
});
