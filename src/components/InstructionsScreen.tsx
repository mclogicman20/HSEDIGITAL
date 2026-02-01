import { useState, useEffect } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { supabase, PermitType, Instruction } from '../lib/supabase';

interface InstructionsScreenProps {
  permitType: PermitType;
  onContinue: () => void;
  onBack: () => void;
}

const PERMIT_LABELS = {
  fire: 'Permis de feu',
  height: 'Travail en hauteur',
  confined_space: 'Espace confiné',
};

export default function InstructionsScreen({
  permitType,
  onContinue,
  onBack,
}: InstructionsScreenProps) {
  const [instructions, setInstructions] = useState<Instruction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [acknowledged, setAcknowledged] = useState(false);

  useEffect(() => {
    loadInstructions();
  }, [permitType]);

  const loadInstructions = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('instructions')
        .select('*')
        .eq('permit_type', permitType)
        .order('order_num', { ascending: true });

      if (error) throw error;
      setInstructions(data || []);
    } catch (err) {
      setError('Erreur lors du chargement des instructions');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-800 mx-auto mb-4"></div>
          <p className="text-slate-600">Chargement des instructions...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-slate-800 mb-2">Erreur</h2>
          <p className="text-slate-600 mb-6">{error}</p>
          <button
            onClick={onBack}
            className="px-6 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors"
          >
            Retour
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-slate-700 to-slate-800 text-white p-6">
            <h1 className="text-2xl font-bold mb-2">Instructions de sécurité</h1>
            <p className="text-slate-300">{PERMIT_LABELS[permitType]}</p>
          </div>

          <div className="p-8">
            {instructions.length === 0 ? (
              <div className="text-center py-12">
                <AlertCircle className="w-12 h-12 text-amber-500 mx-auto mb-4" />
                <p className="text-slate-600">
                  Aucune instruction disponible pour ce type de permis.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                {instructions.map((instruction, index) => (
                  <div
                    key={instruction.id}
                    className="border-l-4 border-slate-300 pl-6 py-2"
                  >
                    <h3 className="font-bold text-slate-800 mb-2 uppercase text-sm tracking-wide">
                      {instruction.section}
                    </h3>
                    <div className="text-slate-700 whitespace-pre-line">
                      {instruction.content}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-8 pt-6 border-t border-slate-200">
              <label className="flex items-start space-x-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={acknowledged}
                  onChange={(e) => setAcknowledged(e.target.checked)}
                  className="mt-1 w-5 h-5 text-slate-700 border-slate-300 rounded focus:ring-slate-500"
                />
                <span className="text-slate-700 font-medium group-hover:text-slate-900">
                  J'ai lu et compris les instructions HSE.
                </span>
              </label>
            </div>

            <div className="mt-8 flex justify-between">
              <button
                onClick={onBack}
                className="px-6 py-3 border-2 border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
              >
                Retour
              </button>
              <button
                onClick={onContinue}
                disabled={!acknowledged}
                className="px-8 py-3 bg-slate-700 text-white rounded-lg hover:bg-slate-800 transition-colors font-medium disabled:bg-slate-300 disabled:cursor-not-allowed flex items-center space-x-2"
              >
                <span>Continuer</span>
                <CheckCircle2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
