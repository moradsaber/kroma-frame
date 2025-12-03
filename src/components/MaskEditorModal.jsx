import React, { useRef, useState, useEffect } from 'react';
import { MaskEditor, toMask } from 'react-mask-editor';
import { X, Check, Info } from 'lucide-react';
import 'react-mask-editor/dist/style.css';

const MaskEditorModal = ({ isOpen, onClose, imageSrc, onSave }) => {
    const canvasRef = useRef(null);
    const [cursorSize, setCursorSize] = useState(20);

    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (e) => {
            // ESC to close
            if (e.key === 'Escape') {
                onClose();
            }
            // Enter to save
            if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                handleSave();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const handleSave = () => {
        if (canvasRef.current) {
            const maskDataUrl = toMask(canvasRef.current);
            onSave(maskDataUrl);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <div className="bg-[#1a1b26] rounded-xl border border-white/10 shadow-2xl w-full max-w-4xl flex flex-col max-h-[90vh]">
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-white/10">
                    <h2 className="text-lg font-medium text-white">Edit Mask</h2>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white/60 hover:text-white"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Editor Area */}
                <div className="flex-1 overflow-hidden relative bg-[#0f1117] flex items-center justify-center p-4">
                    <div className="relative shadow-lg border border-white/5">
                        <MaskEditor
                            src={imageSrc}
                            canvasRef={canvasRef}
                            cursorSize={cursorSize}
                            onCursorSizeChange={setCursorSize}
                            maskOpacity={0.6}
                            maskColor="#ef4444" // Red mask for visibility
                        />
                    </div>
                </div>

                {/* Footer */}
                <div className="p-4 border-t border-white/10 flex items-center justify-between bg-[#1a1b26] rounded-b-xl">
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 text-sm text-white/60">
                            <span>Brush Size: {cursorSize}px</span>
                            <input
                                type="range"
                                min="1"
                                max="100"
                                value={cursorSize}
                                onChange={(e) => setCursorSize(Number(e.target.value))}
                                className="w-24 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer"
                            />
                        </div>
                        <div className="flex items-center gap-2 text-xs text-white/40">
                            <Info size={14} />
                            <div className="flex flex-col">
                                <span>Scroll to adjust brush • Click to paint</span>
                                <span>ESC to cancel • Cmd/Ctrl+Enter to save</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            onClick={onClose}
                            className="px-4 py-2 text-sm font-medium text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleSave}
                            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors shadow-lg shadow-blue-500/20"
                        >
                            <Check size={16} />
                            Save Mask
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MaskEditorModal;
