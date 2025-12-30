import React, { useState } from "react";
import LetterForm from "./LetterForm";

const Letters = () => {
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [selectedLetter, setSelectedLetter] = useState(null);

  const companies = [
    { name: "Teachercool", logo: "images/teachercool_logo.webp" },
    { name: "Equipmedy", logo: "images/EQUIPMEDY_logo.png" },
    { name: "GYPRC", logo: "images/gyprclogo.png" },
  ];

  const letterTypes = [
    { id: "joining", name: "Joining Letter", icon: "🎉" },
    { id: "offer", name: "Offer Letter", icon: "📄" },
    { id: "appointment", name: "Appointment Letter", icon: "📋" },
    { id: "relieving", name: "Relieving Letter", icon: "📃" },
    { id: "finalSettlement", name: "Full and Final Settlement Letter", icon: "✅" },
  ];

  const handleCompanySelect = (company) => {
    setSelectedCompany(company);
    setSelectedLetter(null);
  };

  const handleLetterSelect = (letter) => {
    setSelectedLetter(letter);
  };

  const handleBack = () => {
    if (selectedLetter) {
      setSelectedLetter(null);
    } else if (selectedCompany) {
      setSelectedCompany(null);
    }
  };

  // Show form if a letter type is selected
  if (selectedLetter && selectedCompany) {
    return (
      <LetterForm
        company={selectedCompany}
        letterType={selectedLetter}
        onBack={handleBack}
      />
    );
  }

  // Show letter types if a company is selected
  if (selectedCompany) {
    return (
      <div className="p-8 bg-white rounded-lg shadow">
        <button
          onClick={handleBack}
          className="mb-6 px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
        >
          ← Back to Companies
        </button>
        <h2 className="text-3xl font-bold mb-8 text-center">
          {selectedCompany.name} - Select Letter Type
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {letterTypes.map((letter) => (
            <div
              key={letter.id}
              onClick={() => handleLetterSelect(letter)}
              className="border border-blue-300 rounded-lg p-6 hover:shadow-lg transition-shadow bg-blue-50 cursor-pointer hover:bg-blue-100"
            >
              <div className="text-4xl mb-4">{letter.icon}</div>
              <h3 className="text-xl font-bold text-gray-800">{letter.name}</h3>
              <p className="text-gray-600 mt-2">Click to generate letter</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Show companies
  return (
    <div className="p-8 bg-white rounded-lg shadow">
      <h2 className="text-3xl font-bold mb-8 text-center">Company Letters</h2>
      <p className="text-center text-gray-600 mb-8">
        Select a company to generate letters
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {companies.map((company, index) => (
          <div
            key={index}
            onClick={() => handleCompanySelect(company)}
            className="border border-gray-300 rounded-lg p-6 hover:shadow-xl transition-shadow bg-gray-50 cursor-pointer hover:bg-blue-50"
          >
            <div className="flex justify-center mb-4">
              <img
                src={`http://127.0.0.1:8000/static/${company.logo}`}
                alt={`${company.name} Logo`}
                className="h-24 w-24 object-contain"
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/100?text=" + company.name;
                }}
              />
            </div>
            <p className="text-center text-lg font-bold text-gray-800">
              {company.name}
            </p>
            <p className="text-center text-sm text-gray-600 mt-2">
              Click to generate letters
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Letters;
