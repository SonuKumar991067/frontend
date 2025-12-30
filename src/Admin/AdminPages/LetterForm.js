import React, { useState } from "react";

const LetterForm = ({ company, letterType, onBack }) => {
  const [formData, setFormData] = useState({
    name: "",
    addressLine1: "",
    addressLine2: "",
    addressLine3: "",
    candidateName: "",
    designation: "",
    annualStipend: "",
    annualStipendInWords: "",
    joiningDate: "",
    provisionDate: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const getLetterTemplate = () => {
    const templates = {
      offer: `
        <div style="font-family: Arial, sans-serif; padding: 40px; max-width: 800px;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #333;">${company.name}</h1>
            <p style="color: #666;">Company Address</p>
          </div>
          <p style="text-align: right; margin-bottom: 20px;">Date: ${new Date().toLocaleDateString()}</p>
          <p><strong>To,</strong></p>
          <p>${formData.name}</p>
          <p>${formData.addressLine1}</p>
          <p>${formData.addressLine2}</p>
          <p>${formData.addressLine3}</p>
          <p style="margin-top: 20px;"><strong>Sub: Offer Letter</strong></p>
          <p style="margin-top: 20px;">Dear ${formData.name},</p>
          <p>We are pleased to extend an offer for the position of <strong>${formData.designation}</strong> in our organization.</p>
          <p><strong>Position Details:</strong></p>
          <ul>
            <li>Designation: ${formData.designation}</li>
            <li>Annual Stipend: Rs. ${formData.annualStipend}</li>
            <li>In Words: ${formData.annualStipendInWords}</li>
            <li>Joining Date: ${formData.joiningDate}</li>
          </ul>
          <p>We look forward to your acceptance of this offer.</p>
          <p style="margin-top: 40px;">Regards,</p>
          <p style="margin-top: 60px;"><strong>${company.name}</strong></p>
          <p>HR Department</p>
        </div>
      `,
      appointment: `
        <div style="font-family: Arial, sans-serif; padding: 40px; max-width: 800px;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #333;">${company.name}</h1>
            <p style="color: #666;">Company Address</p>
          </div>
          <p style="text-align: right; margin-bottom: 20px;">Date: ${new Date().toLocaleDateString()}</p>
          <p><strong>To,</strong></p>
          <p>${formData.name}</p>
          <p>${formData.addressLine1}</p>
          <p>${formData.addressLine2}</p>
          <p>${formData.addressLine3}</p>
          <p style="margin-top: 20px;"><strong>Sub: Appointment Letter</strong></p>
          <p style="margin-top: 20px;">Dear ${formData.name},</p>
          <p>This is to confirm your appointment as <strong>${formData.designation}</strong> with ${company.name}.</p>
          <p><strong>Appointment Details:</strong></p>
          <ul>
            <li>Designation: ${formData.designation}</li>
            <li>Annual Salary: Rs. ${formData.annualStipend}</li>
            <li>In Words: ${formData.annualStipendInWords}</li>
            <li>Date of Joining: ${formData.joiningDate}</li>
          </ul>
          <p>We welcome you to our team and look forward to a productive association.</p>
          <p style="margin-top: 40px;">Regards,</p>
          <p style="margin-top: 60px;"><strong>${company.name}</strong></p>
          <p>HR Department</p>
        </div>
      `,
      relieving: `
        <div style="font-family: Arial, sans-serif; padding: 40px; max-width: 800px;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #333;">${company.name}</h1>
            <p style="color: #666;">Company Address</p>
          </div>
          <p style="text-align: right; margin-bottom: 20px;">Date: ${new Date().toLocaleDateString()}</p>
          <p><strong>To,</strong></p>
          <p>${formData.name}</p>
          <p>${formData.addressLine1}</p>
          <p>${formData.addressLine2}</p>
          <p>${formData.addressLine3}</p>
          <p style="margin-top: 20px;"><strong>Sub: Relieving Letter</strong></p>
          <p style="margin-top: 20px;">Dear ${formData.name},</p>
          <p>This letter certifies that you have been relieved from your position as <strong>${formData.designation}</strong> at ${company.name}.</p>
          <p><strong>Employment Details:</strong></p>
          <ul>
            <li>Position: ${formData.designation}</li>
            <li>Date of Joining: ${formData.joiningDate}</li>
            <li>Last Working Day: ${new Date().toLocaleDateString()}</li>
          </ul>
          <p>We wish you all the best in your future endeavors.</p>
          <p style="margin-top: 40px;">Regards,</p>
          <p style="margin-top: 60px;"><strong>${company.name}</strong></p>
          <p>HR Department</p>
        </div>
      `,
      finalSettlement: `
        <div style="font-family: Arial, sans-serif; padding: 40px; max-width: 800px;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #333;">${company.name}</h1>
            <p style="color: #666;">Company Address</p>
          </div>
          <p style="text-align: right; margin-bottom: 20px;">Date: ${new Date().toLocaleDateString()}</p>
          <p><strong>To,</strong></p>
          <p>${formData.name}</p>
          <p>${formData.addressLine1}</p>
          <p>${formData.addressLine2}</p>
          <p>${formData.addressLine3}</p>
          <p style="margin-top: 20px;"><strong>Sub: Full and Final Settlement</strong></p>
          <p style="margin-top: 20px;">Dear ${formData.name},</p>
          <p>This letter confirms the full and final settlement of your dues with ${company.name}.</p>
          <p><strong>Settlement Details:</strong></p>
          <ul>
            <li>Designation: ${formData.designation}</li>
            <li>Final Salary: Rs. ${formData.annualStipend}</li>
            <li>In Words: ${formData.annualStipendInWords}</li>
            <li>Settlement Date: ${new Date().toLocaleDateString()}</li>
          </ul>
          <p>All pending dues have been cleared. Thank you for your association with us.</p>
          <p style="margin-top: 40px;">Regards,</p>
          <p style="margin-top: 60px;"><strong>${company.name}</strong></p>
          <p>HR Department</p>
        </div>
      `,
    };
    return templates[letterType.id] || "";
  };

  const generatePDF = async () => {
    // Validate required fields
    if (!formData.name || !formData.designation) {
      alert("Please fill in required fields (Name and Designation)");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/app/generate-letter-pdf/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          company: company.name,
          letterType: letterType.id,
          formData: formData,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to generate PDF");
      }

      // Get the PDF blob
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      // Create download link
      const a = document.createElement("a");
      a.href = url;
      a.download = `${company.name}_${letterType.name}_${formData.name}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);

      alert("PDF downloaded successfully!");
    } catch (error) {
      console.error("PDF generation error:", error);
      alert(`Error generating PDF: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-8 bg-white rounded-lg shadow">
      <button
        onClick={onBack}
        className="mb-6 px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
      >
        ← Back
      </button>

      <h2 className="text-3xl font-bold mb-8 text-center">
        {company.name} - {letterType.name}
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Form Section */}
        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="text-xl font-bold mb-6">Employee Details</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Full Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Enter full name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Address Line 1 *
              </label>
              <input
                type="text"
                name="addressLine1"
                value={formData.addressLine1}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Street address"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Address Line 2
              </label>
              <input
                type="text"
                name="addressLine2"
                value={formData.addressLine2}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Apartment, suite, etc."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Address Line 3
              </label>
              <input
                type="text"
                name="addressLine3"
                value={formData.addressLine3}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="City, state, postal code"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Designation *
              </label>
              <input
                type="text"
                name="designation"
                value={formData.designation}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Job title"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Annual Stipend/Salary (Rs.) *
              </label>
              <input
                type="text"
                name="annualStipend"
                value={formData.annualStipend}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Amount in numbers"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Amount in Words *
              </label>
              <input
                type="text"
                name="annualStipendInWords"
                value={formData.annualStipendInWords}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="E.g., Fifty Thousand"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Candidate/Employee Name
              </label>
              <input
                type="text"
                name="candidateName"
                value={formData.candidateName}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Candidate name in letter body"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Joining Date *
              </label>
              <input
                type="date"
                name="joiningDate"
                value={formData.joiningDate}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Provision Date
              </label>
              <input
                type="date"
                name="provisionDate"
                value={formData.provisionDate}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <button
              onClick={generatePDF}
              disabled={isLoading}
              className={`w-full ${
                isLoading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
              } text-white py-2 rounded-lg font-semibold mt-6 transition`}
            >
              {isLoading ? "⏳ Generating PDF..." : "📥 Download PDF"}
            </button>
          </div>
        </div>

        {/* Preview Section */}
        <div className="bg-gray-50 p-6 rounded-lg max-h-96 overflow-y-auto border border-gray-300">
          <h3 className="text-xl font-bold mb-4">Preview</h3>
          <div
            id="letter-preview"
            dangerouslySetInnerHTML={{ __html: getLetterTemplate() }}
            className="text-sm bg-white p-4 border border-gray-200 rounded"
          />
        </div>
      </div>
    </div>
  );
};

export default LetterForm;
