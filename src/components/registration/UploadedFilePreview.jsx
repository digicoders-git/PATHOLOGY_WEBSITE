import React, { useEffect, useMemo } from "react";
import { FaExternalLinkAlt, FaFilePdf, FaImage, FaTimes } from "react-icons/fa";

const isImageFile = (file) => {
  if (!(file instanceof File)) return false;
  if (file.type && file.type.startsWith("image/")) return true;
  return /\.(png|jpe?g|webp|gif|bmp|svg)$/i.test(file.name || "");
};

const isPdfFile = (file) => {
  if (!(file instanceof File)) return false;
  if (file.type === "application/pdf") return true;
  return /\.pdf$/i.test(file.name || "");
};

const UploadedFilePreview = ({
  file,
  onRemove,
  compact = false,
  className = "",
}) => {
  const isImage = isImageFile(file);
  const isPdf = isPdfFile(file);

  const previewUrl = useMemo(() => {
    if (!(file instanceof File)) return "";
    return URL.createObjectURL(file);
  }, [file]);

  useEffect(() => {
    if (!previewUrl) return undefined;
    return () => URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  if (!(file instanceof File)) return null;

  return (
    <div
      className={`rounded-lg border border-emerald-200 bg-emerald-50/50 p-2.5 space-y-2 ${className}`}
    >
      {isImage && previewUrl && (
        <a
          href={previewUrl}
          target="_blank"
          rel="noopener noreferrer"
          title="Click to view full preview"
          className={`block w-full overflow-hidden rounded-md border border-emerald-200/80 bg-white ${
            compact ? "h-28" : "h-36"
          }`}
        >
          <img
            src={previewUrl}
            alt={file.name || "Uploaded preview"}
            className="w-full h-full object-contain"
          />
        </a>
      )}

      {isPdf && previewUrl && (
        <a
          href={previewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-2 px-3 py-2 rounded-md border border-red-200 bg-white hover:bg-red-50/40 transition-colors"
        >
          <div className="flex items-center gap-2 min-w-0">
            <FaFilePdf className="text-red-500 text-base shrink-0" />
            <span className="text-[11px] font-bold text-gray-800 truncate">
              PDF Document Ready
            </span>
          </div>
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-primary shrink-0">
            Preview <FaExternalLinkAlt className="text-[9px]" />
          </span>
        </a>
      )}

      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          {!isImage && !isPdf && (
            <FaImage className="text-emerald-600 text-xs shrink-0" />
          )}
          <div className="min-w-0">
            <p className="text-xs font-bold text-gray-800 truncate">
              {file.name}
            </p>
            <p className="text-[10px] text-gray-500">
              {(file.size / 1024).toFixed(1)} KB
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {previewUrl && (
            <a
              href={previewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2 py-1 rounded bg-white border border-gray-200 hover:border-primary/40 text-primary text-[10px] font-bold transition-colors"
              title="Open full preview"
            >
              View <FaExternalLinkAlt className="text-[8px]" />
            </a>
          )}
          {onRemove && (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onRemove();
              }}
              className="p-1.5 hover:bg-red-100 rounded text-red-500 transition-colors cursor-pointer"
              title="Remove file"
            >
              <FaTimes size={12} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default UploadedFilePreview;
