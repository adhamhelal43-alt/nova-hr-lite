const path = require("node:path");
const { app, BrowserWindow, shell } = require("electron");

const appName = "NOVA HR Lite";
const devDashboardUrl = process.env.NOVA_HR_DESKTOP_DEV_URL || "http://localhost:3000";

function isLocalUrl(url) {
  return /localhost|127\.0\.0\.1|0\.0\.0\.0/i.test(url);
}

function getDashboardUrl() {
  const configuredUrl = (process.env.NOVA_HR_DASHBOARD_URL || "").trim();

  if (!app.isPackaged) {
    return configuredUrl || devDashboardUrl;
  }

  if (!configuredUrl || isLocalUrl(configuredUrl)) {
    return "";
  }

  return configuredUrl;
}

function createWindow() {
  app.setName(appName);
  app.setAppUserModelId("com.novahrlite.desktop");

  const mainWindow = new BrowserWindow({
    width: 1280,
    height: 840,
    minWidth: 1024,
    minHeight: 720,
    title: appName,
    backgroundColor: "#F5F7FB",
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      preload: path.join(__dirname, "preload.js"),
      sandbox: true
    }
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: "deny" };
  });

  const dashboardUrl = getDashboardUrl();
  if (dashboardUrl) {
    void mainWindow.loadURL(dashboardUrl);
    return;
  }

  void mainWindow.loadFile(path.join(__dirname, "renderer", "missing-config.html"));
}

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
