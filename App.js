import React, { useState, useRef, useEffect } from "react";

const IconHome = () => <svg width="28" height="28" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><polyline points="5 12 3 12 12 3 21 12 19 12" /><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7" /><path d="M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6" /></svg>;
const IconSettings = () => <svg width="28" height="28" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065z" /><circle cx="12" cy="12" r="3" /></svg>;
const IconUpload = () => <svg width="28" height="28" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2" /><polyline points="7 9 12 4 17 9" /><line x1="12" y1="4" x2="12" y2="16" /></svg>;
const IconImagePlaceholder = () => <svg width="80" height="80" viewBox="0 0 24 24" strokeWidth="1.5" stroke="#666" fill="none" strokeLinecap="round" strokeLinejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><line x1="15" y1="8" x2="15.01" y2="8" /><rect x="4" y="4" width="16" height="16" rx="3" /><path d="M4 15l4 -4a3 5 0 0 1 3 0l5 5" /><path d="M14 14l1 -1a3 5 0 0 1 3 0l2 2" /></svg>;
const IconClose = () => <svg width="28" height="28" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>;


const IconGhibli = () => <svg width="48" height="48" viewBox="0 0 24 24"><defs><linearGradient id="ghibliGradient" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#6BC2A8" /><stop offset="100%" stopColor="#4A90E2" /></linearGradient></defs><path fill="url(#ghibliGradient)" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.24 13.76c-1.42.48-2.9.29-4.13-.52-1.23-.81-1.98-2.13-2.05-3.57-.07-1.44.53-2.81 1.68-3.65 1.15-.84 2.63-1.03 4.05-.55l.38 1.32c-.9-.32-1.88-.19-2.68.35-.8.54-1.28 1.45-1.23 2.43.05.98.62 1.87 1.5 2.33.88.46 1.9.46 2.78 0l.38 1.32z" /></svg>;
const IconPixelArt = () => <svg width="48" height="48" viewBox="0 0 24 24"><path fill="#4A4A4A" d="M4 4h4v4H4z M10 4h4v4h-4z M16 4h4v4h-4z M4 10h4v4H4z M10 10h4v4h-4z M16 10h4v4h-4z M4 16h4v4H4z M10 16h4v4h-4z M16 16h4v4h-4z" /></svg>;
const IconBobbieGoods = () => <svg width="48" height="48" viewBox="0 0 24 24"><path fill="#FFC0CB" d="M12 8.1c1.5 0 2.7 1.2 2.7 2.7s-1.2 2.7-2.7 2.7-2.7-1.2-2.7-2.7 1.2-2.7 2.7-2.7m0-2c-2.6 0-4.7 2.1-4.7 4.7s2.1 4.7 4.7 4.7 4.7-2.1 4.7-4.7-2.1-4.7-4.7-4.7z" /><path fill="#FF69B4" d="M17.8 15.3c-1.4-1-3.2-1.6-5.1-1.6h-1.4c-1.9 0-3.8.6-5.1 1.6C4.8 16.1 4 17.4 4 18.8V20h16v-1.2c0-1.4-.8-2.7-2.2-3.5z" /></svg>;
const IconCyberPunk = () => <svg width="48" height="48" viewBox="0 0 24 24"><defs><linearGradient id="cyberGradient" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#F0F" /><stop offset="100%" stopColor="#0FF" /></linearGradient></defs><path fill="url(#cyberGradient)" d="M21 3H3c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM8 13.5H6v-3h2v3zm4 0h-2v-3h2v3zm4 0h-2v-3h2v3z" /></svg>;
const IconPistache = () => <svg width="48" height="48" viewBox="0 0 24 24"><defs><linearGradient id="pistacheGradient" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#93C572" /><stop offset="100%" stopColor="#5E8C31" /></linearGradient></defs><path fill="url(#pistacheGradient)" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.5 14.5c-2.49 0-4.5-2.01-4.5-4.5S8.01 7.5 10.5 7.5c1.24 0 2.37.51 3.18 1.32L12 10.5l-1.68-1.68c-.63-.63-1.47-.94-2.32-.94-1.66 0-3 1.34-3 3s1.34 3 3 3c.85 0 1.69-.31 2.32-.94L12 13.5l1.68 1.68c-.81.81-1.94 1.32-3.18 1.32z" /></svg>;
const IconVintage = () => <svg width="48" height="48" viewBox="0 0 24 24"><defs><linearGradient id="vintageGradient" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#D2B48C" /><stop offset="100%" stopColor="#8C7853" /></linearGradient></defs><path fill="url(#vintageGradient)" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" /></svg>;
const IconPretoBranco = () => <svg width="48" height="48" viewBox="0 0 24 24"><path fill="#333" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18V4c4.41 0 8 3.59 8 8s-3.59 8-8 8z" /></svg>;



const FILTERS = [
  { name: "Ghibli", icon: <IconGhibli />, tema: 'Ghibli' },
  { name: "Pixel Art", icon: <IconPixelArt />, tema: 'Pixel Art' },
  { name: "Bobbie Goods", icon: <IconBobbieGoods />, tema: 'Bobbie Goods' },
  { name: "Cyber Punk", icon: <IconCyberPunk />, tema: 'Cyber Punk' },
  { name: "Pistache", icon: <IconPistache />, tema: 'Pistache' },
  { name: "Vintage", icon: <IconVintage />, tema: 'Vintage' },
  { name: "Preto e Branco", icon: <IconPretoBranco />, tema: 'Preto e Branco' },
];

const API_URL = "https://api-mural.onrender.com/api/editar-imagem";

const usePhotoEditor = () => {
  const [originalPhoto, setOriginalPhoto] = useState(null);
  const [filteredPhoto, setFilteredPhoto] = useState(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeFilter, setActiveFilter] = useState(null);
  const fileInputRef = useRef(null);

  const urlToFile = (url, filename, mimeType) => {
    return fetch(url)
      .then(res => res.arrayBuffer())
      .then(buf => new File([buf], filename, { type: mimeType }));
  };

  const applyAIFilter = async (filter) => {
    if (!originalPhoto) return;
    try {
      const imageFile = await urlToFile(originalPhoto, 'upload.png', 'image/png');
      const formData = new FormData();
      formData.append('imagem', imageFile);
      formData.append('tema', filter.tema);

      const response = await fetch(API_URL, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(`Erro na API: ${response.statusText} - ${errorData.message || 'Sem detalhes'}`);
      }

      const result = await response.json();

      if (result.novaImagemUrl) {
        return result.novaImagemUrl;
      } else {
        throw new Error("A resposta da API não contém a 'novaImagemUrl'.");
      }

    } catch (error) {
      console.error("Erro ao aplicar o filtro de IA:", error);
      return originalPhoto;
    }
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const fileUri = URL.createObjectURL(file);
      setOriginalPhoto(fileUri);
      setFilteredPhoto(null);
      setActiveFilter(null);
    }
    event.target.value = null;
  };

  const handleCapture = (imageDataUrl) => {
    setOriginalPhoto(imageDataUrl);
    setFilteredPhoto(null);
    setActiveFilter(null);
    setIsCameraOpen(false);
  };

  const handleFilterSelect = async (filter) => {
    if (!originalPhoto || isLoading) return;
    setIsLoading(true);
    setActiveFilter(filter.name);
    const result = await applyAIFilter(filter);
    setFilteredPhoto(result);
    setIsLoading(false);
  };

  const handleReset = () => {
    setOriginalPhoto(null);
    setFilteredPhoto(null);
    setActiveFilter(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = null;
    }
  };

  return {
    originalPhoto, filteredPhoto, isCameraOpen, isLoading, activeFilter, fileInputRef,
    handleFileChange, handleCapture, handleFilterSelect, handleReset,
    openCamera: () => setIsCameraOpen(true),
    closeCamera: () => setIsCameraOpen(false),
    triggerFileInput: () => fileInputRef.current.click(),
  };
};

// --- Componentes da UI ---

const LoadingSpinner = () => <div style={styles.spinner}></div>;

const CameraView = ({ onCapture, onClose }) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    let stream;
    navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } })
      .then(s => {
        stream = s;
        if (videoRef.current) videoRef.current.srcObject = stream;
      })
      .catch(err => {
        console.error("Camera Error:", err);
        onClose();
      });
    return () => stream?.getTracks().forEach(track => track.stop());
  }, [onClose]);

  const handleTakePhoto = () => {
    if (!videoRef.current) return;
    const canvas = canvasRef.current;
    const video = videoRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    onCapture(canvas.toDataURL("image/png"));
  };

  return (
    <div style={styles.cameraContainer}>
      <video ref={videoRef} autoPlay playsInline style={styles.videoPreview} />
      <canvas ref={canvasRef} style={{ display: "none" }} />
      <div style={styles.cameraButtonsContainer}>
        <button style={styles.cameraCancelButton} onClick={onClose}><IconClose /></button>
        <button style={styles.cameraCaptureButton} onClick={handleTakePhoto} />
      </div>
    </div>
  );
};

const ImagePlaceholder = ({ onUploadClick, onCameraClick }) => (
  <div style={styles.placeholderContainer}>
    <IconImagePlaceholder />
    <p style={styles.placeholderText}>Comece por adicionar uma foto</p>
    <div style={styles.placeholderButtons}>
      <button style={styles.button} onClick={onUploadClick}>Escolher Ficheiro</button>
      <button style={styles.button} onClick={onCameraClick}>Tirar Foto</button>
    </div>
  </div>
);

const ImageComparator = ({ beforeImage, afterImage }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = (clientX) => {
    if (!isDragging || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPosition(percent);
  };

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);
  const handleMouseMove = (e) => handleMove(e.clientX);

  const handleTouchStart = () => setIsDragging(true);
  const handleTouchMove = (e) => handleMove(e.touches[0].clientX);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseUpGlobal = () => setIsDragging(false);

    window.addEventListener('mouseup', handleMouseUpGlobal);
    window.addEventListener('touchend', handleMouseUpGlobal);

    return () => {
      window.removeEventListener('mouseup', handleMouseUpGlobal);
      window.removeEventListener('touchend', handleMouseUpGlobal);
    };
  }, []);

  const beforeStyle = {
    clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
  };
  const sliderStyle = {
    left: `calc(${sliderPosition}% - 2px)`,
  };

  return (
    <div
      ref={containerRef}
      style={styles.comparatorContainer}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      onMouseLeave={handleMouseUp}
    >
      <img src={afterImage} style={styles.comparatorImage} alt="Depois" />
      <img
        src={beforeImage}
        style={{ ...styles.comparatorImage, ...beforeStyle }}
        alt="Antes"
      />
      <div style={styles.comparatorLabelBefore}>Antes</div>
      <div style={styles.comparatorLabelAfter}>Depois</div>
      <div
        style={{ ...styles.comparatorSlider, ...sliderStyle }}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
      >
        <div style={styles.comparatorHandle}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M8 14l-4-4 4-4m8 8l4-4-4-4" /></svg>
        </div>
      </div>
    </div>
  );
};



export default function App() {
  const {
    originalPhoto, filteredPhoto, isCameraOpen, isLoading, activeFilter, fileInputRef,
    handleFileChange, handleCapture, handleFilterSelect, handleReset,
    openCamera, closeCamera, triggerFileInput
  } = usePhotoEditor();

  return (
    <div style={styles.appContainer}>
      <div style={styles.appFrame}>
        {isCameraOpen && <CameraView onCapture={handleCapture} onClose={closeCamera} />}

        <header style={styles.header}>
          <button onClick={handleReset} style={styles.iconButton}><IconHome /></button>
          <div style={{ display: 'flex', gap: 15 }}>
            <button style={styles.iconButton}><IconSettings /></button>
            <button style={styles.iconButton}><IconUpload /></button>
          </div>
        </header>

        <main className="mainContent" style={styles.mainContent}>
          <div style={styles.imageContainer}>
            {isLoading && <div style={styles.loadingOverlay}><LoadingSpinner /></div>}
            {!originalPhoto && <ImagePlaceholder onUploadClick={triggerFileInput} onCameraClick={openCamera} />}
            {originalPhoto && !filteredPhoto && <img src={originalPhoto} style={styles.image} alt="Preview" />}
            {originalPhoto && filteredPhoto && <ImageComparator beforeImage={originalPhoto} afterImage={filteredPhoto} />}
          </div>

          <input type="file" ref={fileInputRef} onChange={handleFileChange} style={{ display: "none" }} accept="image/*" />

          {originalPhoto && (
            <div style={styles.effectsSection}>
              <h2 style={styles.effectsTitle}>Efeitos</h2>
              <div className="filterStrip" style={styles.filterStrip}>
                {FILTERS.map(filter => (
                  <button
                    key={filter.name}
                    style={{ ...styles.filterButton, ...(activeFilter === filter.name && styles.activeFilterButton) }}
                    onClick={() => handleFilterSelect(filter)}
                  >
                    <div style={styles.filterThumbnail}>
                      {filter.icon}
                    </div>
                    <span style={styles.filterName}>{filter.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

// --- Estilos ---
const styles = {
  appContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    minHeight: '100vh',
    background: '#111',
    padding: '1rem',
    fontFamily: "'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'",
    boxSizing: 'border-box',
  },
  appFrame: {
    width: '100%',
    maxWidth: '420px',
    height: 'clamp(600px, 95vh, 850px)',
    background: 'rgba(20, 20, 30, 0.85)',
    backdropFilter: 'blur(20px)',
    borderRadius: '40px',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.4)',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    border: '1px solid rgba(255, 255, 255, 0.1)',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 1.5rem',
    color: '#fff',
    flexShrink: 0,
  },
  mainContent: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    padding: '0 1.5rem 1.5rem',
    overflowY: 'auto',
  },
  imageContainer: {
    flexGrow: 1,
    flexShrink: 1,
    minHeight: '250px',
    display: 'flex',
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    marginBottom: '1rem',
    backgroundColor: "rgba(0, 0, 0, 0.2)",
    borderRadius: 30,
    overflow: "hidden",
    position: 'relative',
  },
  image: { width: "100%", height: "100%", objectFit: 'cover' },
  loadingOverlay: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(20, 20, 30, 0.7)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  spinner: {
    width: '50px',
    height: '50px',
    border: '5px solid rgba(255, 255, 255, 0.2)',
    borderTop: '5px solid #3498db',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  placeholderContainer: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: "center",
    alignItems: "center",
    color: '#aaa',
    padding: '1rem',
    textAlign: 'center',
    height: '100%',
  },
  placeholderText: { marginTop: '1rem', fontSize: '1.1rem', fontWeight: '500' },
  placeholderButtons: { display: 'flex', flexDirection: 'row', gap: '1rem', marginTop: '1.5rem', width: '100%', justifyContent: 'center' },
  button: {
    padding: "1rem",
    background: 'linear-gradient(45deg, #00c6ff, #0072ff)',
    color: 'white',
    border: 'none',
    borderRadius: 15,
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: '600',
    flex: 1,
    maxWidth: '180px',
    boxShadow: '0 4px 15px rgba(0, 150, 255, 0.3)',
    transition: 'all 0.2s ease',
  },
  iconButton: {
    background: 'transparent',
    border: 'none',
    color: '#fff',
    cursor: 'pointer',
    padding: '0.5rem',
  },
  effectsSection: { width: '100%', flexShrink: 0, marginTop: 'auto' },
  effectsTitle: { fontSize: '1.2rem', fontWeight: '600', color: '#eee', textAlign: 'left', marginBottom: '1rem' },
  filterStrip: {
    display: 'flex',
    gap: '1rem',
    overflowX: 'auto',
    padding: '0.5rem',
  },
  filterButton: {
    background: 'none',
    border: 'none',
    outline: 'none',
    cursor: 'pointer',
    textAlign: 'center',
    padding: '4px',
    flexShrink: 0,
    borderRadius: '22px',
    transition: 'all 0.2s ease',
  },
  activeFilterButton: {
    transform: 'scale(1.05)',
    boxShadow: '0 8px 20px rgba(0, 198, 255, 0.3)',
  },
  filterThumbnail: {
    width: 70,
    height: 70,
    borderRadius: 18,
    marginBottom: 8,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: 'rgba(255, 255, 255, 0.1)',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    overflow: 'hidden',
  },
  filterName: { fontSize: 14, color: '#ddd' },
  cameraContainer: {
    position: 'fixed',
    top: 0, left: 0, width: '100%', height: '100%',
    zIndex: 100,
  },
  videoPreview: { width: '100%', height: '100%', objectFit: 'cover' },
  cameraButtonsContainer: {
    position: 'absolute',
    bottom: 40,
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraCaptureButton: {
    width: 70, height: 70, borderRadius: '50%',
    backgroundColor: 'white', cursor: 'pointer',
    border: '5px solid rgba(255, 255, 255, 0.8)',
  },
  cameraCancelButton: {
    position: 'absolute',
    left: 40,
    background: 'rgba(0,0,0,0.3)',
    border: 'none',
    color: 'white',
    cursor: 'pointer',
    width: 50, height: 50,
    borderRadius: '50%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Estilos do Comparador de Imagem
  comparatorContainer: {
    position: 'relative',
    width: '100%',
    height: '100%',
    overflow: 'hidden',
    cursor: 'ew-resize',
  },
  comparatorImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    pointerEvents: 'none',
  },
  comparatorSlider: {
    position: 'absolute',
    top: 0,
    height: '100%',
    width: '4px',
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    cursor: 'ew-resize',
    zIndex: 3,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  comparatorHandle: {
    width: '44px',
    height: '44px',
    borderRadius: '50%',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    boxShadow: '0 0 15px rgba(0,0,0,0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    color: '#333',
  },
  comparatorLabelBefore: {
    position: 'absolute',
    top: '1rem',
    left: '1rem',
    background: 'rgba(0,0,0,0.6)',
    color: 'white',
    padding: '0.5rem 1rem',
    borderRadius: '1rem',
    zIndex: 4,
    pointerEvents: 'none',
  },
  comparatorLabelAfter: {
    position: 'absolute',
    top: '1rem',
    right: '1rem',
    background: 'rgba(0,0,0,0.6)',
    color: 'white',
    padding: '0.5rem 1rem',
    borderRadius: '1rem',
    zIndex: 4,
    pointerEvents: 'none',
  },
};
const styleSheet = document.createElement("style");
styleSheet.type = "text/css";
styleSheet.innerText = `
    html, body, #root {
        height: 100%;
        margin: 0;
        padding: 0;
        overflow: hidden; /* Previne scroll no corpo da página */
    }
    @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
    .filterStrip::-webkit-scrollbar, .mainContent::-webkit-scrollbar { display: none; }
`;
document.head.appendChild(styleSheet);
