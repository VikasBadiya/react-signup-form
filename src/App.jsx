import "./App.css";
import FormInput from "./Components/FormInput/FormInput.jsx";
import DataCard from "./Components/SubmittedForm/DataCard.jsx";
import { useState } from "react";
function App() {
  const [submittedData, setSubmittedData] = useState(null);
  return (
    <div className="flex w-full h-screen justify-center items-center bg-gray-200 gap-6">
      <FormInput onFormSubmit={(data) => setSubmittedData(data)} />
      <DataCard formData={submittedData} />
    </div>
  );
}

export default App;
