import { CheckCircle2, Home, FileText } from 'lucide-react';

interface ConfirmationScreenProps {
  referenceNumber: string;
  onReturnHome: () => void;
}

export default function ConfirmationScreen({
  referenceNumber,
  onReturnHome,
}: ConfirmationScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-slate-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="bg-white rounded-xl shadow-lg p-8 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-12 h-12 text-green-600" />
          </div>

          <h1 className="text-3xl font-bold text-slate-800 mb-3">
            Permis soumis avec succès
          </h1>
          <p className="text-slate-600 mb-8">
            Votre demande de permis a été enregistrée et est en attente de validation.
          </p>

          <div className="bg-slate-50 rounded-lg p-6 mb-8">
            <div className="flex items-center justify-center space-x-3 mb-2">
              <FileText className="w-5 h-5 text-slate-600" />
              <span className="text-sm font-medium text-slate-600">
                Numéro de référence
              </span>
            </div>
            <div className="text-3xl font-bold text-slate-800 tracking-wider">
              {referenceNumber}
            </div>
            <p className="text-sm text-slate-500 mt-2">
              Conservez ce numéro pour le suivi
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-start space-x-3 text-left p-4 bg-blue-50 rounded-lg">
              <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-sm font-bold">1</span>
              </div>
              <div>
                <p className="font-medium text-slate-800">Validation en cours</p>
                <p className="text-sm text-slate-600">
                  Votre permis est en attente d'approbation par le département HSE
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3 text-left p-4 bg-slate-50 rounded-lg">
              <div className="w-6 h-6 bg-slate-400 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-sm font-bold">2</span>
              </div>
              <div>
                <p className="font-medium text-slate-800">Notification</p>
                <p className="text-sm text-slate-600">
                  Vous serez informé une fois le permis approuvé
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3 text-left p-4 bg-slate-50 rounded-lg">
              <div className="w-6 h-6 bg-slate-400 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-sm font-bold">3</span>
              </div>
              <div>
                <p className="font-medium text-slate-800">Début des travaux</p>
                <p className="text-sm text-slate-600">
                  Les travaux peuvent commencer après validation finale
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={onReturnHome}
            className="mt-8 px-8 py-3 bg-slate-700 text-white rounded-lg hover:bg-slate-800 transition-colors font-medium flex items-center space-x-2 mx-auto"
          >
            <Home className="w-5 h-5" />
            <span>Retour à l'accueil</span>
          </button>
        </div>
      </div>
    </div>
  );
}
