import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, BookOpen, Lock, Newspaper, ScrollText, X } from 'lucide-react';
import { HISTORICAL_EPILOGUE, HISTORICAL_PAMPHLETS } from '../game/pamphlets';
import { ActId, PamphletDef } from '../game/types';

interface JournalModalProps {
  currentActId?: ActId;
  unlockedPamphletIds: string[];
  epilogueUnlocked: boolean;
  closeLabel?: string;
  onClose: () => void;
}

type ArchiveFilter = 'all' | ActId | 'epilogue';

const EPILOGUE_ITEM_ID = 'epilogue_1918_1956';

export function JournalModal({
  currentActId,
  unlockedPamphletIds,
  epilogueUnlocked,
  closeLabel = 'Volver',
  onClose,
}: JournalModalProps) {
  const unlockedSet = useMemo(() => new Set(unlockedPamphletIds), [unlockedPamphletIds]);
  const [filter, setFilter] = useState<ArchiveFilter>('all');

  const filteredPamphlets = useMemo(() => {
    if (filter === 'epilogue') return [];
    if (filter === 'all') return HISTORICAL_PAMPHLETS;
    return HISTORICAL_PAMPHLETS.filter((p) => p.actId === filter);
  }, [filter]);

  const showEpilogueEntry = filter === 'all' || filter === 'epilogue';

  const [selectedId, setSelectedId] = useState<string>(() => {
    if (currentActId) {
      const unlockedInAct = HISTORICAL_PAMPHLETS.find(
        (p) => p.actId === currentActId && unlockedPamphletIds.includes(p.id)
      );
      if (unlockedInAct) return unlockedInAct.id;
    }
    const firstUnlocked = HISTORICAL_PAMPHLETS.find((p) => unlockedPamphletIds.includes(p.id));
    if (firstUnlocked) return firstUnlocked.id;
    if (epilogueUnlocked) return EPILOGUE_ITEM_ID;
    return HISTORICAL_PAMPHLETS[0].id;
  });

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

  useEffect(() => {
    if (filter === 'epilogue') {
      setSelectedId(EPILOGUE_ITEM_ID);
      return;
    }
    if (selectedId === EPILOGUE_ITEM_ID && showEpilogueEntry) return;
    const inList = filteredPamphlets.some((p) => p.id === selectedId);
    if (!inList) {
      if (filteredPamphlets.length > 0) {
        const firstUnlocked = filteredPamphlets.find((p) => unlockedSet.has(p.id));
        setSelectedId((firstUnlocked || filteredPamphlets[0]).id);
      } else if (showEpilogueEntry) {
        setSelectedId(EPILOGUE_ITEM_ID);
      }
    }
  }, [filter, filteredPamphlets, selectedId, showEpilogueEntry, unlockedSet]);

  const isEpilogueSelected = selectedId === EPILOGUE_ITEM_ID && showEpilogueEntry;
  const selectedPamphlet: PamphletDef | undefined = isEpilogueSelected
    ? undefined
    : filteredPamphlets.find((p) => p.id === selectedId) || filteredPamphlets[0];

  const isSelectedUnlocked = selectedPamphlet ? unlockedSet.has(selectedPamphlet.id) : false;

  const totalDocs = HISTORICAL_PAMPHLETS.length + 1;
  const unlockedDocs = unlockedPamphletIds.length + (epilogueUnlocked ? 1 : 0);

  return (
    <div className="fixed inset-0 z-50 bg-[#0d0b0a]/92 flex items-center justify-center p-3 sm:p-6">
      <div className="max-w-4xl w-full max-h-[92dvh] flex flex-col bg-[#171310] border border-[#e09f3e]/35 rounded-md shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-start sm:items-center justify-between gap-3 px-4 py-3.5 sm:px-6 sm:py-4 [@media(max-height:500px)]:py-2 border-b border-[#f3ece2]/12 bg-[#120f0d]">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#e09f3e]">
              <BookOpen className="w-3.5 h-3.5 shrink-0" />
              <span>Archivo Histórico · Crónica Obrera (1896–1956)</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl [@media(max-height:500px)]:text-lg font-bold text-[#f3ece2] mt-0.5">
              Panfletos, Crónicas y Epílogo de la Campaña
            </h2>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <span className="font-mono text-xs tabular-nums px-2.5 py-1 rounded-md bg-[#241e1a] border border-[#f3ece2]/15 text-[#e09f3e]">
              {unlockedDocs}/{totalDocs} archivos
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar archivo histórico"
              className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-[#241e1a] hover:bg-[#312822] border border-[#f3ece2]/15 text-[#f3ece2] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Act & Epilogue Filter Bar */}
        <div className="flex flex-wrap items-center gap-1.5 px-4 py-2.5 sm:px-6 [@media(max-height:500px)]:py-1.5 border-b border-[#f3ece2]/10 bg-[#15110e]">
          {(
            [
              { id: 'all', label: 'Todos' },
              { id: 1, label: 'Acto I · Semana Roja' },
              { id: 2, label: 'Acto II · Callao y Quintana' },
              { id: 3, label: 'Acto III · Ushuaia' },
              { id: 4, label: 'Acto Extra · 1920–1930' },
              { id: 'epilogue', label: 'Epílogo (1918–1956)' },
            ] as const
          ).map((tab) => {
            const count =
              tab.id === 'all'
                ? unlockedDocs
                : tab.id === 'epilogue'
                  ? epilogueUnlocked
                    ? 1
                    : 0
                  : HISTORICAL_PAMPHLETS.filter((p) => p.actId === tab.id && unlockedSet.has(p.id)).length;
            const total =
              tab.id === 'all'
                ? totalDocs
                : tab.id === 'epilogue'
                  ? 1
                  : HISTORICAL_PAMPHLETS.filter((p) => p.actId === tab.id).length;
            const active = filter === tab.id;
            return (
              <button
                key={String(tab.id)}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#b52222] text-[#f3ece2] border border-[#e09f3e]/60'
                    : 'bg-[#221c18] text-[#cbbda9] hover:text-[#f3ece2] border border-[#f3ece2]/12'
                }`}
              >
                {tab.label} ({count}/{total})
              </button>
            );
          })}
        </div>

        {/* Two-Pane Body */}
        <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12 overflow-y-auto md:overflow-hidden">
          {/* Left: Document Index */}
          <div className="md:col-span-5 border-b md:border-b-0 md:border-r border-[#f3ece2]/12 p-3 sm:p-4 space-y-2 md:overflow-y-auto">
            {filteredPamphlets.map((p) => {
              const unlocked = unlockedSet.has(p.id);
              const isSelected = !isEpilogueSelected && selectedPamphlet?.id === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedId(p.id)}
                  className={`w-full text-left p-3 rounded-md border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#261e19] border-[#e09f3e]/70'
                      : unlocked
                        ? 'bg-[#1d1714] hover:bg-[#241d19] border-[#f3ece2]/15'
                        : 'bg-[#14110f] hover:bg-[#1a1512] border-[#f3ece2]/8 opacity-80'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] mb-1">
                    <span className={unlocked ? 'text-[#e09f3e] font-semibold' : 'text-[#8c7e70]'}>
                      {unlocked
                        ? p.publication.split(' · ')[0]
                        : `${p.isInteractiveClipping ? 'Documento sin leer' : 'Archivo sellado'} · ${p.actId === 4 ? 'Acto extra' : `Acto ${p.actId === 1 ? 'I' : p.actId === 2 ? 'II' : 'III'}`}`}
                    </span>
                    {unlocked ? (
                      <Newspaper className="w-3.5 h-3.5 text-[#e09f3e] shrink-0" />
                    ) : (
                      <Lock className="w-3.5 h-3.5 text-[#75695d] shrink-0" />
                    )}
                  </div>
                  <div
                    className={`text-sm font-semibold leading-snug ${
                      unlocked ? 'text-[#f3ece2]' : 'text-[#9b8d7e]'
                    }`}
                  >
                    {unlocked
                      ? p.title
                      : p.isInteractiveClipping
                        ? 'Documento histórico sin examinar'
                        : 'Documento de archivo sin recoger'}
                  </div>
                  <div className="text-[11px] text-[#9b8d7e] mt-1">
                    {unlocked ? p.dateLabel : p.locationHint}
                  </div>
                </button>
              );
            })}

            {showEpilogueEntry && (
              <button
                type="button"
                onClick={() => setSelectedId(EPILOGUE_ITEM_ID)}
                className={`w-full text-left p-3 rounded-md border transition-colors cursor-pointer ${
                  isEpilogueSelected
                    ? 'bg-[#222933] border-[#e09f3e]/75'
                    : epilogueUnlocked
                      ? 'bg-[#171d26] hover:bg-[#1f2631] border-[#e09f3e]/25'
                      : 'bg-[#14110f] hover:bg-[#1a1512] border-[#f3ece2]/8 opacity-80'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px] mb-1">
                  <span className={epilogueUnlocked ? 'text-[#e09f3e] font-semibold' : 'text-[#8c7e70]'}>
                    {epilogueUnlocked ? 'Epílogo · Canal Beagle' : 'Epílogo sellado · Acto III'}
                  </span>
                  {epilogueUnlocked ? (
                    <ScrollText className="w-3.5 h-3.5 text-[#e09f3e] shrink-0" />
                  ) : (
                    <Lock className="w-3.5 h-3.5 text-[#75695d] shrink-0" />
                  )}
                </div>
                <div
                  className={`text-sm font-semibold leading-snug ${
                    epilogueUnlocked ? 'text-[#f3ece2]' : 'text-[#9b8d7e]'
                  }`}
                >
                  {epilogueUnlocked ? HISTORICAL_EPILOGUE.title : 'Epílogo histórico (1918–1956)'}
                </div>
                <div className="text-[11px] text-[#9b8d7e] mt-1">
                  {epilogueUnlocked ? 'Noviembre de 1918 – 1956' : 'Completa el Acto III para desbloquear'}
                </div>
              </button>
            )}
          </div>

          {/* Right: Broadsheet, Historical Note & Epilogue Reader */}
          <div className="md:col-span-7 p-4 sm:p-6 md:overflow-y-auto bg-[#13100e]">
            {isEpilogueSelected ? (
              epilogueUnlocked ? (
                <article className="space-y-4">
                  <div className="text-xs font-semibold text-[#e09f3e]">
                    {HISTORICAL_EPILOGUE.subtitle}
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#f3ece2] leading-tight">
                    {HISTORICAL_EPILOGUE.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#d5e0ec] leading-relaxed">
                    {HISTORICAL_EPILOGUE.intro}
                  </p>
                  <div className="bg-[#10161e] border border-[#e09f3e]/25 rounded-md p-4 space-y-3 text-sm text-[#cdd9e6] leading-relaxed">
                    <div className="font-display text-base font-bold text-[#e09f3e]">
                      Lo que ocurrió después (1918–1956)
                    </div>
                    {HISTORICAL_EPILOGUE.sections.map((sec) => (
                      <p key={sec.period}>
                        <span className="font-semibold text-[#f3ece2]">{sec.period}:</span>{' '}
                        {sec.text}
                      </p>
                    ))}
                  </div>
                </article>
              ) : (
                <div className="h-full min-h-[220px] flex flex-col items-center justify-center text-center px-4 py-8">
                  <div className="w-12 h-12 rounded-md bg-[#221c18] border border-[#f3ece2]/15 flex items-center justify-center text-[#9b8d7e] mb-3">
                    <Lock className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#f3ece2] mb-2">
                    Epílogo histórico sellado
                  </h3>
                  <p className="text-sm text-[#bfb2a1] max-w-md leading-relaxed">
                    Completa la evasión del Penal de Ushuaia en el Acto III para incorporar aquí el epílogo histórico completo de Simón Radowitzky (1918–1956).
                  </p>
                </div>
              )
            ) : selectedPamphlet && isSelectedUnlocked ? (
              <article className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#e09f3e] font-semibold">
                  <span>
                    {selectedPamphlet.actId === 4
                      ? 'Acto Extra'
                      : `Acto ${selectedPamphlet.actId === 1 ? 'I' : selectedPamphlet.actId === 2 ? 'II' : 'III'}`}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedPamphlet.publication}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#cbbda9] font-normal">{selectedPamphlet.dateLabel}</span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#f3ece2] leading-tight">
                  {selectedPamphlet.title}
                </h3>

                {/* Verified Primary Source Excerpt (shown only when a real verbatim quote is attributed) */}
                {selectedPamphlet.excerpt && (
                  <blockquote className="bg-[#f0e3ca] text-[#1f1914] border-l-4 border-[#c82828] rounded-r-md px-4 py-3 shadow-inner">
                    <div className="text-[10px] uppercase tracking-wider font-bold text-[#8a231c] mb-1">
                      {selectedPamphlet.quoteSource ?? `Cita textual · ${selectedPamphlet.publication}`}
                    </div>
                    <p className="font-display italic text-sm sm:text-base leading-relaxed">
                      {selectedPamphlet.excerpt}
                    </p>
                  </blockquote>
                )}

                {/* Real Working-Class History Context */}
                <p className="pt-1 text-sm sm:text-[15px] text-[#ded3c3] leading-relaxed">
                  {selectedPamphlet.historicalNote}
                </p>
              </article>
            ) : (
              <div className="h-full min-h-[220px] flex flex-col items-center justify-center text-center px-4 py-8">
                <div className="w-12 h-12 rounded-md bg-[#221c18] border border-[#f3ece2]/15 flex items-center justify-center text-[#9b8d7e] mb-3">
                  <Lock className="w-5 h-5" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#f3ece2] mb-2">
                  Documento aún no recuperado
                </h3>
                <p className="text-sm text-[#bfb2a1] max-w-md leading-relaxed mb-3">
                  Explora los balcones, tejados y cornisas a lo largo de la campaña para recoger los panfletos impresos de la época y desbloquear sus crónicas históricas.
                </p>
                {selectedPamphlet && (
                  <div className="text-xs font-mono text-[#e09f3e] bg-[#1e1814] border border-[#e09f3e]/30 rounded-md px-3 py-1.5">
                    Pista: {selectedPamphlet.locationHint}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6 [@media(max-height:500px)]:py-2 border-t border-[#f3ece2]/12 bg-[#120f0d]">
          <span className="text-xs text-[#9b8d7e] hidden sm:inline">
            Los panfletos y el epílogo quedan guardados en tu archivo permanente.
          </span>
          <button
            type="button"
            onClick={onClose}
            className="ml-auto inline-flex items-center gap-2 px-4 py-2 min-h-[38px] text-xs font-semibold text-[#f3ece2] bg-[#b52222] hover:bg-[#c82828] rounded-md cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{closeLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
