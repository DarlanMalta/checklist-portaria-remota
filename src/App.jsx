// src/App.jsx

import { useChecklist } from "./context/ChecklistContext";
import IdentificationForm from "./components/IdentificationForm";
import ChecklistForm from "./components/ChecklistForm";
import Summary from "./components/Summary";

function App() {
  const { currentStep } = useChecklist();
 //CONTROLA A TELA QUE SERÁ EXIBIDA
  if (currentStep === 1) return <IdentificationForm />;
  if (currentStep === 2) return <ChecklistForm />;
  if (currentStep === 3) return <Summary />;
}

export default App;