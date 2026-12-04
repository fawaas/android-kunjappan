import { useEffect, useRef, useState } from "react";
import {
  Upload,
  X,
  Smartphone,
  Download,
  ShieldCheck,
  Check,
  Plus,
  RefreshCw,
} from "lucide-react";

import "./App.css";
import "./Modern.css";
import Home from "./Home";

const API = import.meta.env.VITE_API_URL || "http://localhost:3001";

const ratios = [
  { label: "Square", value: "1:1", w: 1, h: 1 },
  { label: "Portrait", value: "4:5", w: 4, h: 5 },
  { label: "Photo", value: "3:4", w: 3, h: 4 },
  { label: "Story", value: "9:16", w: 9, h: 16 },
  { label: "Landscape", value: "16:9", w: 16, h: 9 },
];

async function request(path, options = {}) {
  const response = await fetch(`${API}${path}`, {
    ...options,
    credentials: "include",
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.error || data.message || `Request failed (${response.status})`,
    );
  }

  return data;
}

const accountId = (a) => a?.id ?? a?.accountId ?? a?.account_id;

const accountLabel = (a) =>
  a?.accountName ?? a?.account_name ?? a?.name ?? "WhatsApp account";

export default function App() {
  // WEBSITE CLICK SOUND
  useEffect(() => {
    let audioContext;

    const playClickSound = () => {
      const AudioContext = window.AudioContext || window.webkitAudioContext;

      if (!AudioContext) return;

      audioContext ??= new AudioContext();

      const playTone = () => {
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();

        oscillator.type = "sine";

        oscillator.frequency.setValueAtTime(850, audioContext.currentTime);

        oscillator.frequency.exponentialRampToValueAtTime(
          520,
          audioContext.currentTime + 0.045,
        );

        gain.gain.setValueAtTime(0.035, audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(
          0.001,
          audioContext.currentTime + 0.06,
        );

        oscillator.connect(gain);
        gain.connect(audioContext.destination);

        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.06);
      };

      if (audioContext.state === "suspended") {
        audioContext.resume().then(playTone);
      } else {
        playTone();
      }
    };

    const handleClick = (event) => {
      if (event.target.closest("button, a, article, [role='button']")) {
        playClickSound();
      }
    };

    document.addEventListener("click", handleClick, true);

    return () => {
      document.removeEventListener("click", handleClick, true);
      audioContext?.close();
    };
  }, []);

  const [activeView, setActiveView] = useState("home");

  const [image, setImage] = useState(null);
  const [fileName, setFileName] = useState("");
  const [ratio, setRatio] = useState("1:1");
  const [background, setBackground] = useState("blur");
  const [blur, setBlur] = useState(22);
  const [color, setColor] = useState("#171717");
  const [format, setFormat] = useState("image/png");

  const [accounts, setAccounts] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [newAccountName, setNewAccountName] = useState("");
  const [sessionReady, setSessionReady] = useState(false);
  const [status, setStatus] = useState("Loading visitor session...");
  const [qrImage, setQrImage] = useState(null);

  const [connecting, setConnecting] = useState(false);
  const [restarting, setRestarting] = useState(false);
  const [adding, setAdding] = useState(false);
  const [updatingDP, setUpdatingDP] = useState(false);
  const [notice, setNotice] = useState("");

  const inputRef = useRef(null);

  const selectedRatio = ratios.find((r) => r.value === ratio) || ratios[0];

  const aspect = `${selectedRatio.w} / ${selectedRatio.h}`;
  const connected = status === "WhatsApp connected";

  // IMAGE HANDLING

  const handleImage = (file) => {
    if (!file || !file.type.startsWith("image/")) {
      setNotice("Please select a valid image.");
      return;
    }

    const url = URL.createObjectURL(file);

    setImage((old) => {
      if (old) URL.revokeObjectURL(old);
      return url;
    });

    setFileName(file.name);
    setNotice("");
  };

  const removeImage = () => {
    if (image) URL.revokeObjectURL(image);

    setImage(null);
    setFileName("");
    setNotice("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  useEffect(
    () => () => {
      if (image) URL.revokeObjectURL(image);
    },
    [image],
  );

  // IMAGE PROCESSING

  const createEditedBlob = () =>
    new Promise((resolve, reject) => {
      if (!image) {
        return reject(new Error("Please upload an image first."));
      }

      const img = new Image();

      img.onload = () => {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");

        if (!ctx) {
          return reject(new Error("Could not process the image."));
        }

        const cw = 1080;
        const ch = Math.round((cw * selectedRatio.h) / selectedRatio.w);

        canvas.width = cw;
        canvas.height = ch;

        if (background === "solid") {
          ctx.fillStyle = color;
          ctx.fillRect(0, 0, cw, ch);
        } else if (background === "blur") {
          const scale = Math.max(cw / img.width, ch / img.height);

          const bw = img.width * scale;
          const bh = img.height * scale;

          ctx.save();

          ctx.filter = `blur(${blur * 1.35}px) brightness(0.84) saturate(1.12)`;

          ctx.drawImage(
            img,
            (cw - bw) / 2 - blur * 2,
            (ch - bh) / 2 - blur * 2,
            bw + blur * 4,
            bh + blur * 4,
          );

          ctx.restore();

          ctx.fillStyle = "rgba(8,34,25,0.14)";
          ctx.fillRect(0, 0, cw, ch);
        } else if (format === "image/jpeg") {
          ctx.fillStyle = "#fff";
          ctx.fillRect(0, 0, cw, ch);
        }

        const fit = Math.min(cw / img.width, ch / img.height);

        const fw = img.width * fit;
        const fh = img.height * fit;

        ctx.drawImage(img, (cw - fw) / 2, (ch - fh) / 2, fw, fh);

        canvas.toBlob(
          (blob) =>
            blob
              ? resolve(blob)
              : reject(new Error("Image processing failed.")),
          format,
          0.95,
        );
      };

      img.onerror = () => reject(new Error("Unable to load the image."));

      img.src = image;
    });

  // EXPORT IMAGE

  const exportImage = async () => {
    try {
      const blob = await createEditedBlob();
      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");

      link.href = url;
      link.download = `kunjappan-fullpp.${
        format === "image/png" ? "png" : "jpg"
      }`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.setTimeout(() => URL.revokeObjectURL(url), 1000);

      setNotice("Image exported successfully.");
    } catch (error) {
      setNotice(error.message);
    }
  };

  // WHATSAPP ACCOUNTS

  const loadAccounts = async () => {
    const data = await request("/api/visitor/accounts");

    const list = Array.isArray(data.accounts) ? data.accounts : [];

    setAccounts(list);

    setSelectedId((current) =>
      current && list.some((a) => String(accountId(a)) === String(current))
        ? current
        : list.length
          ? String(accountId(list[0]))
          : "",
    );

    return list;
  };

  // CREATE VISITOR SESSION

  useEffect(() => {
    let alive = true;

    (async () => {
      try {
        await request("/api/visitor/session", {
          method: "POST",
        });

        const data = await request("/api/visitor/accounts");

        if (!alive) return;

        const list = Array.isArray(data.accounts) ? data.accounts : [];

        setAccounts(list);

        setSelectedId(list.length ? String(accountId(list[0])) : "");

        setSessionReady(true);

        setStatus(
          list.length ? "Choose an account" : "Add an account to begin",
        );
      } catch (error) {
        if (alive) {
          setStatus("Backend not available");
          setNotice(error.message);
        }
      }
    })();

    return () => {
      alive = false;
    };
  }, []);

  // CHECK WHATSAPP CONNECTION

  useEffect(() => {
    if (!sessionReady || !selectedId) {
      return undefined;
    }

    let alive = true;

    const check = async () => {
      try {
        const data = await request(
          `/api/visitor/accounts/${encodeURIComponent(selectedId)}/status`,
        );

        if (!alive) return;

        if (data.connected) {
          setStatus("WhatsApp connected");
          setQrImage(null);
        } else if (data.status === "qr" && data.qr) {
          setStatus("Scan QR code with WhatsApp");
          setQrImage(data.qr);
        } else if (data.status === "connecting") {
          setStatus("Connecting to WhatsApp...");
          setQrImage(null);
        } else {
          setStatus("Not connected");
          setQrImage(null);
        }
      } catch {
        if (alive) {
          setStatus("Unable to read account status");
          setQrImage(null);
        }
      }
    };

    check();

    const timer = window.setInterval(check, 2000);

    return () => {
      alive = false;
      window.clearInterval(timer);
    };
  }, [sessionReady, selectedId, accounts.length]);

  // ADD ACCOUNT

  const addAccount = async (event) => {
    event.preventDefault();

    const name = newAccountName.trim();

    if (!name) {
      setNotice("Enter a name for this WhatsApp account.");
      return;
    }

    setAdding(true);
    setNotice("");

    try {
      const data = await request("/api/visitor/accounts", {
        method: "POST",
        body: JSON.stringify({ accountName: name }),
      });

      const list = await loadAccounts();
      const createdId = accountId(data.account);

      if (createdId) {
        setSelectedId(String(createdId));
      } else if (list.length) {
        setSelectedId(String(accountId(list[list.length - 1])));
      }

      setNewAccountName("");

      setStatus("Account added. Connect to get its QR code.");
    } catch (error) {
      setNotice(error.message);
    } finally {
      setAdding(false);
    }
  };

  // CONNECT WHATSAPP

  const connectWhatsApp = async () => {
    if (!selectedId) {
      setNotice("Add or select an account first.");
      return;
    }

    setConnecting(true);
    setQrImage(null);
    setNotice("");
    setStatus("Starting WhatsApp connection...");

    try {
      await request(
        `/api/visitor/accounts/${encodeURIComponent(selectedId)}/connect`,
        { method: "POST" },
      );

      setStatus("Waiting for QR code...");
    } catch (error) {
      setStatus("Connection failed");
      setNotice(error.message);
    } finally {
      setConnecting(false);
    }
  };

  // RESTART WHATSAPP

  const restartWhatsApp = async () => {
    if (!selectedId) return;

    setRestarting(true);
    setQrImage(null);
    setNotice("");
    setStatus("Restarting connection...");

    try {
      await request(
        `/api/visitor/accounts/${encodeURIComponent(selectedId)}/restart`,
        { method: "POST" },
      );

      setStatus("Waiting for QR code...");
    } catch (error) {
      setStatus("Restart failed");
      setNotice(error.message);
    } finally {
      setRestarting(false);
    }
  };

  // UPDATE WHATSAPP PROFILE PICTURE

  const updateWhatsAppDP = async () => {
    if (!image) {
      setNotice("Please upload an image first.");
      return;
    }

    if (!connected || !selectedId) {
      setNotice("Connect the selected WhatsApp account first.");
      return;
    }

    setUpdatingDP(true);
    setNotice("");

    try {
      const blob = await createEditedBlob();

      if (blob.size > 5 * 1024 * 1024) {
        throw new Error("Image is too large. Please use a smaller image.");
      }

      const imageData = await new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = () => resolve(reader.result);

        reader.onerror = () => reject(new Error("Could not read the image."));

        reader.readAsDataURL(blob);
      });

      const data = await request(
        `/api/visitor/accounts/${encodeURIComponent(selectedId)}/profile-picture`,
        {
          method: "POST",
          body: JSON.stringify({ imageData }),
        },
      );

      setNotice(data.message || "WhatsApp profile picture updated!");
    } catch (error) {
      setNotice(error.message);
    } finally {
      setUpdatingDP(false);
    }
  };

  // HOMEPAGE

  if (activeView === "home") {
    return (
      <Home
        onSelectService={(service) => {
          if (service === "dp") setActiveView("dp");
          if (service === "bot") setActiveView("bot");
        }}
      />
    );
  }

  // SERVICE SCREENS

  return (
    <main
      className={`app ${activeView === "dp" ? "dp-studio-screen" : "bot-screen"}`}
    >
      <nav className="navbar">
        <div className="nav-actions">
          <button
            type="button"
            className="nav-home-button"
            onClick={() => {
              setActiveView("home");
              setNotice("");
            }}
          >
            <span className="home-arrow">←</span>
            <span>HOME</span>
          </button>
        </div>
      </nav>

      <div className="container">
        {/* DP STUDIO SCREEN */}

        {activeView === "dp" && (
          <>
            <header className="hero">
              <span className="eyebrow">WHATSAPP IMAGE TOOL</span>

              <h1>
                Your photo,
                <br />
                <span>without the crop.</span>
              </h1>

              <p>Fit your entire photo into a profile picture.</p>
            </header>

            <section className="editor-layout">
              <div className="preview-panel">
                <div className="panel-heading">
                  <span>PREVIEW</span>
                  <span>{ratio}</span>
                </div>

                <div
                  className="preview-area"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    handleImage(e.dataTransfer.files[0]);
                  }}
                >
                  {image ? (
                    <div
                      className="image-canvas"
                      style={{
                        aspectRatio: aspect,
                        background:
                          background === "solid"
                            ? color
                            : background === "none"
                              ? "transparent"
                              : "#171717",
                      }}
                    >
                      {background === "blur" && (
                        <>
                          <img
                            className="canvas-background"
                            src={image}
                            alt=""
                            style={{
                              filter: `blur(${blur}px)`,
                              transform: "scale(1.2)",
                            }}
                          />

                          <div
                            className="canvas-tint"
                            style={{
                              background:
                                "linear-gradient(135deg, rgba(8,34,25,0.08), rgba(8,34,25,0.18))",
                            }}
                          />
                        </>
                      )}

                      <img
                        className="canvas-foreground"
                        src={image}
                        alt="Full image preview"
                      />
                    </div>
                  ) : (
                    <button
                      className="upload-prompt"
                      onClick={() => inputRef.current?.click()}
                    >
                      <Upload size={25} />
                      <strong>Choose your image</strong>
                      <span>or drag and drop it here</span>
                      <small>JPG · PNG · WEBP</small>
                    </button>
                  )}

                  <input
                    ref={inputRef}
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={(e) => handleImage(e.target.files[0])}
                  />
                </div>

                {image && (
                  <div className="file-row">
                    <span>{fileName}</span>

                    <button onClick={removeImage} aria-label="Remove image">
                      <X size={16} />
                    </button>
                  </div>
                )}
              </div>

              <aside className="settings-panel">
                <div className="panel-heading">
                  <span>IMAGE SETTINGS</span>
                </div>

                <div className="setting">
                  <label>Aspect ratio</label>

                  <div className="ratio-options">
                    {ratios.map((item) => (
                      <button
                        key={item.value}
                        className={ratio === item.value ? "selected" : ""}
                        onClick={() => setRatio(item.value)}
                      >
                        <span>{item.value}</span>
                        <small>{item.label}</small>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="setting">
                  <label>Background</label>

                  <div className="background-options">
                    {[
                      ["blur", "Blur"],
                      ["solid", "Solid"],
                      ["none", "None"],
                    ].map(([value, label]) => (
                      <button
                        key={value}
                        className={background === value ? "selected" : ""}
                        onClick={() => setBackground(value)}
                      >
                        {background === value && <Check size={13} />}
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                {background === "blur" && (
                  <div className="setting">
                    <label>
                      Blur intensity <span>{blur}</span>
                    </label>

                    <input
                      className="range"
                      type="range"
                      min="0"
                      max="60"
                      value={blur}
                      onChange={(e) => setBlur(Number(e.target.value))}
                    />
                  </div>
                )}

                {background === "solid" && (
                  <div className="setting color-setting">
                    <label>Background colour</label>

                    <input
                      type="color"
                      value={color}
                      onChange={(e) => setColor(e.target.value)}
                    />

                    <span>{color.toUpperCase()}</span>
                  </div>
                )}

                <div className="setting">
                  <label>Export format</label>

                  <select
                    value={format}
                    onChange={(e) => setFormat(e.target.value)}
                  >
                    <option value="image/png">PNG</option>
                    <option value="image/jpeg">JPG</option>
                  </select>
                </div>

                <button
                  className="export-button"
                  disabled={!image}
                  onClick={exportImage}
                >
                  <Download size={17} />
                  Export image
                </button>

                {notice && <p className="notice-text">{notice}</p>}
              </aside>
            </section>

            {/* DP STUDIO WHATSAPP CONNECTION */}

            <section className="whatsapp-section whatsapp-panel dp-whatsapp-panel">
              <div className="whatsapp-heading">
                <div>
                  <span className="eyebrow">PROFILE PICTURE CONNECTION</span>
                  <h2>Connect WhatsApp</h2>
                  <p>
                    Select an existing account or connect it here to update your
                    profile picture.
                  </p>
                </div>

                <Smartphone size={25} />
              </div>

              <div className="account-controls">
                <label htmlFor="dp-account-select">WHATSAPP ACCOUNT</label>

                <div className="account-row">
                  <select
                    id="dp-account-select"
                    value={selectedId}
                    disabled={!accounts.length}
                    onChange={(e) => {
                      setSelectedId(e.target.value);
                      setQrImage(null);
                      setNotice("");
                    }}
                  >
                    {!accounts.length && (
                      <option value="">No accounts yet</option>
                    )}

                    {accounts.map((a) => (
                      <option key={accountId(a)} value={String(accountId(a))}>
                        {accountLabel(a)}
                      </option>
                    ))}
                  </select>

                  <span className="account-count">{accounts.length} / 5</span>
                </div>

                {/* ADD ACCOUNT */}

                <form className="add-account-form" onSubmit={addAccount}>
                  <input
                    value={newAccountName}
                    onChange={(e) => setNewAccountName(e.target.value)}
                    placeholder="Name this account (e.g. Personal)"
                    maxLength={40}
                    aria-label="New account name"
                  />

                  <button
                    className="add-account-button"
                    type="submit"
                    disabled={!sessionReady || adding || accounts.length >= 5}
                  >
                    <Plus size={16} />
                    {adding ? "Adding..." : "Add account"}
                  </button>
                </form>
              </div>

              <div className="connection-status">
                <span className={connected ? "status-online" : "status-dot"} />
                {status}
              </div>

              {qrImage && !connected && (
                <div className="qr-container">
                  <span className="qr-label">SCAN TO CONNECT</span>

                  <div className="qr-image-wrapper">
                    <img
                      className="qr-image"
                      src={qrImage}
                      alt="WhatsApp connection QR code"
                    />
                  </div>

                  <p>
                    Open WhatsApp on your phone → Linked devices → Link a device
                    → Scan this QR code.
                  </p>

                  <small>Keep this page open while scanning.</small>
                </div>
              )}

              <div className="account-actions">
                <button
                  className="connect-button"
                  onClick={connectWhatsApp}
                  disabled={!selectedId || connecting || connected}
                >
                  {connecting
                    ? "Starting connection..."
                    : connected
                      ? "WhatsApp connected"
                      : qrImage
                        ? "Waiting for scan..."
                        : "Connect with QR code"}
                </button>

                <button
                  className="connect-button restart-button"
                  onClick={restartWhatsApp}
                  disabled={!selectedId || restarting}
                >
                  <RefreshCw size={16} />
                  {restarting ? "Restarting..." : "Restart connection"}
                </button>
              </div>

              <button
                className="connect-button update-button"
                onClick={updateWhatsAppDP}
                disabled={!image || updatingDP || !connected}
              >
                <Smartphone size={17} />
                {updatingDP ? "Updating..." : "Update WhatsApp DP"}
              </button>

              {notice && <p className="notice-text">{notice}</p>}
            </section>
          </>
        )}

        {/* WHATSAPP BOT SCREEN */}

        {activeView === "bot" && (
          <>
            <header className="bot-hero">
              <div className="bot-hero-kicker">
                02 / THE CONNECTION ROOM <span>LIVE SYSTEM</span>
              </div>

              <h1>
                Bring your
                <br />
                <em>chats</em> to life
                <span className="bot-hero-period">.</span>
              </h1>

              <div className="bot-hero-bottom">
                <p>
                  Your number. Your space. Your own little corner of WhatsApp.
                </p>

                <span className="bot-hero-stamp">
                  LINK
                  <br />
                  YOUR
                  <br />
                  WORLD ↗
                </span>
              </div>

              <div className="bot-hero-doodle" aria-hidden="true">
                <span>♡</span>
                <span>↗</span>
                <span>✳</span>
                <span>•••</span>
              </div>
            </header>

            <section className="whatsapp-section whatsapp-panel bot-lab-panel">
              <div className="whatsapp-heading">
                <div>
                  <span className="eyebrow">OPTIONAL · MULTI-ACCOUNT</span>

                  <h2>Connect WhatsApp</h2>

                  <p>
                    Manage up to five separate WhatsApp accounts from this page.
                  </p>
                </div>

                <Smartphone size={25} />
              </div>

              <div className="account-controls">
                <label htmlFor="account-select">WHATSAPP ACCOUNT</label>

                <div className="account-row">
                  <select
                    id="account-select"
                    value={selectedId}
                    disabled={!accounts.length}
                    onChange={(e) => {
                      setSelectedId(e.target.value);
                      setQrImage(null);
                      setNotice("");
                    }}
                  >
                    {!accounts.length && (
                      <option value="">No accounts yet</option>
                    )}

                    {accounts.map((a) => (
                      <option key={accountId(a)} value={String(accountId(a))}>
                        {accountLabel(a)}
                      </option>
                    ))}
                  </select>

                  <span className="account-count">{accounts.length} / 5</span>
                </div>

                <form className="add-account-form" onSubmit={addAccount}>
                  <input
                    value={newAccountName}
                    onChange={(e) => setNewAccountName(e.target.value)}
                    placeholder="Name this account (e.g. Personal)"
                    maxLength={40}
                    aria-label="New account name"
                  />

                  <button
                    className="add-account-button"
                    type="submit"
                    disabled={!sessionReady || adding || accounts.length >= 5}
                  >
                    <Plus size={16} />
                    {adding ? "Adding..." : "Add account"}
                  </button>
                </form>
              </div>

              <div className="connection-status">
                <span className={connected ? "status-online" : "status-dot"} />
                {status}
              </div>

              {qrImage && !connected && (
                <div className="qr-container">
                  <span className="qr-label">SCAN TO CONNECT</span>

                  <div className="qr-image-wrapper">
                    <img
                      className="qr-image"
                      src={qrImage}
                      alt="WhatsApp connection QR code"
                    />
                  </div>

                  <p>
                    Open WhatsApp on your phone → Linked devices → Link a device
                    → Scan this QR code.
                  </p>

                  <small>Keep this page open while scanning.</small>
                </div>
              )}

              <div className="account-actions">
                <button
                  className="connect-button"
                  onClick={connectWhatsApp}
                  disabled={!selectedId || connecting || connected}
                >
                  {connecting
                    ? "Starting connection..."
                    : connected
                      ? "WhatsApp connected"
                      : qrImage
                        ? "Waiting for scan..."
                        : "Connect with QR code"}
                </button>

                <button
                  className="connect-button restart-button"
                  onClick={restartWhatsApp}
                  disabled={!selectedId || restarting}
                >
                  <RefreshCw size={16} />
                  {restarting ? "Restarting..." : "Restart connection"}
                </button>
              </div>

              <div className="security-note">
                <ShieldCheck size={16} />
                Each visitor's accounts and sessions are kept separate.
              </div>
            </section>
          </>
        )}

        <footer className="footer">
          <div className="footer-ticker">
            <div className="footer-ticker-track">
              {[0, 1].map((item) => (
                <div
                  className="footer-ticker-group"
                  key={item}
                  aria-hidden={item === 1}
                >
                  <img
                    src="/kunjappan-mascot.png"
                    alt="Android Kunjappan mascot"
                    className="footer-mascot"
                  />
                  <span>ANDROID KUNJAPPAN WHATSAPP BOT</span>
                  <span className="ticker-dot">✳</span>
                  <span>YOUR LITTLE WHATSAPP SIDEKICK</span>
                  <span className="ticker-dot">✳</span>
                </div>
              ))}
            </div>
          </div>

          <div className="footer-bottom">
            <a
              className="github-link"
              href="https://github.com/fawaas/"
              target="_blank"
              rel="noreferrer"
            >
              GitHub <span>↗</span>
            </a>

            <span className="copyright">© 2026 MOHD FAWAS</span>
          </div>
        </footer>
      </div>
    </main>
  );
}
