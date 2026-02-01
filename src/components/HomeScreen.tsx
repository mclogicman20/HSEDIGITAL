import { Flame, Mountain, AlertTriangle } from 'lucide-react';
import { PermitType } from '../lib/supabase';

interface HomeScreenProps {
  onSelectPermit: (type: PermitType) => void;
}

export default function HomeScreen({ onSelectPermit }: HomeScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-800 mb-3">
            Permis de sécurité
          </h1>
          <p className="text-slate-600 text-lg">
            Système de gestion des permis HSE
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <button
            onClick={() => onSelectPermit('fire')}
            className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 border-2 border-transparent hover:border-orange-500 group"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-orange-500 transition-colors">
                <Flame className="w-10 h-10 text-orange-600 group-hover:text-white transition-colors" />
              </div>
              <h2 className="text-xl font-bold text-slate-800 mb-2">
                Permis de feu
              </h2>
              <p className="text-slate-600 text-sm">
                Travaux par points chauds, soudage, meulage
              </p>
            </div>
          </button>

          <button
            onClick={() => onSelectPermit('height')}
            className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 border-2 border-transparent hover:border-blue-500 group"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-blue-500 transition-colors">
                <Mountain className="w-10 h-10 text-blue-600 group-hover:text-white transition-colors" />
              </div>
              <h2 className="text-xl font-bold text-slate-800 mb-2">
                Travail en hauteur
              </h2>
              <p className="text-slate-600 text-sm">
                Travaux en élévation, échafaudages
              </p>
            </div>
          </button>

          <button
            onClick={() => onSelectPermit('confined_space')}
            className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 border-2 border-transparent hover:border-red-500 group"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-red-500 transition-colors">
                <AlertTriangle className="w-10 h-10 text-red-600 group-hover:text-white transition-colors" />
              </div>
              <h2 className="text-xl font-bold text-slate-800 mb-2">
                Espace confiné
              </h2>
              <p className="text-slate-600 text-sm">
                Intervention en espaces restreints
              </p>
            </div>
          </button>
        </div>

        <div className="mt-12 text-center">
          <p className="text-slate-500 text-sm">
            Sélectionnez le type de permis pour commencer
          </p>
        </div>
      </div>
    </div>
  );
}
