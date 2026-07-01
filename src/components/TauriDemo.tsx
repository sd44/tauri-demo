import { useState, type FormEvent } from "react";
import { invoke } from "@tauri-apps/api/core";
import {
  echo as echoFromOhosDemo,
  getPlatformInfo as getOhosDemoPlatformInfo,
  type OhosDemoPlatformInfo,
} from "../../src-tauri/tauri-plugin-ohos-demo/guest-js";
import viteLogo from "/vite.svg";
import tauriLogo from "/tauri.svg";
import reactLogo from "../assets/react.svg";

export default function TauriDemo() {
  const [greetMsg, setGreetMsg] = useState("");
  const [name, setName] = useState("");
  const [pluginMessage, setPluginMessage] = useState("hello from React");
  const [pluginEcho, setPluginEcho] = useState("");
  const [pluginInfo, setPluginInfo] = useState<OhosDemoPlatformInfo | null>(
    null,
  );

  async function greet(e: FormEvent) {
    e.preventDefault();
    setGreetMsg(await invoke("greet", { name }));
  }

  async function loadPluginInfo() {
    setPluginInfo(await getOhosDemoPlatformInfo());
  }

  async function runPluginEcho(e: FormEvent) {
    e.preventDefault();
    setPluginEcho(await echoFromOhosDemo(pluginMessage));
  }

  return (
    <div className="demo-page demo-center">
      <div className="demo-panel w-full max-w-xl text-center">
        <h1 className="demo-title mb-4">Welcome to Tauri + React</h1>

        <div className="mb-6 flex items-center justify-center gap-3">
          <a href="https://vite.dev" target="_blank" rel="noopener noreferrer">
            <img
              src={viteLogo}
              className="h-16 p-3 transition-all duration-700 hover:drop-shadow-[0_0_2em_#747bff]"
              alt="Vite logo"
            />
          </a>
          <a href="https://tauri.app" target="_blank" rel="noopener noreferrer">
            <img
              src={tauriLogo}
              className="h-16 p-3 transition-all duration-700 hover:drop-shadow-[0_0_2em_#24c8db]"
              alt="Tauri logo"
            />
          </a>
          <a href="https://react.dev" target="_blank" rel="noopener noreferrer">
            <img
              src={reactLogo}
              className="h-16 p-3 transition-all duration-700 hover:drop-shadow-[0_0_2em_#61dafb]"
              alt="React logo"
            />
          </a>
        </div>

        <p className="demo-muted mb-6 text-sm">
          Click on the Tauri, Vite, and React logos to learn more.
        </p>

        {/* Greet section */}
        <form className="mb-4 flex justify-center gap-2" onSubmit={greet}>
          <input
            className="demo-input demo-input-fit"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter a name..."
          />
          <button type="submit" className="demo-button">
            Greet
          </button>
        </form>
        {greetMsg && <p className="text-sm">{greetMsg}</p>}

        {/* OHOS Plugin section */}
        <div className="mt-8 border-t border-[var(--line)] pt-6">
          <h2 className="demo-section-title mb-3">OHOS Plugin Example</h2>

          <div className="mb-3">
            <button
              type="button"
              className="demo-button-secondary demo-button"
              onClick={loadPluginInfo}
            >
              Load plugin info
            </button>
          </div>
          {pluginInfo && (
            <div className="demo-pill mb-4 mx-auto w-fit">
              {pluginInfo.platform} / {pluginInfo.runtime} / NativeAbility:{" "}
              {pluginInfo.usesNativeAbility ? "yes" : "no"}
            </div>
          )}

          <form
            className="flex justify-center gap-2"
            onSubmit={runPluginEcho}
          >
            <input
              className="demo-input demo-input-fit"
              value={pluginMessage}
              onChange={(e) => setPluginMessage(e.target.value)}
              placeholder="Plugin message..."
            />
            <button type="submit" className="demo-button">
              Plugin echo
            </button>
          </form>
          {pluginEcho && <p className="mt-3 text-sm">{pluginEcho}</p>}
        </div>
      </div>
    </div>
  );
}
