import React from 'react';
import { Check, Copy, X } from 'lucide-react';
import { AuditLogEntry } from '../../types';
import { useModalDialog } from '../../hooks/useModalDialog';

interface AuditLogDetailModalProps {
  selectedLog: AuditLogEntry | null;
  onClose: () => void;
  onCopyRequestId: (requestId: string) => void;
  copiedRequestId: boolean;
  getActionLabel: (action: string) => string;
  getActionBadgeClass: (action: string) => string;
}

function formatJsonBlock(raw: string): string {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return '-';
  try {
    const parsed = JSON.parse(trimmed);
    return JSON.stringify(parsed, null, 2);
  } catch {
    return trimmed;
  }
}

export const AuditLogDetailModal: React.FC<AuditLogDetailModalProps> = ({
  selectedLog,
  onClose,
  onCopyRequestId,
  copiedRequestId,
  getActionLabel,
  getActionBadgeClass
}) => {
  const dialogRef = useModalDialog(Boolean(selectedLog), onClose);
  if (!selectedLog) return null;

  return (
      {/* Detail JSON Comparison Modal */}
      {(
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => onClose()}
        >
          <div
            ref={detailDialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="audit-detail-title"
            className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-slate-800 flex items-start justify-between gap-3">
              <div>
                <h3 id="audit-detail-title" className="text-base font-bold text-white flex items-center gap-2 flex-wrap">
                  <span>Detail Log Audit</span>
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold border ${getActionBadgeClass(
                      selectedLog.aksi
                    )}`}
                  >
                    {getActionLabel(selectedLog.aksi)}
                  </span>
                </h3>
                <p className="text-xs text-slate-400 font-mono mt-1">
                  {selectedLog.timestamp || '-'} • {selectedLog.username || '-'} ({selectedLog.role || '-'})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLog(null)}
                aria-label="Tutup modal detail audit"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-4">
              {/* Metadata summary */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 block">Request ID</span>
                  <div className="flex items-center justify-between gap-2 mt-1">
                    <span className="font-mono text-cyan-300 break-all">{selectedLog.requestId || '-'}</span>
                    {selectedLog.requestId && (
                      <button
                        type="button"
                        onClick={() => void onCopyRequestId(selectedLog.requestId)}
                        className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 shrink-0 cursor-pointer"
                        title="Salin Request ID"
                      >
                        {copiedRequestId ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    )}
                  </div>
                </div>

                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 block">Target Entitas</span>
                  <div className="font-mono text-white mt-1 break-all">
                    {selectedLog.entityType || '-'}
                    {selectedLog.entityId ? ` / ${selectedLog.entityId}` : ''}
                  </div>
                </div>
              </div>

              {selectedLog.alasan && (
                <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3 text-xs">
                  <span className="text-[10px] uppercase tracking-wider text-amber-300 font-semibold block">Alasan</span>
                  <p className="text-amber-100 mt-1 whitespace-pre-wrap break-words">{selectedLog.alasan}</p>
                </div>
              )}

              {/* Before vs After JSON */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden flex flex-col">
                  <div className="px-3 py-2 border-b border-slate-800 text-[11px] font-bold uppercase tracking-wider text-rose-300">
                    Sebelum
                  </div>
                  <pre className="p-3 text-[11px] font-mono text-slate-200 overflow-x-auto whitespace-pre-wrap break-words max-h-64">
                    {formatJsonBlock(selectedLog.sebelum)}
                  </pre>
                </div>

                <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden flex flex-col">
                  <div className="px-3 py-2 border-b border-slate-800 text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                    Sesudah
                  </div>
                  <pre className="p-3 text-[11px] font-mono text-slate-200 overflow-x-auto whitespace-pre-wrap break-words max-h-64">
                    {formatJsonBlock(selectedLog.sesudah)}
                  </pre>
                </div>
              </div>

              {/* Meta JSON */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                <div className="px-3 py-2 border-b border-slate-800 text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                  Meta
                </div>
                <pre className="p-3 text-[11px] font-mono text-slate-300 overflow-x-auto whitespace-pre-wrap break-words max-h-48">
                  {formatJsonBlock(selectedLog.meta)}
                </pre>
              </div>
            </div>

            <div className="px-5 py-3 border-t border-slate-800 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedLog(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
  );
};
