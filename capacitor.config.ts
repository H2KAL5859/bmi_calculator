import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.example.bmicalculator",
  appName: "BMI Calculator",
  webDir: "www",
  android: {
    webContentsDebuggingEnabled: true,
  },
};

export default config;
