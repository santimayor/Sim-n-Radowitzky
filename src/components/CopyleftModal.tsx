import { useEffect } from 'react';
import { Code2, ExternalLink, Scale, X } from 'lucide-react';
import { SoberaniaSeal } from './SoberaniaSeal';

interface CopyleftModalProps {
  githubUrl?: string;
  onClose: () => void;
}

export function CopyleftModal({ githubUrl, onClose }: CopyleftModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0d0b0a]/90 flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="copyleft-modal-title"
        className="max-w-lg w-full max-h-[92dvh] overflow-y-auto bg-[#171310] border border-[#e09f3e]/40 rounded-md shadow-2xl p-5 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-[#f3ece2]/12 pb-3.5 mb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#e09f3e]">
              <Scale className="w-3.5 h-3.5" />
              <span>Proyecto libre · Copyleft</span>
            </div>
            <h2
              id="copyleft-modal-title"
              className="font-display text-xl sm:text-2xl font-bold text-[#f3ece2] mt-1"
            >
              Software libre y memoria compartida
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar información de licencia libre"
            className="w-9 h-9 rounded-md inline-flex items-center justify-center text-[#cbbda9] hover:text-[#f3ece2] bg-[#221c18] border border-[#f3ece2]/15 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3.5 text-xs sm:text-sm text-[#ddd1c1] leading-relaxed">
          <p>
            <strong className="text-[#f3ece2]">Simón Radowitzky: Justicia obrera y libertad</strong>{' '}
            es una obra cultural pública de <strong className="text-[#e09f3e]">Soberanía Videojuegos</strong>,
            concebida para ser jugada, estudiada, compartida y adaptada libremente.
          </p>

          <div className="bg-[#120f0d] border border-[#f3ece2]/12 rounded-md p-3.5 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#e09f3e]">
              <Code2 className="w-4 h-4 shrink-0" />
              <span>Código fuente · GNU GPL v3.0</span>
            </div>
            <p className="text-xs text-[#cbbda9] leading-relaxed">
              Podés descargar, modificar y redistribuir el motor y los niveles libremente, con la única
              condición copyleft de que cualquier obra derivada mantenga el código abierto bajo esta misma
              licencia.
            </p>
          </div>

          <div className="bg-[#120f0d] border border-[#f3ece2]/12 rounded-md p-3.5 space-y-1.5">
            <div className="text-xs font-semibold text-[#e09f3e]">
              Relato y diseño original · CC BY-SA 4.0
            </div>
            <p className="text-xs text-[#cbbda9] leading-relaxed">
              Los guiones históricos, diálogos y estructura de campaña pueden reutilizarse para crear
              nuevos juegos sobre otras experiencias populares citando a Soberanía Videojuegos y
              compartiendo bajo la misma licencia libre.
            </p>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-[#f3ece2]/12 flex flex-wrap items-center justify-between gap-3">
          {githubUrl ? (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] text-xs sm:text-sm font-semibold text-[#f3ece2] bg-[#b52222] hover:bg-[#c82828] rounded-md transition-colors"
            >
              <span>Ver código en GitHub</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          ) : (
            <span className="text-[11px] text-[#9e9081]">
              Repositorio público disponible en GitHub (GPLv3)
            </span>
          )}

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 min-h-[42px] text-xs font-medium text-[#f3ece2] bg-[#241e1a] hover:bg-[#2f2722] border border-[#f3ece2]/18 rounded-md cursor-pointer"
          >
            Volver al menú
          </button>
        </div>

        <div className="mt-4 pt-3 border-t border-[#f3ece2]/10 flex justify-center">
          <SoberaniaSeal />
        </div>
      </div>
    </div>
  );
}
