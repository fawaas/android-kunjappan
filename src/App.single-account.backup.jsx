import { useEffect, useRef, useState } from "react";
import {
  Upload,
  X,
  Smartphone,
  Download,
  ShieldCheck,
  Check,
} from "lucide-react";
import "./App.css";

const ratios = [
  { label: "Square", value: "1:1", w: 1, h: 1 },
  { label: "Portrait", value: "4:5", w: 4, h: 5 },
  { label: "Photo", value: "3:4", w: 3, h: 4 },
  { label: "Story", value: "9:16", w: 9, h: 16 },
  { label: "Landscape", value: "16:9", w: 16, h: 9 },
];

const API = "http://localhost:3001";

export default function App() {
  const [image, setImage] = useState(null);
  const [fileName, setFileName] = useState("");
  const [ratio, setRatio] = useState("1:1");
  const [background, setBackground] = useState("blur");
  const [blur, setBlur] = useState(22);
  const [color, setColor] = useState("#171717");
  const [format, setFormat] = useState("image/png");

  const [qrImage, setQrImage] = useState(null);
  const [status, setStatus] = useState("Not connected");
  const [connecting, setConnecting] = useState(false);
  const [updatingDP, setUpdatingDP] = useState(false);

  const [notice, setNotice] = useState("");
  const inputRef = useRef(null);

  const selectedRatio = ratios.find((item) => item.value === ratio);
  const aspect = `${selectedRatio.w} / ${selectedRatio.h}`;

  // Upload image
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

  // Remove image
  const removeImage = () => {
    if (image) URL.revokeObjectURL(image);

    setImage(null);
    setFileName("");
    setNotice("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  // Create edited image
  const createEditedBlob = () => {
    return new Promise((resolve, reject) => {
      if (!image) {
        reject(new Error("Please upload an image first."));
        return;
      }

      const img = new Image();

      img.onload = () => {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");

        if (!ctx) {
          reject(new Error("Could not process the image."));
          return;
        }

        const cw = 1080;
        const ch = Math.round(cw * (selectedRatio.h / selectedRatio.w));

        canvas.width = cw;
        canvas.height = ch;

        if (background === "solid") {
          ctx.fillStyle = color;
          ctx.fillRect(0, 0, cw, ch);
        }

        if (background === "blur") {
          const scale = Math.max(cw / img.width, ch / img.height);

          const bgW = img.width * scale;
          const bgH = img.height * scale;

          ctx.save();

          ctx.filter = `blur(${blur * 1.35}px) brightness(0.84) saturate(1.12)`;

          ctx.drawImage(
            img,
            (cw - bgW) / 2 - blur * 2,
            (ch - bgH) / 2 - blur * 2,
            bgW + blur * 4,
            bgH + blur * 4,
          );

          ctx.restore();

          ctx.fillStyle = "rgba(8,34,25,0.14)";
          ctx.fillRect(0, 0, cw, ch);
        }

        if (background === "none" && format === "image/jpeg") {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, cw, ch);
        }

        // Fit the complete original image
        const fit = Math.min(cw / img.width, ch / img.height);

        const fgW = img.width * fit;
        const fgH = img.height * fit;

        ctx.drawImage(img, (cw - fgW) / 2, (ch - fgH) / 2, fgW, fgH);

        canvas.toBlob(
          (blob) => {
            if (!blob) {
              reject(new Error("Image processing failed."));
              return;
            }

            resolve(blob);
          },
          format,
          0.95,
        );
      };

      img.onerror = () => {
        reject(new Error("Unable to load image."));
      };

      img.src = image;
    });
  };

  // Download edited image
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

      setTimeout(() => URL.revokeObjectURL(url), 1000);

      setNotice("Image exported successfully.");
    } catch (error) {
      setNotice(error.message);
    }
  };

  // Start WhatsApp QR connection
  const connectWhatsApp = async () => {
    setConnecting(true);
    setQrImage(null);
    setNotice("");
    setStatus("Starting WhatsApp connection...");

    try {
      const response = await fetch(`${API}/api/whatsapp/connect`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({}),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Connection failed.");
      }

      setStatus(data.message || "Waiting for QR code...");
    } catch (error) {
      setStatus("Connection failed");
      setNotice(error.message);
    } finally {
      setConnecting(false);
    }
  };

  // Update connected WhatsApp profile picture
  const updateWhatsAppDP = async () => {
    if (!image) {
      setNotice("Please upload an image first.");
      return;
    }

    if (status !== "WhatsApp connected") {
      setNotice("Please connect WhatsApp first.");
      return;
    }

    setUpdatingDP(true);
    setNotice("");

    try {
      const blob = await createEditedBlob();

      if (blob.size > 5 * 1024 * 1024) {
        throw new Error("Image is too large. Please use a smaller image.");
      }

      // Convert edited image to base64
      const imageData = await new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = () => {
          resolve(reader.result);
        };

        reader.onerror = () => {
          reject(new Error("Could not read the image."));
        };

        reader.readAsDataURL(blob);
      });

      const response = await fetch(`${API}/api/whatsapp/profile-picture`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          imageData,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Profile picture update failed.");
      }

      setNotice(data.message || "WhatsApp profile picture updated!");
    } catch (error) {
      setNotice(error.message);
    } finally {
      setUpdatingDP(false);
    }
  };

  // Poll WhatsApp status and QR code
  useEffect(() => {
    let active = true;

    const checkStatus = async () => {
      try {
        const response = await fetch(`${API}/api/whatsapp/status`);

        if (!response.ok) return;

        const data = await response.json();

        if (!active) return;

        if (data.connected) {
          setStatus("WhatsApp connected");
          setQrImage(null);
        } else if (data.status === "qr") {
          setStatus("Scan QR code with WhatsApp");
          setQrImage(data.qr || null);
        } else if (data.status === "connecting") {
          setStatus("Connecting to WhatsApp...");
        } else {
          setStatus("Not connected");
          setQrImage(null);
        }
      } catch {
        if (active) {
          setStatus("Backend not running");
          setQrImage(null);
        }
      }
    };

    checkStatus();

    const timer = setInterval(checkStatus, 2000);

    return () => {
      active = false;
      clearInterval(timer);
    };
  }, []);

  return (
    <main className="app">
      {/* Navigation */}
      <nav className="navbar">
        <a className="brand" href="#">
          <span className="brand-mark">K</span>

          <span className="brand-info">
            <span className="brand-name">
              KUNJAPPAN
              <span className="brand-dot">.</span>
            </span>

            <span className="brand-subtitle">
              Android Kunjappan | Tools & Creations
            </span>
          </span>
        </a>

        <span className="nav-label">FULLPP / 001</span>
      </nav>

      <div className="container">
        {/* Hero */}
        <header className="hero">
          <span className="eyebrow">WHATSAPP IMAGE TOOL</span>

          <h1>
            Your photo,
            <br />
            <span>without the crop.</span>
          </h1>

          <p>Fit your entire photo into a profile picture.</p>
        </header>

        {/* Image editor */}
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

          {/* Settings */}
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

            {/* Export button */}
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

        {/* WhatsApp QR connection */}
        <section className="whatsapp-section">
          <div className="whatsapp-heading">
            <div>
              <span className="eyebrow">OPTIONAL</span>

              <h2>Connect WhatsApp</h2>

              <p>Scan the QR code to securely link your WhatsApp account.</p>
            </div>

            <Smartphone size={25} />
          </div>

          <div className="connection-status">
            <span
              className={
                status === "WhatsApp connected" ? "status-online" : "status-dot"
              }
            />

            {status}
          </div>

          {qrImage && status !== "WhatsApp connected" && (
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
                Open WhatsApp on your phone → Linked devices → Link a device →
                Scan this QR code.
              </p>

              <small>Keep this page open while scanning.</small>
            </div>
          )}

          <button
            className="connect-button"
            onClick={connectWhatsApp}
            disabled={connecting || status === "WhatsApp connected"}
          >
            {connecting
              ? "Starting connection..."
              : status === "WhatsApp connected"
                ? "WhatsApp connected"
                : qrImage
                  ? "Waiting for scan..."
                  : "Connect with QR code"}
          </button>

          {/* Update DP button */}
          <button
            className="connect-button"
            onClick={updateWhatsAppDP}
            disabled={!image || updatingDP || status !== "WhatsApp connected"}
          >
            <Smartphone size={17} />

            {updatingDP ? "Updating..." : "Update WhatsApp DP"}
          </button>

          <div className="security-note">
            <ShieldCheck size={16} />
            Your session is separate from your existing bot.
          </div>
        </section>

        {/* Footer */}
        <footer className="footer">
          <div className="footer-brand">
            <strong>ANDROID KUNJAPPAN WHATSAPP BOT</strong>
          </div>

          <a
            className="github-link"
            href="https://github.com/fawaas/"
            target="_blank"
            rel="noreferrer"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.21 3.26.93.1-.72.39-1.21.71-1.49-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.27-2.6 5.22-5.08 5.5.4.35.76 1.02.76 2.06V22c0 .29.2.63.76.53A11.1 11.1 0 0 0 12 .9Z" />
            </svg>
            GitHub
            <span>↗</span>
          </a>

          <span className="copyright">© 2026 Mohd Fawas</span>
        </footer>
      </div>
    </main>
  );
}
