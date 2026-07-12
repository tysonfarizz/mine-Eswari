import { motion } from 'framer-motion';
import { FiDownload, FiShare2, FiCamera } from 'react-icons/fi';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { useApp } from '../context/AppContext';

export default function ShareExport({ memory, onClose }) {
  const { settings } = useApp();
  const dark = settings.darkMode;

  const handleScreenshot = async () => {
    try {
      const element = document.getElementById(`memory-${memory.id}`);
      if (!element) return;

      const canvas = await html2canvas(element, {
        backgroundColor: dark ? '#1a1025' : '#fff5f0', // Solid background for export
        scale: 2,
        useCORS: true,
        allowTaint: true,
      });

      const link = document.createElement('a');
      link.download = `memory-${memory.date}-${memory.id}.png`;
      link.href = canvas.toDataURL();
      link.click();
    } catch (err) {
      console.error('Screenshot error:', err);
    }
  };

  const handleExportPDF = async () => {
    try {
      const element = document.getElementById(`memory-${memory.id}`);
      if (!element) return;

      const canvas = await html2canvas(element, {
        backgroundColor: dark ? '#1a1025' : '#fff5f0',
        scale: 2,
        useCORS: true,
        allowTaint: true,
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`memory-${memory.date}-${memory.id}.pdf`);
    } catch (err) {
      console.error('PDF export error:', err);
    }
  };

  const handleShare = async () => {
    const text = `❤️ Memory from ${new Date(memory.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}\n\n🎵 Song: ${memory.song?.title || 'N/A'}\n💬 "${memory.lyricLine}"\n💌 ${memory.message}\n\nMade with ❤️ by Fazith for Eswari`;

    if (navigator.share) {
      try {
        await navigator.share({ text });
      } catch (err) {
        if (err.name !== 'AbortError') {
          navigator.clipboard.writeText(text);
          alert('Copied to clipboard!');
        }
      }
    } else {
      navigator.clipboard.writeText(text);
      alert('Copied to clipboard!');
    }
  };

  const btnStyle = {
    padding: '8px',
    background: dark ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.6)',
    backdropFilter: 'blur(10px)',
    borderRadius: '10px',
    border: dark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.05)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: dark ? '#aaa' : '#777',
    transition: 'all 0.2s',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
    >
      <button onClick={handleScreenshot} style={btnStyle} title="Save as image">
        <FiCamera size={16} />
      </button>
      <button onClick={handleExportPDF} style={btnStyle} title="Export as PDF">
        <FiDownload size={16} />
      </button>
      <button onClick={handleShare} style={btnStyle} title="Share">
        <FiShare2 size={16} />
      </button>
    </motion.div>
  );
}