import { FileText, ArrowRight } from 'lucide-react';
import { PermitType } from '../lib/supabase';

interface FormData {
  requester: string;
  department: string;
  work_executor: string;
  responsible_person: string;
  work_location: string;
  work_description: string;
  work_date: string;
  duration: string;
}

interface PermitFormPage1Props {
  permitType: PermitType;
  formData: FormData;
  onUpdate: (data: Partial<FormData>) => void;
  onNext: () => void;
  onBack: () => void;
}

const PERMIT_LABELS = {
  fire: 'Permis de feu',
  height: 'Travail en hauteur',
  confined_space: 'Espace confiné',
};

export default function PermitFormPage1({
  permitType,
  formData,
  onUpdate,
  onNext,
  onBack,
}: PermitFormPage1Props) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext();
  };

  const isFormValid = () => {
    return (
      formData.requester &&
      formData.department &&
      formData.work_executor &&
      formData.responsible_person &&
      formData.work_location &&
      formData.work_description &&
      formData.work_date &&
      formData.duration
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-slate-700 to-slate-800 text-white p-6">
            <div className="flex items-center space-x-3 mb-2">
              <FileText className="w-6 h-6" />
              <h1 className="text-2xl font-bold">Demande de permis</h1>
            </div>
            <p className="text-slate-300">Étape 1/2 - Informations générales</p>
          </div>

          <form onSubmit={handleSubmit} className="p-8">
            <div className="mb-6 p-4 bg-slate-100 rounded-lg">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Type de permis
              </label>
              <input
                type="text"
                value={PERMIT_LABELS[permitType]}
                readOnly
                className="w-full px-4 py-2 border border-slate-300 rounded-lg bg-slate-50 text-slate-700 font-medium cursor-not-allowed"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Demandeur <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.requester}
                  onChange={(e) => onUpdate({ requester: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Département / Service <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.department}
                  onChange={(e) => onUpdate({ department: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Exécutant des travaux <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.work_executor}
                  onChange={(e) => onUpdate({ work_executor: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Responsable <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.responsible_person}
                  onChange={(e) =>
                    onUpdate({ responsible_person: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Lieu des travaux <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.work_location}
                  onChange={(e) => onUpdate({ work_location: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  value={formData.work_date}
                  onChange={(e) => onUpdate({ work_date: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Description des travaux <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={formData.work_description}
                  onChange={(e) =>
                    onUpdate({ work_description: e.target.value })
                  }
                  rows={4}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent resize-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Durée / Horaires <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.duration}
                  onChange={(e) => onUpdate({ duration: e.target.value })}
                  placeholder="Ex: 08:00 - 17:00"
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                  required
                />
              </div>
            </div>

            <div className="mt-8 flex justify-between">
              <button
                type="button"
                onClick={onBack}
                className="px-6 py-3 border-2 border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
              >
                Retour
              </button>
              <button
                type="submit"
                disabled={!isFormValid()}
                className="px-8 py-3 bg-slate-700 text-white rounded-lg hover:bg-slate-800 transition-colors font-medium disabled:bg-slate-300 disabled:cursor-not-allowed flex items-center space-x-2"
              >
                <span>Suivant</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
