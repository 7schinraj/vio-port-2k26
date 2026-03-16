import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiDownload } from 'react-icons/fi';
import './ResumePreview.css';

function ResumePreview({ show, onClose, pdfUrl }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="resume-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <motion.div
            className="resume-modal"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="resume-modal__header">
              <h3 className="resume-modal__title">Resume</h3>
              <div className="resume-modal__actions">
                <a
                  className="resume-modal__btn resume-modal__btn--download"
                  href={pdfUrl}
                  download="CHINRAJ_P_Resume.pdf"
                >
                  <FiDownload size={16} /> Download
                </a>
                <button className="resume-modal__btn resume-modal__btn--close" onClick={onClose} aria-label="Close">
                  <FiX size={18} />
                </button>
              </div>
            </div>
            <div className="resume-modal__body">
              <iframe
                src={`${pdfUrl}#toolbar=0&navpanes=0`}
                className="resume-modal__iframe"
                title="Resume Preview"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default ResumePreview;
