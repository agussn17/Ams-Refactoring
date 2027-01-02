import React from 'react';
import { AlertTriangle, Ban } from 'lucide-react';
import { PaymentTransaction } from '../../types';
import { formatRupiah } from '../../utils/formatters';
import { useModalDialog } from '../../hooks/useModalDialog';

interface PaymentCancellationModalProps {
  cancelPromptTx: PaymentTransaction | null;
  cancelTxMonthKey: string | null;
  cancelIsClosedPeriod: boolean;
  cancelMinLen: number;
  cancelReasonInput: string;
  cancelAllowClosed: boolean;
  cancelError: string;
  trimmedCancelInput: string;
  isQuickCancelDisabled: boolean;
  onChangeCancelReason: (value: string) => void;
  onChangeCancelAllowClosed: (value: boolean) => void;
  onClose: () => void;
  onConfirm: () => void;
}

export const PaymentCancellationModal: React.FC<PaymentCancellationModalProps> = ({
  cancelPromptTx,
  cancelTxMonthKey,
  cancelIsClosedPeriod,
  cancelMinLen,
  cancelReasonInput,
  cancelAllowClosed,
  cancelError,
  trimmedCancelInput,
  isQuickCancelDisabled,
  onChangeCancelReason,
  onChangeCancelAllowClosed,
  onClose,
  onConfirm
}) => {
  const dialogRef = useModalDialog(Boolean(cancelPromptTx), onClose);
  if (!cancelPromptTx) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Batalkan Transaksi Pembayaran"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="bg-slate-800 border-2 border-rose-500/50 rounded-2xl max-w-md w-full p-5 space-y-4 shadow-2xl">
        <div className="flex items-center gap-2.5 text-rose-400">
          <Ban className="w-5 h-5 shrink-0" />
          <h4 className="font-bold text-base text-white">Batalkan Transaksi Pembayaran</h4>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed">
          Anda akan membatalkan transaksi <strong className="text-white font-mono">{cancelPromptTx.noTransaksi}</strong> atas nama <strong className="text-white">{cancelPromptTx.namaPelanggan}</strong> sebesar <strong className="text-emerald-400 font-mono">{formatRupiah(cancelPromptTx.jumlahBayar)}</strong>.
          Tagihan pelanggan akan otomatis dikembalikan ke saldo semula.
        </p>

        {cancelError && (
          <div className="p-2.5 bg-rose-500/15 border border-rose-500/40 rounded-xl text-[11px] text-rose-200 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{cancelError}</span>
          </div>
        )}

        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="block text-xs font-semibold text-slate-300">
              Alasan Pembatalan Transaksi *
            </label>
            <span className={`text-[10px] font-mono ${trimmedCancelInput.length >= cancelMinLen ? 'text-emerald-400' : 'text-amber-300'}`}>
              {trimmedCancelInput.length}/{cancelMinLen} min
            </span>
          </div>
          <input
            type="text"
            value={cancelReasonInput}
            onChange={(e) => onChangeCancelReason(e.target.value)}
            placeholder={`Contoh: Salah input jumlah (min. ${cancelMinLen} karakter)...`}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-rose-400"
            required
          />
        </div>

        {cancelIsClosedPeriod && (
          <div className="p-3 bg-amber-500/15 border border-amber-500/50 rounded-xl space-y-1.5 text-[11px] text-amber-200">
            <p className="font-semibold flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Transaksi berada pada periode tertutup ({cancelTxMonthKey}).</span>
            </p>
            <label className="flex items-start gap-2 text-amber-100 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={cancelAllowClosed}
                onChange={(e) => onChangeCancelAllowClosed(e.target.checked)}
                className="mt-0.5 accent-amber-500"
              />
              <span>
                Saya memahami transaksi ini berada pada periode tertutup ({cancelTxMonthKey}) dan tetap ingin membatalkannya (wajib alasan min. 15 karakter).
              </span>
            </label>
          </div>
        )}

        <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-700">
          <button
            type="button"
            onClick={onClose}
            className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-700 hover:bg-slate-600 text-slate-200"
          >
            Batal
          </button>
          <button
            type="button"
            disabled={isQuickCancelDisabled}
            onClick={onConfirm}
            className="px-4 py-1.5 rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-500 disabled:bg-slate-700 disabled:text-slate-400 disabled:cursor-not-allowed text-white flex items-center gap-1.5"
          >
            <Ban className="w-3.5 h-3.5" />
            <span>Ya, Batalkan Transaksi</span>
          </button>
        </div>
      </div>
    </div>
  );
};
