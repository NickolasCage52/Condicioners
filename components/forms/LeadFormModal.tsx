"use client";

import { LeadForm } from "./LeadForm";

interface LeadFormModalProps {
  source: string;
  onClose: () => void;
  title: string;
}

export function LeadFormModal({ source, onClose, title }: LeadFormModalProps) {
  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden
      />
      <div className="relative bg-white rounded-2xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-sand-900">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-sand-100 text-sand-600"
            aria-label="Закрыть"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <LeadForm
          source={source}
          onSuccess={onClose}
          buttonText={title}
          showArea={source === "tariff-basic"}
        />
      </div>
    </div>
  );
}
