import React, { useState } from 'react';
import { ShieldCheck, Send } from 'lucide-react';
import { PermitType } from '../lib/supabase';

interface PermitFormPage2Props {
  permitType: PermitType;
  safetyChecklist: Record<string, boolean | string>;
  onUpdate: (checklist: Record<string, boolean | string>) => void;
  onSubmit: (signatures: {
    requester: string;
    supervisor: string;
    hse: string;
  }) => void;
  onBack: () => void;
}

const PERMIT_LABELS: Record<PermitType, string> = {
  fire: 'Permis de feu',
  height: 'Travail en hauteur',
  confined_space: 'Espace confiné',
};

export default function PermitFormPage2({
  permitType,
  safetyChecklist,
  onUpdate,
  onSubmit,
  onBack,
}: PermitFormPage2Props) {
  const [signatures, setSignatures] = useState({
    requester: '',
    supervisor: '',
    hse: '',
  });

  const handleCheckboxChange = (key: string, checked: boolean) => {
    onUpdate({ ...safetyChecklist, [key]: checked });
  };

  const handleTextChange = (key: string, value: string) => {
    onUpdate({ ...safetyChecklist, [key]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(signatures);
  };

  const isFormValid = () => {
    return Boolean(signatures.requester && signatures.supervisor && signatures.hse);
  };

  const renderFireChecklist = () => (
    <div className="space-y-6">
      <div>
        <h3 className="font-bold text-slate-800 mb-4">Types de travaux à chaud</h3>
        <div className="space-y-3 bg-slate-50 p-4 rounded-lg">
          <label className="flex items-center space-x-3">
            <input
              type="checkbox"
              checked={(safetyChecklist['torch_welding'] as boolean) || false}
              onChange={(e) =>
                handleCheckboxChange('torch_welding', e.target.checked)
              }
              className="w-4 h-4 text-orange-600 border-slate-300 rounded focus:ring-orange-500"
            />
            <span className="text-slate-700">Soudage au chalumeau</span>
          </label>
          <label className="flex items-center space-x-3">
            <input
              type="checkbox"
              checked={(safetyChecklist['electric_welding'] as boolean) || false}
              onChange={(e) =>
                handleCheckboxChange('electric_welding', e.target.checked)
              }
              className="w-4 h-4 text-orange-600 border-slate-300 rounded focus:ring-orange-500"
            />
            <span className="text-slate-700">Soudage électrique</span>
          </label>
          <label className="flex items-center space-x-3">
            <input
              type="checkbox"
              checked={(safetyChecklist['torch_cutting'] as boolean) || false}
              onChange={(e) =>
                handleCheckboxChange('torch_cutting', e.target.checked)
              }
              className="w-4 h-4 text-orange-600 border-slate-300 rounded focus:ring-orange-500"
            />
            <span className="text-slate-700">Découpage au chalumeau</span>
          </label>
          <label className="flex items-center space-x-3">
            <input
              type="checkbox"
              checked={(safetyChecklist['electric_cutting'] as boolean) || false}
              onChange={(e) =>
                handleCheckboxChange('electric_cutting', e.target.checked)
              }
              className="w-4 h-4 text-orange-600 border-slate-300 rounded focus:ring-orange-500"
            />
            <span className="text-slate-700">Découpage électrique</span>
          </label>
          <label className="flex items-center space-x-3">
            <input
              type="checkbox"
              checked={(safetyChecklist['grinding'] as boolean) || false}
              onChange={(e) =>
                handleCheckboxChange('grinding', e.target.checked)
              }
              className="w-4 h-4 text-orange-600 border-slate-300 rounded focus:ring-orange-500"
            />
            <span className="text-slate-700">Meulage - tronçonnage</span>
          </label>
          <div>
            <label className="flex items-start space-x-3">
              <input
                type="checkbox"
                checked={(safetyChecklist['other_work'] as boolean) || false}
                onChange={(e) =>
                  handleCheckboxChange('other_work', e.target.checked)
                }
                className="w-4 h-4 mt-1 text-orange-600 border-slate-300 rounded focus:ring-orange-500"
              />
              <div className="flex-1">
                <span className="text-slate-700">Autres (préciser):</span>
                <input
                  type="text"
                  value={(safetyChecklist['other_work_description'] as string) || ''}
                  onChange={(e) =>
                    handleTextChange('other_work_description', e.target.value)
                  }
                  className="mt-2 w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Décrire les autres types de travaux"
                />
              </div>
            </label>
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-bold text-slate-800 mb-4">Mesures de sécurité</h3>
        <div className="space-y-3">
          <label className="flex items-center space-x-3">
            <input
              type="checkbox"
              checked={(safetyChecklist['fire_extinguisher'] as boolean) || false}
              onChange={(e) =>
                handleCheckboxChange('fire_extinguisher', e.target.checked)
              }
              className="w-4 h-4 text-orange-600 border-slate-300 rounded focus:ring-orange-500"
            />
            <span className="text-slate-700">
              Extincteur disponible à proximité
            </span>
          </label>
          <label className="flex items-center space-x-3">
            <input
              type="checkbox"
              checked={(safetyChecklist['fire_watch'] as boolean) || false}
              onChange={(e) =>
                handleCheckboxChange('fire_watch', e.target.checked)
              }
              className="w-4 h-4 text-orange-600 border-slate-300 rounded focus:ring-orange-500"
            />
            <span className="text-slate-700">
              Surveillance feu assurée pendant et après les travaux
            </span>
          </label>
          <label className="flex items-center space-x-3">
            <input
              type="checkbox"
              checked={(safetyChecklist['clear_area'] as boolean) || false}
              onChange={(e) =>
                handleCheckboxChange('clear_area', e.target.checked)
              }
              className="w-4 h-4 text-orange-600 border-slate-300 rounded focus:ring-orange-500"
            />
            <span className="text-slate-700">
              Zone de travail dégagée de tout matériau combustible
            </span>
          </label>
        </div>
      </div>
    </div>
  );

  const renderHeightChecklist = () => (
    <div className="space-y-6">
      <h3 className="font-bold text-slate-800 mb-4">Équipements de sécurité</h3>
      <div className="space-y-3">
        <label className="flex items-center space-x-3">
          <input
            type="checkbox"
            checked={(safetyChecklist['harness'] as boolean) || false}
            onChange={(e) => handleCheckboxChange('harness', e.target.checked)}
            className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
          />
          <span className="text-slate-700">
            Harnais de sécurité conforme et vérifié
          </span>
        </label>
        <label className="flex items-center space-x-3">
          <input
            type="checkbox"
            checked={(safetyChecklist['lifeline'] as boolean) || false}
            onChange={(e) => handleCheckboxChange('lifeline', e.target.checked)}
            className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
          />
          <span className="text-slate-700">Ligne de vie installée</span>
        </label>
        <label className="flex items-center space-x-3">
          <input
            type="checkbox"
            checked={(safetyChecklist['exclusion_zone'] as boolean) || false}
            onChange={(e) =>
              handleCheckboxChange('exclusion_zone', e.target.checked)
            }
            className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
          />
          <span className="text-slate-700">Zone d'exclusion délimitée</span>
        </label>
        <label className="flex items-center space-x-3">
          <input
            type="checkbox"
            checked={(safetyChecklist['scaffold_inspected'] as boolean) || false}
            onChange={(e) =>
              handleCheckboxChange('scaffold_inspected', e.target.checked)
            }
            className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
          />
          <span className="text-slate-700">
            Échafaudage inspecté et sécurisé
          </span>
        </label>
      </div>
    </div>
  );

  const renderConfinedSpaceChecklist = () => (
    <div className="space-y-6">
      <h3 className="font-bold text-slate-800 mb-4">
        Équipements et mesures obligatoires
      </h3>
      <div className="space-y-3">
        <label className="flex items-center space-x-3">
          <input
            type="checkbox"
            checked={(safetyChecklist['gas_detector'] as boolean) || false}
            onChange={(e) =>
              handleCheckboxChange('gas_detector', e.target.checked)
            }
            className="w-4 h-4 text-red-600 border-slate-300 rounded focus:ring-red-500"
          />
          <span className="text-slate-700">
            Détecteur de gaz calibré et opérationnel
          </span>
        </label>
        <label className="flex items-center space-x-3">
          <input
            type="checkbox"
            checked={(safetyChecklist['ventilation'] as boolean) || false}
            onChange={(e) =>
              handleCheckboxChange('ventilation', e.target.checked)
            }
            className="w-4 h-4 text-red-600 border-slate-300 rounded focus:ring-red-500"
          />
          <span className="text-slate-700">Ventilation forcée en place</span>
        </label>
        <label className="flex items-center space-x-3">
          <input
            type="checkbox"
            checked={(safetyChecklist['standby_person'] as boolean) || false}
            onChange={(e) =>
              handleCheckboxChange('standby_person', e.target.checked)
            }
            className="w-4 h-4 text-red-600 border-slate-300 rounded focus:ring-red-500"
          />
          <span className="text-slate-700">
            Surveillant à l'extérieur en permanence
          </span>
        </label>
        <label className="flex items-center space-x-3">
          <input
            type="checkbox"
            checked={(safetyChecklist['rescue_equipment'] as boolean) || false}
            onChange={(e) =>
              handleCheckboxChange('rescue_equipment', e.target.checked)
            }
            className="w-4 h-4 text-red-600 border-slate-300 rounded focus:ring-red-500"
          />
          <span className="text-slate-700">
            Équipement de sauvetage disponible
          </span>
        </label>
        <label className="flex items-center space-x-3">
          <input
            type="checkbox"
            checked={(safetyChecklist['communication'] as boolean) || false}
            onChange={(e) =>
              handleCheckboxChange('communication', e.target.checked)
            }
            className="w-4 h-4 text-red-600 border-slate-300 rounded focus:ring-red-500"
          />
          <span className="text-slate-700">
            Moyen de communication établi
          </span>
        </label>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-slate-700 to-slate-800 text-white p-6">
            <div className="flex items-center space-x-3 mb-2">
              <ShieldCheck className="w-6 h-6" />
              <h1 className="text-2xl font-bold">Sécurité et validation</h1>
            </div>
            <p className="text-slate-300">
              Étape 2/2 - {PERMIT_LABELS[permitType]}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-8">
            <div className="mb-8">
              {permitType === 'fire' && renderFireChecklist()}
              {permitType === 'height' && renderHeightChecklist()}
              {permitType === 'confined_space' && renderConfinedSpaceChecklist()}
            </div>

            <div className="border-t border-slate-200 pt-8">
              <h3 className="font-bold text-slate-800 mb-6">Signatures</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Demandeur <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={signatures.requester}
                    onChange={(e) =>
                      setSignatures({ ...signatures, requester: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                    placeholder="Nom et signature"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Superviseur <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={signatures.supervisor}
                    onChange={(e) =>
                      setSignatures({ ...signatures, supervisor: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                    placeholder="Nom et signature"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    HSE <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={signatures.hse}
                    onChange={(e) =>
                      setSignatures({ ...signatures, hse: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                    placeholder="Nom et signature"
                    required
                  />
                </div>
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
                className="px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium disabled:bg-slate-300 disabled:cursor-not-allowed flex items-center space-x-2"
              >
                <Send className="w-5 h-5" />
                <span>Soumettre le permis</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
