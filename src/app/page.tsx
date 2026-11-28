'use client';

import React, { useEffect, useRef, useState } from 'react';
import ScmLogo from '../components/ScmLogo';
import MaterialSelector from '../components/MaterialSelector';
import PeriodicTable from '../components/PeriodicTable';
import TagSelector from '../components/TagSelector';
import MoleculeVisualizer from '../components/MoleculeVisualizer';
import { MaterialType, GeneratedMaterial } from '../lib/types';
import { PLASTIC_ELEMENTS, getForbiddenElements, validateSelectionFeasibility } from '../lib/data';
import { 
  Sparkles, 
  FlaskConical, 
  CheckCircle, 
  RefreshCw,
  ShieldAlert,
  Search,
  FileText,
  Copy,
  FileJson,
  TrendingUp,
  Award,
  Menu,
  X,
  Trash2,
  Bookmark
} from 'lucide-react';

export default function App() {
  // Application states
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  const [materialType, setMaterialType] = useState<MaterialType>('Polímeros');
  const [selectedElements, setSelectedElements] = useState<string[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [combinations, setCombinations] = useState<GeneratedMaterial[]>([]);
  const [selectedCandidate, setSelectedCandidate] = useState<GeneratedMaterial | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generationStep, setGenerationStep] = useState<string>('');
  const [generationError, setGenerationError] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [hoveredTagId, setHoveredTagId] = useState<string | null>(null);
  
  const [notebook, setNotebook] = useState<Record<string, { note: string; material: GeneratedMaterial; updatedAt: string }>>({});
  const [activeNotes, setActiveNotes] = useState<string>('');
  const [savedPolymers, setSavedPolymers] = useState<Record<string, GeneratedMaterial>>({});
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [drawerTab, setDrawerTab] = useState<'polymers' | 'notes'>('polymers');
  const [isHydrated, setIsHydrated] = useState<boolean>(false);

  // Rastrea las fórmulas ya entregadas en esta sesión, para que "Explorar nuevas
  // combinaciones" nunca repita una fórmula ya vista mientras la selección no cambie.
  // Se reinicia automáticamente cuando el usuario cambia los elementos o las etiquetas.
  const usedFormulasRef = useRef<Set<string>>(new Set());
  const lastSelectionKeyRef = useRef<string>('');
  const workerRef = useRef<Worker | null>(null);

  useEffect(() => {
    try {
      const savedPolymersData = localStorage.getItem('scm_saved_polymers');
      if (savedPolymersData) {
        const parsed: unknown = JSON.parse(savedPolymersData);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          setSavedPolymers(parsed as Record<string, GeneratedMaterial>);
        }
      }
    } catch (error) {
      console.error('No se pudieron cargar los polímeros guardados.', error);
    }

    try {
      const notebookData = localStorage.getItem('scm_notebook');
      if (notebookData) {
        const parsed: unknown = JSON.parse(notebookData);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          setNotebook(parsed as Record<string, { note: string; material: GeneratedMaterial; updatedAt: string }>);
        }
      }
    } catch (error) {
      console.error('No se pudieron cargar las notas guardadas.', error);
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem('scm_saved_polymers', JSON.stringify(savedPolymers));
    } catch (error) {
      console.error('No se pudieron guardar los polímeros en el almacenamiento local.', error);
    }
  }, [savedPolymers, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem('scm_notebook', JSON.stringify(notebook));
    } catch (error) {
      console.error('No se pudieron guardar las notas en el almacenamiento local.', error);
    }
  }, [notebook, isHydrated]);

  useEffect(() => {
    if (hasStarted) return;

    const handleStartKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Enter' || event.code === 'Space') {
        event.preventDefault();
        setHasStarted(true);
      }
    };

    window.addEventListener('keydown', handleStartKeyDown);
    return () => window.removeEventListener('keydown', handleStartKeyDown);
  }, [hasStarted]);

  const getSelectionKey = () =>
    JSON.stringify([...selectedElements].sort()) + '|' + JSON.stringify([...selectedTags].sort());

  const resetExplorationIfSelectionChanged = () => {
    const key = getSelectionKey();
    if (key !== lastSelectionKeyRef.current) {
      usedFormulasRef.current = new Set();
      lastSelectionKeyRef.current = key;
    }
  };

  const createMaterialWorker = () => new Worker(new URL('../worker.ts', import.meta.url));
  const selectionFeasibility = validateSelectionFeasibility(selectedElements, selectedTags);

  useEffect(() => {
    return () => {
      workerRef.current?.terminate();
      workerRef.current = null;
    };
  }, []);

  // Update active notes when selected candidate changes
  useEffect(() => {
    if (selectedCandidate) {
      setActiveNotes(notebook[selectedCandidate.formula]?.note || '');
    }
  }, [selectedCandidate, notebook]);

  // Handle toggling periodic table elements
  const handleToggleElement = (symbol: string) => {
    if (getForbiddenElements(selectedTags).includes(symbol)) return;
    if (selectedElements.includes(symbol)) {
      setSelectedElements(selectedElements.filter(s => s !== symbol));
    } else {
      setSelectedElements([...selectedElements, symbol]);
    }
  };

  // Handle toggling property tags with thermomechanical exclusivity
  const handleToggleTag = (tagId: string) => {
    const exclusivePairs: Record<string, string[]> = {
      strong: ['flexible'],
      flexible: ['strong'],
      lightweight: ['high-density'],
      'high-density': ['lightweight']
    };

    const oppositeTags = exclusivePairs[tagId] || [];

    const nextTags = selectedTags.includes(tagId)
      ? selectedTags.filter(t => t !== tagId)
      : [...selectedTags.filter(t => !oppositeTags.includes(t)), tagId];
    setSelectedTags(nextTags);
    const forbidden = new Set(getForbiddenElements(nextTags));
    setSelectedElements(prev => prev.filter(symbol => !forbidden.has(symbol)));
  };

  const updateCandidateNote = (candidate: GeneratedMaterial, value: string) => {
    setNotebook(prev => {
      if (value.trim() === '') {
        const updated = { ...prev };
        delete updated[candidate.formula];
        return updated;
      }

      return {
        ...prev,
        [candidate.formula]: {
          note: value,
          material: candidate,
          updatedAt: new Date().toLocaleDateString()
        }
      };
    });
  };

  // Save current note to state
  const handleSaveNote = () => {
    if (!selectedCandidate) return;
    updateCandidateNote(selectedCandidate, activeNotes);
    
    // Simple visual feedback
    const btn = document.getElementById('save-note-btn');
    if (btn) {
      const originalText = btn.innerHTML;
      btn.innerHTML = '¡Notas Guardadas!';
      setTimeout(() => {
        btn.innerHTML = originalText;
      }, 1500);
    }
  };

  // Toggle saving candidates for later research
  const handleToggleSaveCandidate = (candidate: GeneratedMaterial) => {
    setSavedPolymers(prev => {
      const updated = { ...prev };
      if (updated[candidate.formula]) {
        delete updated[candidate.formula];
      } else {
        updated[candidate.formula] = candidate;
      }
      return updated;
    });
  };

  // Main synthesis triggers to find new possible combinations
  const handleExploreCombinations = () => {
    if (!selectionFeasibility.viable) {
      setGenerationError(selectionFeasibility.reason || 'La selección actual no es viable.');
      return;
    }

    setGenerationError('');
    workerRef.current?.terminate();
    workerRef.current = null;
    resetExplorationIfSelectionChanged();
    setIsGenerating(true);

    setGenerationStep('Calculando combinaciones moleculares...');
    const worker = createMaterialWorker();
    workerRef.current = worker;
    worker.onmessage = (event: MessageEvent<GeneratedMaterial[]>) => {
      if (workerRef.current !== worker) return;

      const list = event.data;
      list.forEach(c => usedFormulasRef.current.add(c.formula));
      setCombinations(list);
      setIsGenerating(false);
      setGenerationStep('');
      if (list.length > 0) {
        setSelectedCandidate(list[0]);
      }

      worker.terminate();
      workerRef.current = null;
    };
    worker.onerror = () => {
      if (workerRef.current !== worker) return;

      setIsGenerating(false);
      setGenerationStep('');
      worker.terminate();
      workerRef.current = null;
    };
    worker.postMessage({
      selectedElements,
      selectedTags,
      excludeFormulas: Array.from(usedFormulasRef.current)
    });
  };

  // Copy candidate formula and metadata to clipboard
  const handleCopyDetails = () => {
    if (!selectedCandidate) return;
    const text = `Material: ${selectedCandidate.name}\nFórmula: ${selectedCandidate.formula}\nNombre Científico: ${selectedCandidate.scientificName}\nDescripción: ${selectedCandidate.description}\nAplicaciones: ${selectedCandidate.applications.join(', ')}`;
    navigator.clipboard.writeText(text);
    
    const btn = document.getElementById('copy-details-btn');
    if (btn) {
      const original = btn.innerHTML;
      btn.innerHTML = '¡Copiado!';
      setTimeout(() => {
        btn.innerHTML = original;
      }, 1500);
    }
  };

  // Export current list of 20 combinations as JSON
  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(combinations, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `scm_propuestas_materiales_${selectedElements.join('_')}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const hasInorganicWarning = selectedElements.some(s => !PLASTIC_ELEMENTS.includes(s));

  // Filter combinations based on search query
  const filteredCombinations = combinations.filter(item => {
    const query = searchQuery.toLowerCase();
    return (
      item.name.toLowerCase().includes(query) ||
      item.formula.toLowerCase().includes(query) ||
      item.scientificName.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query)
    );
  });
  const showEmptyCombinationsState = combinations.length === 0 && !isGenerating;
  const savedPolymerEntries = Object.values(savedPolymers);
  const notebookEntries = Object.entries(notebook);
  const savedItemCount = savedPolymerEntries.length + notebookEntries.length;

  return (
    <div
      onClick={() => {
        if (!hasStarted) setHasStarted(true);
      }}
      className={`min-h-screen bg-[#F9F9F9] dark:bg-black text-black dark:text-white font-sans selection:bg-neutral-800 selection:text-white pb-24 transition-colors duration-300 ${
        !hasStarted ? 'cursor-pointer overflow-hidden h-screen' : ''
      }`}
    >
      
      {/* Delicate premium top line */}
      <div className="h-1 w-full bg-neutral-200 dark:bg-neutral-800" />

      <button
        type="button"
        aria-label="Abrir Mi Laboratorio"
        onClick={() => setIsDrawerOpen(true)}
        className={`fixed top-5 left-5 z-40 bg-white dark:bg-neutral-950 border border-black/10 dark:border-white/15 rounded-lg p-2.5 shadow-sm hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-opacity duration-500 cursor-pointer ${
          hasStarted ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <Menu className="w-5 h-5" />
        {savedItemCount > 0 && (
          <span className="absolute -top-1.5 -right-1.5 min-w-4 h-4 rounded-full bg-black dark:bg-white text-white dark:text-black text-[9px] font-mono flex items-center justify-center px-1">
            {savedItemCount}
          </span>
        )}
      </button>

      {isDrawerOpen && (
        <>
          <button
            type="button"
            aria-label="Cerrar menú lateral"
            onClick={() => setIsDrawerOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 cursor-pointer"
          />
          <aside
            aria-label="Mi Laboratorio"
            className="fixed top-0 left-0 h-full w-full max-w-sm bg-white dark:bg-neutral-950 border-r border-black/10 dark:border-white/15 z-50 flex flex-col p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-black/10 dark:border-white/10 pb-5">
              <div>
                <h2 className="text-lg font-light tracking-wide">Mi Laboratorio</h2>
                <p className="mt-1 text-[10px] uppercase tracking-widest text-black/40 dark:text-white/40">
                  Polímeros y notas guardadas
                </p>
              </div>
              <button
                type="button"
                aria-label="Cerrar Mi Laboratorio"
                onClick={() => setIsDrawerOpen(false)}
                className="rounded-lg border border-black/10 dark:border-white/15 p-2 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setDrawerTab('polymers')}
                className={`rounded-lg border px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                  drawerTab === 'polymers'
                    ? 'bg-black text-white dark:bg-white dark:text-black border-transparent'
                    : 'border-black/10 dark:border-white/15 text-black/60 dark:text-white/60 hover:bg-neutral-100 dark:hover:bg-neutral-900'
                }`}
              >
                Polímeros Guardados ({savedPolymerEntries.length})
              </button>
              <button
                type="button"
                onClick={() => setDrawerTab('notes')}
                className={`rounded-lg border px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                  drawerTab === 'notes'
                    ? 'bg-black text-white dark:bg-white dark:text-black border-transparent'
                    : 'border-black/10 dark:border-white/15 text-black/60 dark:text-white/60 hover:bg-neutral-100 dark:hover:bg-neutral-900'
                }`}
              >
                Notas ({notebookEntries.length})
              </button>
            </div>

            <div className="mt-5 flex-1 overflow-y-auto space-y-3 pr-1">
              {drawerTab === 'polymers' ? (
                savedPolymerEntries.length === 0 ? (
                  <p className="py-10 text-center text-xs text-black/40 dark:text-white/40">
                    Aún no hay polímeros guardados.
                  </p>
                ) : (
                  savedPolymerEntries.map(polymer => (
                    <div
                      key={polymer.formula}
                      className="flex items-center gap-2 rounded-xl border border-black/10 dark:border-white/10 p-3"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCandidate(polymer);
                          setIsDrawerOpen(false);
                        }}
                        className="min-w-0 flex-1 text-left cursor-pointer"
                      >
                        <span className="block truncate text-xs font-semibold">{polymer.name}</span>
                        <span className="mt-1 block truncate font-mono text-[10px] text-black/45 dark:text-white/45">
                          {polymer.formula}
                        </span>
                      </button>
                      <button
                        type="button"
                        aria-label={`Quitar ${polymer.name} de polímeros guardados`}
                        onClick={() => setSavedPolymers(prev => {
                          const updated = { ...prev };
                          delete updated[polymer.formula];
                          return updated;
                        })}
                        className="shrink-0 rounded-md p-2 text-black/40 dark:text-white/40 hover:bg-red-500/10 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )
              ) : notebookEntries.length === 0 ? (
                <p className="py-10 text-center text-xs text-black/40 dark:text-white/40">
                  Aún no hay notas guardadas.
                </p>
              ) : (
                notebookEntries.map(([formula, entry]) => (
                  <div
                    key={formula}
                    className="flex items-start gap-2 rounded-xl border border-black/10 dark:border-white/10 p-3"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCandidate(entry.material);
                        setIsDrawerOpen(false);
                      }}
                      className="min-w-0 flex-1 text-left cursor-pointer"
                    >
                      <span className="block truncate text-xs font-semibold">{entry.material.name}</span>
                      <span className="mt-1 block truncate font-mono text-[10px] text-black/45 dark:text-white/45">
                        {entry.material.formula} · {entry.updatedAt}
                      </span>
                      <span className="mt-2 block line-clamp-3 text-xs leading-relaxed text-black/60 dark:text-white/60">
                        {entry.note}
                      </span>
                    </button>
                    <button
                      type="button"
                      aria-label={`Eliminar nota de ${entry.material.name}`}
                      onClick={() => setNotebook(prev => {
                        const updated = { ...prev };
                        delete updated[formula];
                        return updated;
                      })}
                      className="shrink-0 rounded-md p-2 text-black/40 dark:text-white/40 hover:bg-red-500/10 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </aside>
        </>
      )}

      {/* Elegant Editorial Header */}
      <header
        className={`container mx-auto px-6 flex flex-col items-center justify-center max-w-4xl relative transition-all duration-700 ease-out ${
          hasStarted
            ? 'min-h-0 pt-16 pb-8 scale-100'
            : 'min-h-[92vh] justify-center scale-105'
        }`}
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-all duration-1000 ease-out ${
            !hasStarted
              ? 'w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] opacity-100 scale-100 animate-pulse [animation-duration:4s]'
              : 'w-[200px] h-[200px] opacity-0 scale-50'
          }`}
          style={{
            background:
              'radial-gradient(circle, rgba(255,255,255,0.14) 0%, rgba(16,185,129,0.06) 45%, rgba(0,0,0,0) 72%)',
          }}
        />
        <ScmLogo size="lg" className="relative z-10 mb-4" animated={!hasStarted} />
        <p className="relative z-10 max-w-2xl text-center text-xs tracking-widest text-black/50 dark:text-white/50 uppercase leading-relaxed font-sans font-light mt-4">
          Buscador Predictivo de Nuevas Fórmulas & Ingeniería Molecular Avanzada
        </p>
        <p
          aria-hidden={hasStarted}
          className={`relative z-10 max-w-xl text-center text-xs tracking-[0.2em] uppercase text-black/60 dark:text-white/60 transition-all duration-500 ease-out ${
            hasStarted ? 'mt-0 max-h-0 opacity-0' : 'mt-8 max-h-10 opacity-100 animate-pulse'
          }`}
        >
          {!hasStarted && 'Bienvenido, para iniciar dé clic en cualquier lado'}
        </p>
      </header>

      {/* Main UI layout */}
      <main
        className={`container mx-auto px-6 max-w-7xl transition-all duration-700 delay-150 ease-out ${
          hasStarted
            ? 'mt-4 opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-10 pointer-events-none max-h-0 overflow-hidden mt-0'
        }`}
      >
        
        {/* Category selector / context tracker */}
        <section className="mb-10" id="material-category-section">
          <MaterialSelector selected={materialType} onChange={setMaterialType} />
        </section>

        {/* Content columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Side: Parameters, Triggers, and Directory list of 20 combinations (Span 7) */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Interactive Periodic Table */}
            <div id="periodic-table-section">
              <PeriodicTable 
                selectedElements={selectedElements}
                selectedTagIds={selectedTags}
                hoveredTagId={hoveredTagId}
                onToggleElement={handleToggleElement} 
              />
            </div>

            {/* Property tags */}
            <div id="tag-selector-section">
              <TagSelector 
                selectedTags={selectedTags} 
                onToggleTag={handleToggleTag} 
                setHoveredTagId={setHoveredTagId}
              />
            </div>

            {/* Exploration Activation */}
            <div className="flex flex-col gap-4">
              {hasInorganicWarning && (
                <div className="flex items-start gap-3 p-5 bg-yellow-500/5 dark:bg-yellow-500/10 border border-yellow-500/10 rounded-xl text-xs text-black/70 dark:text-white/70 font-sans">
                  <ShieldAlert className="w-4 h-4 shrink-0 text-yellow-600 dark:text-yellow-500 mt-0.5" strokeWidth={1.5} />
                  <div>
                    <span className="font-semibold uppercase tracking-wider text-[10px] block mb-1">Composición Atípica Detectada</span>
                    Has seleccionado elementos que no suelen conformar plásticos convencionales (metales o gases nobles). El simulador formulará híbridos organometálicos o redes de inclusión exóticas muy prometedoras.
                  </div>
                </div>
              )}

              <button
                id="synthesize-button"
                onClick={handleExploreCombinations}
                disabled={isGenerating || selectedElements.length === 0 || !selectionFeasibility.viable}
                className={`w-full relative py-4 px-8 rounded-lg bg-black hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-black font-sans uppercase tracking-[0.2em] text-xs font-semibold transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-3 cursor-pointer border border-transparent ${
                  !selectionFeasibility.viable ? 'opacity-50 cursor-not-allowed grayscale' : ''
                }`}
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" strokeWidth={1.5} />
                    <span className="animate-pulse tracking-widest">{generationStep}</span>
                  </>
                ) : (
                  <>
                    <FlaskConical className="w-4 h-4" strokeWidth={1.5} />
                    <span>EXPLORAR NUEVAS COMBINACIONES (20 PROPUESTAS)</span>
                    <Sparkles className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </>
                )}
              </button>
              {selectedElements.length > 0 && !selectionFeasibility.viable && (
                <p className="text-red-500 text-xs mt-2 animate-pulse">{selectionFeasibility.reason}</p>
              )}
              {generationError && selectionFeasibility.viable && (
                <p className="text-red-500 text-xs mt-2">{generationError}</p>
              )}
            </div>

            {/* Directory Card with 20 possible combinations list */}
            <div className="bg-white dark:bg-black/40 border border-black/5 dark:border-white/10 rounded-xl p-6 shadow-[0_4px_30px_rgba(0,0,0,0.02)] relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                <TrendingUp className="w-24 h-24 text-black dark:text-white" />
              </div>
              
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-black/5 dark:border-white/10 pb-4 mb-4">
                <div>
                  <h4 className="font-sans font-light text-black dark:text-white text-xs tracking-[0.15em] uppercase flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-black/60 dark:text-white/60" strokeWidth={1.5} />
                    Propuestas de Combinación Encontradas
                  </h4>
                  <p className="text-[10px] text-black/40 dark:text-white/40 font-mono uppercase mt-1">
                    Criterio: {selectedElements.join(' + ')} • {selectedTags.length} filtros
                  </p>
                </div>
                
                <button
                  onClick={handleExportJSON}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider text-black/60 dark:text-white/60 hover:text-black dark:hover:text-white border border-black/5 dark:border-white/5 rounded bg-neutral-50 hover:bg-neutral-100 dark:bg-neutral-900 dark:hover:bg-neutral-800 transition-colors cursor-pointer ${
                    showEmptyCombinationsState ? 'hidden' : ''
                  }`}
                >
                  <FileJson className="w-3 h-3" />
                  <span>Exportar Reporte (JSON)</span>
                </button>
              </div>

              {/* Search Bar inside list */}
              <div className={`relative mb-4 ${showEmptyCombinationsState ? 'hidden' : ''}`}>
                <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-black/30 dark:text-white/30" />
                <input
                  type="text"
                  placeholder="Filtrar por compuesto, fórmula o comportamiento técnico..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 text-xs bg-neutral-50 dark:bg-neutral-950 border border-black/5 dark:border-white/5 rounded-lg focus:outline-none focus:border-black/25 dark:focus:border-white/25 placeholder-black/30 dark:placeholder-white/30 font-sans"
                />
              </div>

              {/* Scrollable list container */}
              <div className={`max-h-[500px] overflow-y-auto divide-y divide-black/5 dark:divide-white/5 pr-1 space-y-1 scrollbar-thin scrollbar-thumb-black/10 dark:scrollbar-thumb-white/10 ${
                showEmptyCombinationsState ? 'hidden' : ''
              }`}>
                {filteredCombinations.length === 0 ? (
                  <div className="text-center py-10 text-xs text-black/40 dark:text-white/40 font-sans">
                    No se hallaron combinaciones que coincidan con el término &quot;{searchQuery}&quot;.
                  </div>
                ) : (
                  filteredCombinations.map((item, idx) => {
                    const isSelected = selectedCandidate?.id === item.id;
                    const isSaved = Boolean(savedPolymers[item.formula]);
                    return (
                      <div
                        key={item.id}
                        onClick={() => setSelectedCandidate(item)}
                        className={`p-3.5 rounded-lg flex items-center justify-between gap-4 transition-all duration-300 cursor-pointer group ${
                          isSelected
                            ? 'bg-black text-white dark:bg-white dark:text-black shadow-md'
                            : 'hover:bg-neutral-50 dark:hover:bg-neutral-900/40 text-black/80 dark:text-white/80'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          {/* Row Indicator */}
                          <span className={`font-mono text-[9px] w-5 text-right font-light shrink-0 ${isSelected ? 'text-white/60 dark:text-black/60' : 'text-black/30 dark:text-white/30'}`}>
                            {idx + 1}.
                          </span>
                          
                          {/* Main Title & IUPAC */}
                          <div className="min-w-0">
                            <span className="font-sans text-xs font-semibold block truncate">
                              {item.name}
                            </span>
                            <span className={`font-mono text-[9px] block truncate mt-0.5 ${isSelected ? 'text-white/70 dark:text-black/70' : 'text-black/40 dark:text-white/40'}`}>
                              IUPAC: {item.scientificName}
                            </span>
                          </div>
                        </div>

                        {/* Formula & Match Score Badge */}
                        <div className="flex items-center gap-3 shrink-0">
                          <span className={`font-mono text-xs font-bold px-2 py-0.5 rounded border ${
                            isSelected
                              ? 'bg-white/10 border-white/20 text-white dark:bg-black/10 dark:border-black/20 dark:text-black'
                              : 'bg-neutral-50 dark:bg-neutral-900 border-black/5 dark:border-white/5 text-black/90 dark:text-white/90'
                          }`}>
                            {item.formula}
                          </span>
                          
                          {/* Match percentage block */}
                          <div className="text-right shrink-0">
                            <span className={`font-mono text-[10px] font-bold block ${isSelected ? 'text-white' : 'text-emerald-600 dark:text-emerald-400'}`}>
                              {item.matchScore}%
                            </span>
                            <span className={`text-[8px] uppercase tracking-wider block ${isSelected ? 'text-white/60' : 'text-black/30 dark:text-white/30'}`}>
                              Match
                            </span>
                          </div>

                          {/* Quick Save Star */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleToggleSaveCandidate(item);
                            }}
                            className={`p-1 rounded hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors ${
                              isSaved ? 'text-yellow-500' : isSelected ? 'text-white/30 hover:text-white' : 'text-black/20 dark:text-white/20'
                            }`}
                            title={isSaved ? "Compuesto guardado" : "Guardar para investigar posteriormente"}
                          >
                            <Bookmark className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {showEmptyCombinationsState && (
                <ol className="space-y-4 py-5 text-xs text-black/50 dark:text-white/50 font-sans">
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-emerald-700 dark:text-emerald-400">01</span>
                    <span>Seleccione elementos base en la Tabla Periódica.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-emerald-700 dark:text-emerald-400">02</span>
                    <span>(Opcional) Active etiquetas de propiedades técnicas.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-emerald-700 dark:text-emerald-400">03</span>
                    <span>Presione &quot;Explorar Nuevas Combinaciones&quot;.</span>
                  </li>
                </ol>
              )}
            </div>

          </div>

          {/* Right Side: Active Candidate Detailed Analysis (Span 5) */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* SVG Molecular Bonds Visualizer for active candidate */}
            <div id="visualizer-card-section">
              {selectedCandidate ? (
                <MoleculeVisualizer
                  nodes={selectedCandidate.molecularStructure.nodes}
                  links={selectedCandidate.molecularStructure.links}
                  materialName={selectedCandidate.name}
                  formula={selectedCandidate.formula}
                />
              ) : (
                <div className="bg-white dark:bg-black/40 border border-black/5 dark:border-white/10 rounded-xl p-10 min-h-[420px] flex flex-col items-center justify-center text-center relative overflow-hidden">
                  <div className="absolute inset-12 rounded-full bg-emerald-500/5 blur-3xl" />
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 180 180"
                    className="relative w-48 h-48 mb-8 text-black/20 dark:text-white/20"
                  >
                    <g className="origin-center animate-spin [animation-duration:24s]">
                      <ellipse cx="90" cy="90" rx="66" ry="32" fill="none" stroke="currentColor" strokeWidth="1" />
                    </g>
                    <g className="origin-center animate-spin [animation-duration:32s] [animation-direction:reverse]">
                      <ellipse cx="90" cy="90" rx="48" ry="68" fill="none" stroke="currentColor" strokeWidth="1" />
                    </g>
                    <g stroke="currentColor" strokeOpacity="0.35" strokeWidth="1">
                      <path d="M90 90 43 58M90 90 137 58M90 90 43 122M90 90 137 122M90 90 90 32M90 90 90 148" />
                    </g>
                    <circle cx="90" cy="90" r="7" className="fill-emerald-600/80 dark:fill-emerald-400/80 animate-pulse" />
                    <circle cx="43" cy="58" r="4" className="fill-neutral-500/70 dark:fill-neutral-300/70 animate-pulse" />
                    <circle cx="137" cy="58" r="4" className="fill-neutral-500/70 dark:fill-neutral-300/70 animate-pulse" />
                    <circle cx="43" cy="122" r="4" className="fill-neutral-500/70 dark:fill-neutral-300/70 animate-pulse" />
                    <circle cx="137" cy="122" r="4" className="fill-neutral-500/70 dark:fill-neutral-300/70 animate-pulse" />
                    <circle cx="90" cy="32" r="3" className="fill-emerald-600/60 dark:fill-emerald-400/60 animate-pulse" />
                    <circle cx="90" cy="148" r="3" className="fill-emerald-600/60 dark:fill-emerald-400/60 animate-pulse" />
                  </svg>
                  <h3 className="text-black/70 dark:text-white/70 uppercase tracking-[0.2em] text-xs font-semibold">
                    Motor Molecular en Espera
                  </h3>
                  <p className="mt-3 max-w-sm text-xs leading-relaxed text-black/40 dark:text-white/40">
                    Seleccione elementos en la tabla periódica y defina las propiedades requeridas para sintetizar nuevas estructuras 3D.
                  </p>
                </div>
              )}
            </div>

            {/* Specifications Card */}
            {selectedCandidate && (
              <div 
                id="result-specifications"
                className={`bg-white dark:bg-black/40 border border-black/5 dark:border-white/10 rounded-xl p-8 shadow-[0_4px_30px_rgba(0,0,0,0.02)] transition-all duration-300 ${
                  isGenerating ? 'opacity-30 scale-[0.99]' : 'opacity-100 scale-100'
                }`}
              >
                {/* Header */}
                <div className="border-b border-black/5 dark:border-white/10 pb-5 mb-5 relative">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[9px] font-sans uppercase tracking-[0.2em] text-black/40 dark:text-white/40 font-semibold">
                      Compuesto Propuesto Seleccionado
                    </span>
                    <span className="px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-emerald-700 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-950/20 border border-emerald-200/20 rounded">
                      Id: {selectedCandidate.id.toUpperCase()}
                    </span>
                  </div>
                  
                  <div className="flex flex-col gap-1 mt-2">
                    <h2 className="font-sans font-light text-2xl text-black dark:text-white tracking-wide">
                      {selectedCandidate.name}
                    </h2>
                    <div className="flex items-center justify-between gap-4 mt-2">
                      <span className="font-mono text-lg font-bold text-black dark:text-white bg-neutral-50 dark:bg-neutral-900 px-3 py-1 rounded border border-black/5 dark:border-white/5 select-all">
                        {selectedCandidate.formula}
                      </span>
                      <span className="font-mono text-xs text-black/40 dark:text-white/40 italic">
                        IUPAC: {selectedCandidate.scientificName}
                      </span>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="flex gap-2 mt-4">
                    <button
                      id="copy-details-btn"
                      onClick={handleCopyDetails}
                      className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 text-[9px] font-mono uppercase tracking-wider text-black/60 dark:text-white/60 hover:text-black dark:hover:text-white border border-black/5 dark:border-white/5 rounded bg-neutral-50 hover:bg-neutral-100 dark:bg-neutral-900 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                    >
                      <Copy className="w-3 h-3" />
                      <span>Copiar Datos</span>
                    </button>
                    <button
                      onClick={() => handleToggleSaveCandidate(selectedCandidate)}
                      className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 text-[9px] font-mono uppercase tracking-wider border rounded transition-colors cursor-pointer ${
                        Boolean(savedPolymers[selectedCandidate.formula])
                          ? 'bg-yellow-500/10 border-yellow-500/20 text-yellow-600 dark:text-yellow-400'
                          : 'bg-neutral-50 hover:bg-neutral-100 dark:bg-neutral-900 dark:hover:bg-neutral-800 border-black/5 dark:border-white/5 text-black/60 dark:text-white/60'
                      }`}
                    >
                      <Bookmark className="w-3 h-3" />
                      <span>{savedPolymers[selectedCandidate.formula] ? 'Guardado' : 'Guardar Compuesto'}</span>
                    </button>
                  </div>
                </div>

                {/* Macromolecular analysis */}
                <div className="mb-6">
                  <h5 className="text-[10px] font-sans uppercase tracking-[0.2em] text-black/40 dark:text-white/40 font-semibold mb-2">
                    Análisis & Viabilidad Atómica
                  </h5>
                  <p className="text-xs text-black/70 dark:text-white/70 leading-relaxed font-sans">
                    {selectedCandidate.description}
                  </p>
                </div>

                {/* Industrial Applications */}
                <div className="mb-8">
                  <h5 className="text-[10px] font-sans uppercase tracking-[0.2em] text-black/40 dark:text-white/40 font-semibold mb-3">
                    Líneas de Investigación Recomendadas
                  </h5>
                  <div className="space-y-2">
                    {selectedCandidate.applications.map((app, idx) => (
                      <div key={idx} className="flex items-center gap-2.5 text-xs text-black/70 dark:text-white/70">
                        <CheckCircle className="w-3.5 h-3.5 text-black/50 dark:text-white/50 shrink-0" strokeWidth={1.5} />
                        <span className="font-sans">{app}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Professional's Investigative Notebook */}
                <div className="mb-8 border-t border-black/5 dark:border-white/10 pt-6">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h5 className="text-[10px] font-sans uppercase tracking-[0.2em] text-black/40 dark:text-white/40 font-semibold flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5" />
                      Cuaderno del Profesional / Hipótesis
                    </h5>
                    <button
                      id="save-note-btn"
                      onClick={handleSaveNote}
                      className="px-2 py-0.5 text-[8px] font-mono uppercase tracking-wider text-black dark:text-white border border-black/10 dark:border-white/10 hover:bg-neutral-50 dark:hover:bg-neutral-900 rounded cursor-pointer transition-colors"
                    >
                      Guardar Notas
                    </button>
                  </div>
                  <textarea
                    rows={3}
                    placeholder="Escriba aquí notas de investigación, hipótesis sintéticas o resultados de simulación para esta fórmula..."
                    value={activeNotes}
                    onChange={(e) => {
                      const value = e.target.value;
                      setActiveNotes(value);
                      updateCandidateNote(selectedCandidate, value);
                    }}
                    className="w-full p-3 text-xs bg-neutral-50 dark:bg-neutral-950 border border-black/5 dark:border-white/5 rounded-lg focus:outline-none focus:border-black/25 dark:focus:border-white/25 placeholder-black/30 dark:placeholder-white/30 font-mono resize-none leading-relaxed"
                  />
                </div>

                {/* Property sliders */}
                <div className="border-t border-black/5 dark:border-white/10 pt-6 space-y-5">
                  <h5 className="text-[10px] font-sans uppercase tracking-[0.2em] text-black/40 dark:text-white/40 font-semibold">
                    Propiedades Estimadas del Modelo
                  </h5>

                  {/* Prop 1: Cost */}
                  <div>
                    <div className="flex justify-between text-xs font-sans mb-1.5">
                      <span className="text-black/50 dark:text-white/50">Viabilidad de Costo</span>
                      <span className="font-mono text-[11px] text-black/70 dark:text-white/70">
                        {selectedCandidate.properties.costScore >= 75 ? 'Óptima (Bajo Coste)' : selectedCandidate.properties.costScore >= 45 ? 'Media' : 'Elevada (Premium)'}
                      </span>
                    </div>
                    <div className="h-1 w-full bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-black dark:bg-white transition-all duration-1000" 
                        style={{ width: `${selectedCandidate.properties.costScore}%` }}
                      />
                    </div>
                  </div>

                  {/* Prop 2: Tensile Strength */}
                  <div>
                    <div className="flex justify-between text-xs font-sans mb-1.5">
                      <span className="text-black/50 dark:text-white/50">Resistencia a la Tracción Estimada</span>
                      <span className="font-mono text-[11px] text-black/70 dark:text-white/70">
                        {selectedCandidate.properties.tensileStrength} MPa
                      </span>
                    </div>
                    <div className="h-1 w-full bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-black dark:bg-white transition-all duration-1000" 
                        style={{ width: `${Math.min(100, (selectedCandidate.properties.tensileStrength / 130) * 100)}%` }}
                      />
                    </div>
                  </div>

                  {/* Prop 3: Fire Resistance */}
                  <div>
                    <div className="flex justify-between text-xs font-sans mb-1.5">
                      <span className="text-black/50 dark:text-white/50">Resistencia al Fuego</span>
                      <span className="font-mono text-[11px] text-black/70 dark:text-white/70">
                        {selectedCandidate.properties.fireResistance}%
                      </span>
                    </div>
                    <div className="h-1 w-full bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-black dark:bg-white transition-all duration-1000" 
                        style={{ width: `${selectedCandidate.properties.fireResistance}%` }}
                      />
                    </div>
                  </div>

                  {/* Prop 4: Biodegradability */}
                  <div>
                    <div className="flex justify-between text-xs font-sans mb-1.5">
                      <span className="text-black/50 dark:text-white/50">Biodegradabilidad Estimada</span>
                      <span className="font-mono text-[11px] text-black/70 dark:text-white/70">
                        {selectedCandidate.properties.biodegradability}%
                      </span>
                    </div>
                    <div className="h-1 w-full bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-black dark:bg-white transition-all duration-1000" 
                        style={{ width: `${selectedCandidate.properties.biodegradability}%` }}
                      />
                    </div>
                  </div>

                  {/* Prop 5: Flexibility */}
                  <div>
                    <div className="flex justify-between text-xs font-sans mb-1.5">
                      <span className="text-black/50 dark:text-white/50">Flexibilidad / Elasticidad</span>
                      <span className="font-mono text-[11px] text-black/70 dark:text-white/70">
                        {selectedCandidate.properties.flexibility}%
                      </span>
                    </div>
                    <div className="h-1 w-full bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-black dark:bg-white transition-all duration-1000" 
                        style={{ width: `${selectedCandidate.properties.flexibility}%` }}
                      />
                    </div>
                  </div>
                </div>

              </div>
            )}

          </div>

        </div>

      </main>

      {/* Clean Minimalist Editorial Footer */}
      <footer
        className={`container mx-auto px-6 text-center text-[10px] font-sans uppercase tracking-[0.2em] text-black/30 dark:text-white/30 space-y-2 max-w-4xl transition-all duration-700 delay-150 ease-out ${
          hasStarted
            ? 'mt-24 opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-10 pointer-events-none max-h-0 overflow-hidden mt-0'
        }`}
      >
        <p>© 2026 SCM - Software de Creación de Materiales. Todos los derechos reservados.</p>
        <p className="opacity-60 lowercase font-light italic normal-case tracking-normal">Modelado atómico predictivo con fines científicos y simulación experimental de polímeros.</p>
      </footer>
    </div>
  );
}
