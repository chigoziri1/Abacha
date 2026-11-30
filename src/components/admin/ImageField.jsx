import { useRef, useState } from "react";
import Icon from "../Icon";
import { optimizeImageFile } from "../../lib/optimizeImage";
import { isSupabaseConfigured, uploadMenuImage } from "../../lib/supabase";

export default function ImageField({
  label = "Photo",
  value,
  onChange,
  hint = "Upload a JPG, PNG or WebP. Photos are resized automatically.",
}) {
  const fileInput = useRef(null);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const busy = Boolean(status);
  const isUpload = Boolean(value && value.startsWith("data:"));
  const isHosted = Boolean(value && !isUpload);

  async function handleFile(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setError("");
    setStatus("Optimising…");

    try {
      const dataUrl = await optimizeImageFile(file);

      if (isSupabaseConfigured) {
        setStatus("Uploading…");
        const publicUrl = await uploadMenuImage(dataUrl);
        onChange(publicUrl);
      } else {
        onChange(dataUrl);
      }
    } catch (fileError) {
      setError(fileError.message);
    } finally {
      setStatus("");
    }
  }

  return (
    <div className="admin-field admin-image-field">
      <span>{label}</span>

      <div className="admin-image-row">
        <div className="admin-image-preview">
          {value ? (
            <img src={value} alt="" />
          ) : (
            <span>
              <Icon name="plus" size={20} />
              No photo
            </span>
          )}
        </div>

        <div className="admin-image-controls">
          <div className="admin-image-buttons">
            <button
              type="button"
              className="admin-soft-btn"
              onClick={() => fileInput.current?.click()}
              disabled={busy}
            >
              {busy ? status : "Upload photo"}
            </button>

            {value && (
              <button
                type="button"
                className="admin-text-danger"
                onClick={() => onChange("")}
                disabled={busy}
              >
                Remove
              </button>
            )}
          </div>

          <input
            ref={fileInput}
            type="file"
            accept="image/*"
            className="admin-file-input"
            onChange={handleFile}
          />

          <input
            type="url"
            value={isUpload ? "" : value}
            onChange={(event) => onChange(event.target.value)}
            placeholder="Or paste an image URL"
          />

          <small>
            {isSupabaseConfigured
              ? "Uploads go to Supabase Storage and appear on every device."
              : isHosted
                ? hint
                : "Photo stays in this browser until Supabase is connected."}
          </small>

          {error && <span className="admin-form-error">{error}</span>}
        </div>
      </div>
    </div>
  );
}
