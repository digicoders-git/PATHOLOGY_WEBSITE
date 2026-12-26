import React, { useCallback, useEffect, useRef, useState } from "react";
import { FaCamera, FaCheck, FaRedo, FaTimes } from "react-icons/fa";

const VIRTUAL_CAMERA_PATTERN =
  /droidcam|iriun|obs|virtual|epoccam|manycam|snap camera|camo/i;

const isMobileBrowser = () =>
  typeof navigator !== "undefined" &&
  /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  );

const CameraCaptureControl = ({
  onCapture,
  filePrefix = "document",
  label = "Camera",
  className = "",
  renderTrigger,
}) => {
  const nativeCameraInputRef = useRef(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const [isOpen, setIsOpen] = useState(false);
  const [cameraError, setCameraError] = useState("");
  const [capturedDataUrl, setCapturedDataUrl] = useState("");
  const [capturedFile, setCapturedFile] = useState(null);
  const [isStarting, setIsStarting] = useState(false);
  const [streamReady, setStreamReady] = useState(0);
  const [videoDevices, setVideoDevices] = useState([]);
  const [selectedDeviceId, setSelectedDeviceId] = useState("");

  const stopCameraStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      stopCameraStream();
    };
  }, [stopCameraStream]);

  // Bind MediaStream once <video> is mounted in DOM
  useEffect(() => {
    const video = videoRef.current;
    const stream = streamRef.current;
    if (!isOpen || capturedDataUrl || !video || !stream) return;

    if (video.srcObject !== stream) {
      video.srcObject = stream;
    }
    video.play().catch(() => {});
  }, [isOpen, capturedDataUrl, streamReady]);

  const startWebcam = useCallback(
    async (requestedDeviceId = "") => {
      stopCameraStream();
      setCameraError("");
      setCapturedDataUrl("");
      setCapturedFile(null);
      setIsStarting(true);

      if (!navigator?.mediaDevices?.getUserMedia) {
        setIsStarting(false);
        setCameraError(
          "Camera access is not supported in this browser or requires HTTPS."
        );
        return;
      }

      try {
        const videoConstraint = requestedDeviceId
          ? {
              deviceId: { exact: requestedDeviceId },
              width: { ideal: 1280 },
              height: { ideal: 720 },
            }
          : {
              facingMode: { ideal: "environment" },
              width: { ideal: 1280 },
              height: { ideal: 720 },
            };

        let stream = await navigator.mediaDevices.getUserMedia({
          video: videoConstraint,
          audio: false,
        });

        let activeDeviceId =
          stream.getVideoTracks()[0]?.getSettings?.().deviceId || "";
        const activeLabel = stream.getVideoTracks()[0]?.label || "";

        if (navigator.mediaDevices.enumerateDevices) {
          const allDevices = await navigator.mediaDevices.enumerateDevices();
          const cams = allDevices.filter((d) => d.kind === "videoinput");
          setVideoDevices(cams);

          // On desktop, Chrome often picks virtual cameras (e.g. DroidCam) first.
          // Auto-switch to a physical webcam when no specific camera was chosen.
          if (!requestedDeviceId && cams.length > 1 && VIRTUAL_CAMERA_PATTERN.test(activeLabel)) {
            const physicalCam = cams.find(
              (d) => d.label && !VIRTUAL_CAMERA_PATTERN.test(d.label)
            );
            if (physicalCam && physicalCam.deviceId !== activeDeviceId) {
              stream.getTracks().forEach((t) => t.stop());
              stream = await navigator.mediaDevices.getUserMedia({
                video: {
                  deviceId: { exact: physicalCam.deviceId },
                  width: { ideal: 1280 },
                  height: { ideal: 720 },
                },
                audio: false,
              });
              activeDeviceId = physicalCam.deviceId;
            }
          }
        }

        if (activeDeviceId) {
          setSelectedDeviceId(activeDeviceId);
        }
        streamRef.current = stream;
        setStreamReady((v) => v + 1);
      } catch (err) {
        setCameraError(
          err?.name === "NotAllowedError"
            ? "Camera permission denied. Please allow camera access in browser settings."
            : "No camera found or camera is currently in use."
        );
      } finally {
        setIsStarting(false);
      }
    },
    [stopCameraStream]
  );

  const openCamera = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    if (isMobileBrowser() && nativeCameraInputRef.current) {
      nativeCameraInputRef.current.click();
      return;
    }

    setIsOpen(true);
    startWebcam(selectedDeviceId);
  };

  const closeCamera = () => {
    stopCameraStream();
    setIsOpen(false);
    setCameraError("");
    setCapturedDataUrl("");
    setCapturedFile(null);
  };

  const handleSnapPhoto = () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth || !video.videoHeight) return;

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.9);
    setCapturedDataUrl(dataUrl);

    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const safePrefix = filePrefix.replace(/[^a-z0-9_-]/gi, "_").toLowerCase();
        const file = new File([blob], `${safePrefix}-${Date.now()}.jpg`, {
          type: "image/jpeg",
        });
        setCapturedFile(file);
        stopCameraStream();
      },
      "image/jpeg",
      0.9
    );
  };

  const handleConfirmPhoto = () => {
    if (capturedFile) {
      onCapture(capturedFile);
    }
    closeCamera();
  };

  const defaultButton = (
    <button
      type="button"
      onClick={openCamera}
      className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-primary/25 bg-primary/5 hover:bg-primary hover:text-white text-primary text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer shrink-0 ${className}`}
      title="Take photo using Camera"
    >
      <FaCamera className="text-xs" />
      <span>{label}</span>
    </button>
  );

  return (
    <div className="w-full">
      <input
        ref={nativeCameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) {
            onCapture(f);
            closeCamera();
          }
          e.target.value = "";
        }}
      />

      {!isOpen &&
        (renderTrigger ? renderTrigger({ openCamera, isOpen }) : defaultButton)}

      {isOpen && (
        <div className="mt-2 bg-white rounded-xl border-2 border-primary/25 shadow-md overflow-hidden">
          <div className="flex items-center justify-between gap-2 px-3 py-2 border-b border-gray-100 bg-gray-50/70">
            <div className="flex items-center gap-1.5 text-primary font-bold text-xs shrink-0">
              <FaCamera className="text-[11px]" />
              <span>Camera Preview</span>
            </div>
            <div className="flex items-center gap-1.5 min-w-0">
              {videoDevices.length > 1 && !capturedDataUrl && (
                <select
                  value={selectedDeviceId}
                  onChange={(e) => {
                    const nextId = e.target.value;
                    setSelectedDeviceId(nextId);
                    startWebcam(nextId);
                  }}
                  className="max-w-[155px] text-[10px] font-semibold bg-white border border-gray-200 rounded px-1.5 py-1 text-gray-700 outline-none focus:border-primary/40 truncate"
                  title="Switch Camera"
                >
                  {videoDevices.map((cam, idx) => (
                    <option key={cam.deviceId} value={cam.deviceId}>
                      {cam.label || `Camera ${idx + 1}`}
                    </option>
                  ))}
                </select>
              )}
              <button
                type="button"
                onClick={closeCamera}
                className="p-1 rounded text-gray-400 hover:text-gray-700 hover:bg-gray-200/60 shrink-0"
                title="Close Camera"
              >
                <FaTimes size={12} />
              </button>
            </div>
          </div>

          <div className="p-3 space-y-2.5">
            {cameraError ? (
              <div className="bg-red-50 border border-red-200 text-red-700 text-[11px] p-3 rounded-lg text-center space-y-2">
                <p className="font-semibold">{cameraError}</p>
                <button
                  type="button"
                  onClick={() => nativeCameraInputRef.current?.click()}
                  className="px-3 py-1.5 bg-primary text-white rounded-md text-[10px] font-bold uppercase tracking-wider"
                >
                  Choose Image Instead
                </button>
              </div>
            ) : capturedDataUrl ? (
              <div className="rounded-lg overflow-hidden border border-gray-200 bg-black flex items-center justify-center max-h-64">
                <img
                  src={capturedDataUrl}
                  alt="Captured Document"
                  className="max-h-64 w-auto object-contain"
                />
              </div>
            ) : (
              <div className="relative rounded-lg overflow-hidden border border-gray-200 bg-black aspect-video max-h-64 w-full flex items-center justify-center">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  onLoadedMetadata={(e) => e.currentTarget.play().catch(() => {})}
                  className="w-full h-full object-cover"
                />
                {isStarting && (
                  <span className="absolute text-white text-[11px] font-semibold bg-black/60 px-3 py-1 rounded-full">
                    Starting Camera...
                  </span>
                )}
              </div>
            )}

            {!cameraError && (
              <div className="flex items-center justify-end gap-2">
                {capturedDataUrl ? (
                  <>
                    <button
                      type="button"
                      onClick={() => startWebcam(selectedDeviceId)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-gray-300 text-gray-700 text-[11px] font-bold hover:bg-gray-50"
                    >
                      <FaRedo className="text-[10px]" /> Retake
                    </button>
                    <button
                      type="button"
                      onClick={handleConfirmPhoto}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold"
                    >
                      <FaCheck className="text-[10px]" /> Attach Photo
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={handleSnapPhoto}
                    disabled={isStarting}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-primary hover:bg-primary/90 text-white text-[11px] font-bold uppercase tracking-wider disabled:opacity-50"
                  >
                    <FaCamera className="text-xs" /> Capture Photo
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CameraCaptureControl;
