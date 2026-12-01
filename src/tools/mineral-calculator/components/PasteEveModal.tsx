import { useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, CheckCircle2, ClipboardPaste, Plus, Replace, X } from 'lucide-react';
import { getEveIconUrl } from '../data/materialsCatalog';
import { MaterialItem } from '../types';
import { parseEveClipboard } from '../utils/eveClipboardParser';

interface PasteEveModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImport: (items: { item: MaterialItem; quantity: number }[], mode: 'append' | 'replace') => void;
}

const EXAMPLE_PASTE = `Compressed Veldspar\t25,000\tVeldspar\t\t\t25 m3
Compressed Arkonor\t4,500\tArkonor\t\t\t720 m3
Compressed Clear Icicle\t120\tIce\t\t\t12,000 m3
Fullerite-C540\t850\tHarvestable Cloud
Compressed Monazite\t1,200\tExceptional Moon Ores`;

export function PasteEveModal({ isOpen, onClose, onImport }: PasteEveModalProps) {
  const [rawText, setRawText] = useState('');
  const dialogRef = useRef<HTMLDialogElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const backdropPointerDownRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
      textareaRef.current?.focus();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const parsed = useMemo(() => parseEveClipboard(rawText), [rawText]);

  const handleConfirm = (mode: 'append' | 'replace') => {
    if (parsed.matched.length === 0) return;
    onImport(parsed.matched, mode);
    setRawText('');
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="Modal"
      aria-labelledby="paste-eve-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClose={() => {
        if (isOpen) onClose();
      }}
      onPointerDown={(e) => {
        backdropPointerDownRef.current = e.target === dialogRef.current;
      }}
      onClick={(e) => {
        const shouldClose = e.target === dialogRef.current && backdropPointerDownRef.current;
        backdropPointerDownRef.current = false;
        if (shouldClose) onClose();
      }}
    >
      <div className="w-full max-w-2xl rounded-xl border border-zinc-700 bg-zinc-950 shadow-2xl overflow-hidden flex flex-col max-h-[90dvh]">
        <div className="px-4 sm:px-5 py-3.5 border-b border-zinc-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <ClipboardPaste className="w-4 h-4 text-amber-400" aria-hidden="true" />
            <h2 id="paste-eve-title" className="text-sm sm:text-base font-bold text-zinc-100">
              Importar desde EVE Online (Copy / Paste)
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana"
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-4 sm:p-5 space-y-4 overflow-y-auto">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
            <p>
              En EVE selecciona tus ítems en el <strong className="text-zinc-200">Mining Hold</strong>,{' '}
              <strong className="text-zinc-200">Hangar</strong> o <strong className="text-zinc-200">Cargo</strong>, pulsa{' '}
              <kbd className="px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-700 text-zinc-200 font-mono text-[11px]">
                Ctrl + C
              </kbd>{' '}
              y pégalos aquí.
            </p>
            <button
              type="button"
              onClick={() => setRawText(EXAMPLE_PASTE)}
              className="text-amber-400 hover:text-amber-300 underline font-semibold shrink-0"
            >
              Cargar ejemplo
            </button>
          </div>

          <textarea
            ref={textareaRef}
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            rows={7}
            placeholder={`Compressed Veldspar\t25000\nClear Icicle\t50\nFullerite-C540 x 1200\nCompressed Monazite\t800`}
            aria-label="Pegar listado de inventario de EVE Online"
            className="w-full rounded-lg bg-zinc-900 border border-zinc-800 focus:border-amber-500/70 p-3 text-xs sm:text-sm font-mono text-zinc-100 placeholder-zinc-500 resize-y"
          />

          {rawText.trim().length > 0 && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  {parsed.matched.length} {parsed.matched.length === 1 ? 'material reconocido' : 'materiales reconocidos'}
                </span>
                {parsed.unmatchedLines.length > 0 && (
                  <span className="inline-flex items-center gap-1.5 text-amber-400 font-semibold">
                    <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                    {parsed.unmatchedLines.length}{' '}
                    {parsed.unmatchedLines.length === 1 ? 'línea ignorada' : 'líneas ignoradas'}
                  </span>
                )}
              </div>

              {parsed.matched.length > 0 && (
                <div className="rounded-lg border border-zinc-800 bg-zinc-900/60 max-h-40 overflow-y-auto divide-y divide-zinc-800/70">
                  {parsed.matched.map(({ item, quantity }) => (
                    <div key={item.typeId} className="px-3 py-1.5 flex items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2 min-w-0">
                        <img
                          src={getEveIconUrl(item.typeId)}
                          alt=""
                          width={20}
                          height={20}
                          className="w-5 h-5 rounded shrink-0 bg-zinc-950"
                          loading="lazy"
                        />
                        <span className="text-zinc-100 font-medium truncate">{item.name}</span>
                        <span className="text-[10px] font-mono text-zinc-400 hidden sm:inline">{item.subGroup}</span>
                      </div>
                      <span className="font-mono text-amber-300 font-semibold shrink-0">
                        × {quantity.toLocaleString('es-ES')}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {parsed.unmatchedLines.length > 0 && (
                <div className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-2.5 text-[11px] text-amber-200/90 space-y-1">
                  <p className="font-semibold text-amber-300">Líneas no reconocidas en el catálogo:</p>
                  <p className="font-mono text-zinc-400 break-all">
                    {parsed.unmatchedLines.slice(0, 4).join(' · ')}
                    {parsed.unmatchedLines.length > 4 ? ` (+${parsed.unmatchedLines.length - 4} más)` : ''}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="px-4 sm:px-5 py-3 border-t border-zinc-800 bg-zinc-900/50 flex flex-wrap items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-2 rounded-lg border border-zinc-700 bg-zinc-900 text-xs font-semibold text-zinc-300 hover:text-zinc-100 transition-colors"
          >
            Cancelar
          </button>
          <button
            type="button"
            disabled={parsed.matched.length === 0}
            onClick={() => handleConfirm('replace')}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-zinc-700 bg-zinc-800 hover:bg-zinc-700 disabled:opacity-40 disabled:cursor-not-allowed text-xs font-semibold text-zinc-100 transition-colors"
          >
            <Replace className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reemplazar cesta</span>
          </button>
          <button
            type="button"
            disabled={parsed.matched.length === 0}
            onClick={() => handleConfirm('append')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed text-xs font-bold text-zinc-950 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Añadir a la cesta</span>
          </button>
        </div>
      </div>
    </dialog>
  );
}
