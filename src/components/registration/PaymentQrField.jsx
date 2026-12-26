import React, { useEffect, useMemo } from "react";
import { FaCamera, FaQrcode, FaTimes, FaUpload } from "react-icons/fa";
import CameraCaptureControl from "./CameraCaptureControl";

const PaymentQrField = ({ file, onChange, onRemove, inputId = "paymentQr" }) => {
  const previewUrl = useMemo(
    () => (file instanceof File ? URL.createObjectURL(file) : ""),
    [file]
  );

  useEffect(() => {
    if (!previewUrl) return undefined;
    return () => URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  return (
    <div className="space-y-1.5 md:col-span-2">
      <div className="flex justify-between items-center px-1">
        <label className="text-black font-bold text-[9px] uppercase tracking-widest flex items-center gap-1.5">
          <FaQrcode className="text-primary text-xs" />
          Patient Payment QR Code (Optional)
        </label>
        {file && (
          <span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
            ✓ QR Attached
          </span>
        )}
      </div>
      <CameraCaptureControl
        filePrefix="payment_qr"
        onCapture={(capturedFile) =>
          onChange({
            target: { name: "paymentQr", type: "file", files: [capturedFile] },
          })
        }
        renderTrigger={({ openCamera }) => (
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            {previewUrl && (
              <a
                href={previewUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Click to view full QR preview"
                className="w-16 h-16 rounded-lg border border-emerald-300 bg-white p-1 shrink-0 overflow-hidden hover:border-primary transition-colors"
              >
                <img
                  src={previewUrl}
                  alt="Payment QR Preview"
                  className="w-full h-full object-contain"
                />
              </a>
            )}
            <div className="relative flex-1 min-w-0">
              <input
                type="file"
                id={inputId}
                name="paymentQr"
                accept="image/*"
                onChange={onChange}
                className="hidden"
              />
              <label
                htmlFor={inputId}
                className={`flex items-center justify-between p-2.5 px-3 rounded-lg border border-dashed transition-all cursor-pointer h-[46px] select-none ${
                  file
                    ? "bg-emerald-50/50 border-emerald-300 text-emerald-800"
                    : "bg-white border-gray-300 hover:border-primary/50 text-gray-600"
                }`}
              >
                <div className="flex items-center gap-2 overflow-hidden pr-2">
                  <FaUpload
                    className={`text-xs shrink-0 ${
                      file ? "text-emerald-600" : "text-gray-400"
                    }`}
                  />
                  <span className="text-xs truncate font-medium">
                    {file
                      ? `${file.name} (${(file.size / 1024).toFixed(1)} KB)`
                      : "Upload UPI / GPay / PhonePe QR Image (PNG/JPG)"}
                  </span>
                </div>
                {file ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onRemove();
                    }}
                    className="text-red-500 hover:text-red-700 text-xs font-bold shrink-0 ml-1 hover:bg-red-50 p-1 rounded"
                    title="Remove QR image"
                  >
                    <FaTimes />
                  </button>
                ) : (
                  <span className="text-[10px] font-bold uppercase text-primary shrink-0 bg-primary/10 px-2.5 py-1 rounded">
                    Choose QR
                  </span>
                )}
              </label>
            </div>
            <button
              type="button"
              onClick={openCamera}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-primary/25 bg-primary/5 hover:bg-primary hover:text-white text-primary text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer shrink-0 h-[46px]"
              title="Take QR photo using Camera"
            >
              <FaCamera className="text-xs" />
              <span>Camera</span>
            </button>
          </div>
        )}
      />
    </div>
  );
};

export default PaymentQrField;
