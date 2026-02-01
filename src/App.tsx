import { useState } from 'react';
import { supabase, PermitType } from './lib/supabase';
import HomeScreen from './components/HomeScreen';
import InstructionsScreen from './components/InstructionsScreen';
import PermitFormPage1 from './components/PermitFormPage1';
import PermitFormPage2 from './components/PermitFormPage2';
import ConfirmationScreen from './components/ConfirmationScreen';

type Screen = 'home' | 'instructions' | 'form1' | 'form2' | 'confirmation';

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

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [selectedPermitType, setSelectedPermitType] = useState<PermitType | null>(null);
  const [formData, setFormData] = useState<FormData>({
    requester: '',
    department: '',
    work_executor: '',
    responsible_person: '',
    work_location: '',
    work_description: '',
    work_date: '',
    duration: '',
  });
  const [safetyChecklist, setSafetyChecklist] = useState<Record<string, boolean | string>>({});
  const [referenceNumber, setReferenceNumber] = useState<string>('');

  const handleSelectPermit = (type: PermitType) => {
    setSelectedPermitType(type);
    setCurrentScreen('instructions');
  };

  const handleBackToHome = () => {
    setCurrentScreen('home');
    setSelectedPermitType(null);
    setFormData({
      requester: '',
      department: '',
      work_executor: '',
      responsible_person: '',
      work_location: '',
      work_description: '',
      work_date: '',
      duration: '',
    });
    setSafetyChecklist({});
    setReferenceNumber('');
  };

  const generateReferenceNumber = (permitType: PermitType): string => {
    const prefix = {
      fire: 'PF',
      height: 'PH',
      confined_space: 'EC',
    }[permitType];
    const timestamp = Date.now().toString().slice(-8);
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `${prefix}-${timestamp}-${random}`;
  };

  const handleSubmitPermit = async (signatures: {
    requester: string;
    supervisor: string;
    hse: string;
  }) => {
    if (!selectedPermitType) return;

    try {
      const refNumber = generateReferenceNumber(selectedPermitType);

      const { error } = await supabase.from('permits').insert({
        reference_number: refNumber,
        permit_type: selectedPermitType,
        requester: formData.requester,
        department: formData.department,
        work_executor: formData.work_executor,
        responsible_person: formData.responsible_person,
        work_location: formData.work_location,
        work_description: formData.work_description,
        work_date: formData.work_date,
        duration: formData.duration,
        safety_checklist: safetyChecklist,
        requester_signature: signatures.requester,
        supervisor_signature: signatures.supervisor,
        hse_signature: signatures.hse,
        status: 'submitted',
      });

      if (error) throw error;

      setReferenceNumber(refNumber);
      setCurrentScreen('confirmation');
    } catch (error) {
      console.error('Error submitting permit:', error);
      alert('Erreur lors de la soumission du permis');
    }
  };

  return (
    <>
      {currentScreen === 'home' && (
        <HomeScreen onSelectPermit={handleSelectPermit} />
      )}

      {currentScreen === 'instructions' && selectedPermitType && (
        <InstructionsScreen
          permitType={selectedPermitType}
          onContinue={() => setCurrentScreen('form1')}
          onBack={handleBackToHome}
        />
      )}

      {currentScreen === 'form1' && selectedPermitType && (
        <PermitFormPage1
          permitType={selectedPermitType}
          formData={formData}
          onUpdate={(data) => setFormData({ ...formData, ...data })}
          onNext={() => setCurrentScreen('form2')}
          onBack={() => setCurrentScreen('instructions')}
        />
      )}

      {currentScreen === 'form2' && selectedPermitType && (
        <PermitFormPage2
          permitType={selectedPermitType}
          safetyChecklist={safetyChecklist}
          onUpdate={setSafetyChecklist}
          onSubmit={handleSubmitPermit}
          onBack={() => setCurrentScreen('form1')}
        />
      )}

      {currentScreen === 'confirmation' && (
        <ConfirmationScreen
          referenceNumber={referenceNumber}
          onReturnHome={handleBackToHome}
        />
      )}
    </>
  );
}

export default App;
