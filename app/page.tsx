"use client";

import { useState, useEffect } from "react";
import {
  ChevronRight,
  ChevronLeft,
  Check,
  User,
  Briefcase,
  MapPin,
  CreditCard,
  FileText,
  Settings,
  Save,
  Upload,
  X,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

export default function MultipartForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Personal Information
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    gender: "",
    nationality: "",

    // Professional Information
    company: "",
    position: "",
    experience: "",
    salary: "",
    skills: [],
    education: "",
    workType: "",
    portfolio: "",

    // Address Information
    street: "",
    city: "",
    state: "",
    zipCode: "",
    country: "",
    addressType: "home",

    // Payment Information
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardholderName: "",
    billingAddress: "same",
    paymentMethod: "card",

    // Documents
    resume: null,
    coverLetter: null,
    idDocument: null,

    // Preferences
    notifications: {
      email: true,
      sms: false,
      push: true,
    },
    newsletter: false,
    terms: false,
    privacy: false,
    marketing: false,
  });

  const [errors, setErrors] = useState({});
  const [completedSteps, setCompletedSteps] = useState(new Set());
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [autoSave, setAutoSave] = useState(true);
  const [lastSaved, setLastSaved] = useState(null);

  const steps = [
    {
      number: 1,
      title: "Personal Info",
      icon: User,
      description: "Basic personal details",
    },
    {
      number: 2,
      title: "Professional",
      icon: Briefcase,
      description: "Work and education info",
    },
    {
      number: 3,
      title: "Address",
      icon: MapPin,
      description: "Location details",
    },
    {
      number: 4,
      title: "Payment",
      icon: CreditCard,
      description: "Payment information",
    },
    {
      number: 5,
      title: "Documents",
      icon: FileText,
      description: "Upload documents",
    },
    {
      number: 6,
      title: "Preferences",
      icon: Settings,
      description: "Account settings",
    },
  ];

  const skillOptions = [
    "JavaScript",
    "React",
    "Node.js",
    "Python",
    "Java",
    "C++",
    "TypeScript",
    "Angular",
    "Vue.js",
    "PHP",
    "Ruby",
    "Go",
    "Rust",
    "Swift",
    "Design",
    "UI/UX",
    "Figma",
    "Adobe Creative Suite",
    "Marketing",
    "SEO",
    "Content Writing",
    "Social Media",
    "Sales",
    "Business Development",
    "Project Management",
    "Agile/Scrum",
  ];

  const countries = [
    "United States",
    "Canada",
    "United Kingdom",
    "Germany",
    "France",
    "Italy",
    "Spain",
    "Australia",
    "Japan",
    "China",
    "India",
    "Brazil",
    "Mexico",
    "Russia",
    "South Africa",
  ];

  // Auto-save functionality
  useEffect(() => {
    if (autoSave && Object.keys(formData).some((key) => formData[key])) {
      const saveTimeout = setTimeout(() => {
        // Simulate auto-save
        setLastSaved(new Date());
      }, 2000);

      return () => clearTimeout(saveTimeout);
    }
  }, [formData, autoSave]);

  const handleInputChange = (field, value) => {
    setFormData((prev) => {
      if (field.includes(".")) {
        const [parent, child] = field.split(".");
        return {
          ...prev,
          [parent]: {
            ...prev[parent],
            [child]: value,
          },
        };
      }
      return { ...prev, [field]: value };
    });

    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleFileUpload = (field, file) => {
    if (file && file.size > 5 * 1024 * 1024) {
      // 5MB limit
      setErrors((prev) => ({
        ...prev,
        [field]: "File size must be less than 5MB",
      }));
      return;
    }

    setFormData((prev) => ({ ...prev, [field]: file }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleSkillToggle = (skill) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter((s) => s !== skill)
        : [...prev.skills, skill],
    }));
  };

  const validateStep = (step) => {
    const newErrors = {};

    switch (step) {
      case 1:
        if (!formData.firstName.trim())
          newErrors.firstName = "First name is required";
        if (!formData.lastName.trim())
          newErrors.lastName = "Last name is required";
        if (!formData.email.trim()) {
          newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
          newErrors.email = "Please enter a valid email address";
        }
        if (!formData.phone.trim()) {
          newErrors.phone = "Phone number is required";
        } else if (
          !/^[\+]?[1-9][\d]{0,15}$/.test(
            formData.phone.replace(/[\s\-\(\)]/g, "")
          )
        ) {
          newErrors.phone = "Please enter a valid phone number";
        }
        if (!formData.dateOfBirth)
          newErrors.dateOfBirth = "Date of birth is required";
        if (!formData.gender) newErrors.gender = "Gender is required";
        if (!formData.nationality)
          newErrors.nationality = "Nationality is required";
        break;

      case 2:
        if (!formData.company.trim()) newErrors.company = "Company is required";
        if (!formData.position.trim())
          newErrors.position = "Position is required";
        if (!formData.experience)
          newErrors.experience = "Experience is required";
        if (!formData.salary.trim()) newErrors.salary = "Salary is required";
        if (!formData.education)
          newErrors.education = "Education level is required";
        if (!formData.workType) newErrors.workType = "Work type is required";
        if (formData.skills.length === 0)
          newErrors.skills = "Please select at least one skill";
        break;

      case 3:
        if (!formData.street.trim())
          newErrors.street = "Street address is required";
        if (!formData.city.trim()) newErrors.city = "City is required";
        if (!formData.state.trim()) newErrors.state = "State is required";
        if (!formData.zipCode.trim()) {
          newErrors.zipCode = "ZIP code is required";
        } else if (!/^\d{5}(-\d{4})?$/.test(formData.zipCode)) {
          newErrors.zipCode = "Please enter a valid ZIP code";
        }
        if (!formData.country.trim()) newErrors.country = "Country is required";
        break;

      case 4:
        if (formData.paymentMethod === "card") {
          if (!formData.cardNumber.trim()) {
            newErrors.cardNumber = "Card number is required";
          } else if (!/^\d{16}$/.test(formData.cardNumber.replace(/\s/g, ""))) {
            newErrors.cardNumber = "Please enter a valid 16-digit card number";
          }
          if (!formData.expiryDate)
            newErrors.expiryDate = "Expiry date is required";
          if (!formData.cvv.trim()) {
            newErrors.cvv = "CVV is required";
          } else if (!/^\d{3,4}$/.test(formData.cvv)) {
            newErrors.cvv = "CVV must be 3 or 4 digits";
          }
          if (!formData.cardholderName.trim())
            newErrors.cardholderName = "Cardholder name is required";
        }
        break;

      case 5:
        if (!formData.resume) newErrors.resume = "Resume is required";
        break;

      case 6:
        if (!formData.terms)
          newErrors.terms = "You must accept the terms and conditions";
        if (!formData.privacy)
          newErrors.privacy = "You must accept the privacy policy";
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCompletedSteps((prev) => new Set([...prev, currentStep]));
      if (currentStep < steps.length) {
        setCurrentStep(currentStep + 1);
      }
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleStepClick = (stepNumber) => {
    if (completedSteps.has(stepNumber - 1) || stepNumber === currentStep) {
      setCurrentStep(stepNumber);
    }
  };

  const handleSubmit = async () => {
    // Validate all steps before final submission
    for (let i = 1; i <= steps.length; i++) {
      if (!validateStep(i)) {
        setCurrentStep(i);
        return;
      }
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setSubmitSuccess(true);
    console.log("Form data:", formData);
  };

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(" ");
    } else {
      return v;
    }
  };

  const renderStepIndicator = () => (
    <div className="mb-8">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isCompleted = completedSteps.has(step.number);
          const isCurrent = currentStep === step.number;
          // Allow clicking on any previous step
          const isClickable = step.number < currentStep || isCurrent;

          return (
            <div key={step.number} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                    isClickable ? "cursor-pointer" : "cursor-default"
                  } ${
                    isCompleted
                      ? "bg-green-500 border-green-500 text-white shadow-lg"
                      : isCurrent
                      ? "bg-blue-500 border-blue-500 text-white shadow-lg scale-110"
                      : isClickable
                      ? "bg-gray-100 border-gray-300 text-gray-400 hover:bg-gray-200"
                      : "bg-gray-100 border-gray-300 text-gray-400"
                  }`}
                  onClick={() => isClickable && handleStepClick(step.number)}
                >
                  {isCompleted ? <Check size={20} /> : <Icon size={20} />}
                </div>
                <div className="text-center mt-2">
                  <span
                    className={`text-sm font-medium block ${
                      isCurrent
                        ? "text-blue-600"
                        : isCompleted
                        ? "text-green-600"
                        : "text-gray-500"
                    }`}
                  >
                    {step.title}
                  </span>
                  <span className="text-xs text-gray-400 block">
                    {step.description}
                  </span>
                </div>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`w-16 h-0.5 mx-4 transition-all duration-300 ${
                    completedSteps.has(step.number)
                      ? "bg-green-500"
                      : "bg-gray-300"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderPersonalInfo = () => (
    <div className="space-y-6 animate-in slide-in-from-right-5 duration-300">
      <div className="flex items-center gap-3 mb-6">
        <User className="w-8 h-8 text-blue-500" />
        <div>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
            Personal Information
          </h2>
          <p className="text-gray-700 font-medium">Tell us about yourself</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            First Name *
          </label>
          <input
            type="text"
            value={formData.firstName}
            onChange={(e) => handleInputChange("firstName", e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg bg-white text-gray-900 font-medium focus:ring-2 focus:ring-blue-500 focus:border-blue-500 placeholder:text-gray-400 shadow-sm transition-all duration-200 ${
              errors.firstName ? "border-red-500 bg-red-50" : "border-gray-300"
            }`}
            placeholder="Enter your first name"
          />
          {errors.firstName && (
            <div className="flex items-center gap-1 mt-1">
              <AlertCircle size={16} className="text-red-500" />
              <p className="text-red-500 text-sm">{errors.firstName}</p>
            </div>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Last Name *
          </label>
          <input
            type="text"
            value={formData.lastName}
            onChange={(e) => handleInputChange("lastName", e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 ${
              errors.lastName ? "border-red-500 bg-red-50" : "border-gray-300"
            }`}
            placeholder="Enter your last name"
          />
          {errors.lastName && (
            <div className="flex items-center gap-1 mt-1">
              <AlertCircle size={16} className="text-red-500" />
              <p className="text-red-500 text-sm">{errors.lastName}</p>
            </div>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Email Address *
        </label>
        <input
          type="email"
          value={formData.email}
          onChange={(e) => handleInputChange("email", e.target.value)}
          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 ${
            errors.email ? "border-red-500 bg-red-50" : "border-gray-300"
          }`}
          placeholder="Enter your email address"
        />
        {errors.email && (
          <div className="flex items-center gap-1 mt-1">
            <AlertCircle size={16} className="text-red-500" />
            <p className="text-red-500 text-sm">{errors.email}</p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number *
          </label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => handleInputChange("phone", e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 ${
              errors.phone ? "border-red-500 bg-red-50" : "border-gray-300"
            }`}
            placeholder="+1 (555) 123-4567"
          />
          {errors.phone && (
            <div className="flex items-center gap-1 mt-1">
              <AlertCircle size={16} className="text-red-500" />
              <p className="text-red-500 text-sm">{errors.phone}</p>
            </div>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Date of Birth *
          </label>
          <input
            type="date"
            value={formData.dateOfBirth}
            onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 ${
              errors.dateOfBirth
                ? "border-red-500 bg-red-50"
                : "border-gray-300"
            }`}
          />
          {errors.dateOfBirth && (
            <div className="flex items-center gap-1 mt-1">
              <AlertCircle size={16} className="text-red-500" />
              <p className="text-red-500 text-sm">{errors.dateOfBirth}</p>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Gender *
          </label>
          <select
            value={formData.gender}
            onChange={(e) => handleInputChange("gender", e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 ${
              errors.gender ? "border-red-500 bg-red-50" : "border-gray-300"
            }`}
          >
            <option value="">Select gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
            <option value="prefer-not-to-say">Prefer not to say</option>
          </select>
          {errors.gender && (
            <div className="flex items-center gap-1 mt-1">
              <AlertCircle size={16} className="text-red-500" />
              <p className="text-red-500 text-sm">{errors.gender}</p>
            </div>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nationality *
          </label>
          <select
            value={formData.nationality}
            onChange={(e) => handleInputChange("nationality", e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 ${
              errors.nationality
                ? "border-red-500 bg-red-50"
                : "border-gray-300"
            }`}
          >
            <option value="">Select nationality</option>
            {countries.map((country) => (
              <option
                key={country}
                value={country.toLowerCase().replace(/\s+/g, "-")}
              >
                {country}
              </option>
            ))}
          </select>
          {errors.nationality && (
            <div className="flex items-center gap-1 mt-1">
              <AlertCircle size={16} className="text-red-500" />
              <p className="text-red-500 text-sm">{errors.nationality}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderProfessionalInfo = () => (
    <div className="space-y-6 animate-in slide-in-from-right-5 duration-300">
      <div className="flex items-center gap-3 mb-6">
        <Briefcase className="w-8 h-8 text-blue-500" />
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Professional Information
          </h2>
          <p className="text-gray-600">Share your work experience and skills</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Company *
          </label>
          <input
            type="text"
            value={formData.company}
            onChange={(e) => handleInputChange("company", e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 ${
              errors.company ? "border-red-500 bg-red-50" : "border-gray-300"
            }`}
            placeholder="Enter your company name"
          />
          {errors.company && (
            <div className="flex items-center gap-1 mt-1">
              <AlertCircle size={16} className="text-red-500" />
              <p className="text-red-500 text-sm">{errors.company}</p>
            </div>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Position *
          </label>
          <input
            type="text"
            value={formData.position}
            onChange={(e) => handleInputChange("position", e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 ${
              errors.position ? "border-red-500 bg-red-50" : "border-gray-300"
            }`}
            placeholder="Enter your job title"
          />
          {errors.position && (
            <div className="flex items-center gap-1 mt-1">
              <AlertCircle size={16} className="text-red-500" />
              <p className="text-red-500 text-sm">{errors.position}</p>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Years of Experience *
          </label>
          <select
            value={formData.experience}
            onChange={(e) => handleInputChange("experience", e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 ${
              errors.experience ? "border-red-500 bg-red-50" : "border-gray-300"
            }`}
          >
            <option value="">Select experience</option>
            <option value="0-1">0-1 years</option>
            <option value="2-5">2-5 years</option>
            <option value="6-10">6-10 years</option>
            <option value="10+">10+ years</option>
          </select>
          {errors.experience && (
            <div className="flex items-center gap-1 mt-1">
              <AlertCircle size={16} className="text-red-500" />
              <p className="text-red-500 text-sm">{errors.experience}</p>
            </div>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Annual Salary *
          </label>
          <input
            type="text"
            value={formData.salary}
            onChange={(e) => handleInputChange("salary", e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 ${
              errors.salary ? "border-red-500 bg-red-50" : "border-gray-300"
            }`}
            placeholder="$75,000"
          />
          {errors.salary && (
            <div className="flex items-center gap-1 mt-1">
              <AlertCircle size={16} className="text-red-500" />
              <p className="text-red-500 text-sm">{errors.salary}</p>
            </div>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Work Type *
          </label>
          <select
            value={formData.workType}
            onChange={(e) => handleInputChange("workType", e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 ${
              errors.workType ? "border-red-500 bg-red-50" : "border-gray-300"
            }`}
          >
            <option value="">Select work type</option>
            <option value="full-time">Full-time</option>
            <option value="part-time">Part-time</option>
            <option value="contract">Contract</option>
            <option value="freelance">Freelance</option>
            <option value="remote">Remote</option>
          </select>
          {errors.workType && (
            <div className="flex items-center gap-1 mt-1">
              <AlertCircle size={16} className="text-red-500" />
              <p className="text-red-500 text-sm">{errors.workType}</p>
            </div>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Education Level *
        </label>
        <select
          value={formData.education}
          onChange={(e) => handleInputChange("education", e.target.value)}
          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 ${
            errors.education ? "border-red-500 bg-red-50" : "border-gray-300"
          }`}
        >
          <option value="">Select education level</option>
          <option value="high-school">High School</option>
          <option value="associate">Associate Degree</option>
          <option value="bachelor">Bachelor's Degree</option>
          <option value="master">Master's Degree</option>
          <option value="doctorate">Doctorate</option>
          <option value="other">Other</option>
        </select>
        {errors.education && (
          <div className="flex items-center gap-1 mt-1">
            <AlertCircle size={16} className="text-red-500" />
            <p className="text-red-500 text-sm">{errors.education}</p>
          </div>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Portfolio/Website URL
        </label>
        <input
          type="url"
          value={formData.portfolio}
          onChange={(e) => handleInputChange("portfolio", e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
          placeholder="https://your-portfolio.com"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Skills *{" "}
          <span className="text-gray-500">(Select all that apply)</span>
        </label>
        <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto p-3 border rounded-lg bg-gray-50">
          {skillOptions.map((skill) => (
            <button
              key={skill}
              type="button"
              onClick={() => handleSkillToggle(skill)}
              className={`px-3 py-2 rounded-full text-sm font-medium transition-all duration-200 transform hover:scale-105 ${
                formData.skills.includes(skill)
                  ? "bg-blue-500 text-white shadow-md"
                  : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-300"
              }`}
            >
              {skill}
            </button>
          ))}
        </div>
        {errors.skills && (
          <div className="flex items-center gap-1 mt-2">
            <AlertCircle size={16} className="text-red-500" />
            <p className="text-red-500 text-sm">{errors.skills}</p>
          </div>
        )}
        {formData.skills.length > 0 && (
          <p className="text-sm text-green-600 mt-2 flex items-center gap-1">
            <CheckCircle size={16} />
            {formData.skills.length} skill
            {formData.skills.length !== 1 ? "s" : ""} selected
          </p>
        )}
      </div>
    </div>
  );

  const renderAddressInfo = () => (
    <div className="space-y-6 animate-in slide-in-from-right-5 duration-300">
      <div className="flex items-center gap-3 mb-6">
        <MapPin className="w-8 h-8 text-blue-500" />
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Address Information
          </h2>
          <p className="text-gray-600">Where can we reach you?</p>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Address Type
        </label>
        <div className="flex gap-4 mb-4">
          {["home", "work", "other"].map((type) => (
            <label key={type} className="flex items-center">
              <input
                type="radio"
                name="addressType"
                value={type}
                checked={formData.addressType === type}
                onChange={(e) =>
                  handleInputChange("addressType", e.target.value)
                }
                className="mr-2 text-blue-500"
              />
              <span className="capitalize text-sm font-medium text-gray-700">
                {type}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Street Address *
        </label>
        <input
          type="text"
          value={formData.street}
          onChange={(e) => handleInputChange("street", e.target.value)}
          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 ${
            errors.street ? "border-red-500 bg-red-50" : "border-gray-300"
          }`}
          placeholder="Enter your street address"
        />
        {errors.street && (
          <div className="flex items-center gap-1 mt-1">
            <AlertCircle size={16} className="text-red-500" />
            <p className="text-red-500 text-sm">{errors.street}</p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            City *
          </label>
          <input
            type="text"
            value={formData.city}
            onChange={(e) => handleInputChange("city", e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 ${
              errors.city ? "border-red-500 bg-red-50" : "border-gray-300"
            }`}
            placeholder="Enter your city"
          />
          {errors.city && (
            <div className="flex items-center gap-1 mt-1">
              <AlertCircle size={16} className="text-red-500" />
              <p className="text-red-500 text-sm">{errors.city}</p>
            </div>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            State *
          </label>
          <input
            type="text"
            value={formData.state}
            onChange={(e) => handleInputChange("state", e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 ${
              errors.state ? "border-red-500 bg-red-50" : "border-gray-300"
            }`}
            placeholder="Enter your state"
          />
          {errors.state && (
            <div className="flex items-center gap-1 mt-1">
              <AlertCircle size={16} className="text-red-500" />
              <p className="text-red-500 text-sm">{errors.state}</p>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            ZIP Code *
          </label>
          <input
            type="text"
            value={formData.zipCode}
            onChange={(e) => handleInputChange("zipCode", e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 ${
              errors.zipCode ? "border-red-500 bg-red-50" : "border-gray-300"
            }`}
            placeholder="12345"
          />
          {errors.zipCode && (
            <div className="flex items-center gap-1 mt-1">
              <AlertCircle size={16} className="text-red-500" />
              <p className="text-red-500 text-sm">{errors.zipCode}</p>
            </div>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Country *
          </label>
          <select
            value={formData.country}
            onChange={(e) => handleInputChange("country", e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 ${
              errors.country ? "border-red-500 bg-red-50" : "border-gray-300"
            }`}
          >
            <option value="">Select country</option>
            {countries.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
          {errors.country && (
            <div className="flex items-center gap-1 mt-1">
              <AlertCircle size={16} className="text-red-500" />
              <p className="text-red-500 text-sm">{errors.country}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderPaymentInfo = () => (
    <div className="space-y-6 animate-in slide-in-from-right-5 duration-300">
      <div className="flex items-center gap-3 mb-6">
        <CreditCard className="w-8 h-8 text-blue-500" />
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Payment Information
          </h2>
          <p className="text-gray-600">Secure payment details</p>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Payment Method
        </label>
        <div className="grid grid-cols-3 gap-4">
          {[
            { value: "card", label: "Credit Card", icon: "💳" },
            { value: "paypal", label: "PayPal", icon: "🅿️" },
            { value: "bank", label: "Bank Transfer", icon: "🏦" },
          ].map((method) => (
            <div
              key={method.value}
              className={`p-4 border rounded-lg cursor-pointer transition-all duration-200 ${
                formData.paymentMethod === method.value
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-300 hover:border-gray-400"
              }`}
              onClick={() => handleInputChange("paymentMethod", method.value)}
            >
              <div className="text-center">
                <div className="text-2xl mb-2">{method.icon}</div>
                <div className="font-medium text-sm">{method.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {formData.paymentMethod === "card" && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Card Number *
            </label>
            <input
              type="text"
              value={formData.cardNumber}
              onChange={(e) =>
                handleInputChange(
                  "cardNumber",
                  formatCardNumber(e.target.value)
                )
              }
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 ${
                errors.cardNumber
                  ? "border-red-500 bg-red-50"
                  : "border-gray-300"
              }`}
              placeholder="1234 5678 9012 3456"
              maxLength="19"
            />
            {errors.cardNumber && (
              <div className="flex items-center gap-1 mt-1">
                <AlertCircle size={16} className="text-red-500" />
                <p className="text-red-500 text-sm">{errors.cardNumber}</p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Expiry Date *
              </label>
              <input
                type="month"
                value={formData.expiryDate}
                onChange={(e) =>
                  handleInputChange("expiryDate", e.target.value)
                }
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 ${
                  errors.expiryDate
                    ? "border-red-500 bg-red-50"
                    : "border-gray-300"
                }`}
              />
              {errors.expiryDate && (
                <div className="flex items-center gap-1 mt-1">
                  <AlertCircle size={16} className="text-red-500" />
                  <p className="text-red-500 text-sm">{errors.expiryDate}</p>
                </div>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                CVV *
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={formData.cvv}
                  onChange={(e) => handleInputChange("cvv", e.target.value)}
                  className={`w-full px-4 py-3 pr-12 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 ${
                    errors.cvv ? "border-red-500 bg-red-50" : "border-gray-300"
                  }`}
                  placeholder="123"
                  maxLength="4"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {errors.cvv && (
                <div className="flex items-center gap-1 mt-1">
                  <AlertCircle size={16} className="text-red-500" />
                  <p className="text-red-500 text-sm">{errors.cvv}</p>
                </div>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cardholder Name *
            </label>
            <input
              type="text"
              value={formData.cardholderName}
              onChange={(e) =>
                handleInputChange("cardholderName", e.target.value)
              }
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 ${
                errors.cardholderName
                  ? "border-red-500 bg-red-50"
                  : "border-gray-300"
              }`}
              placeholder="Enter cardholder name"
            />
            {errors.cardholderName && (
              <div className="flex items-center gap-1 mt-1">
                <AlertCircle size={16} className="text-red-500" />
                <p className="text-red-500 text-sm">{errors.cardholderName}</p>
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Billing Address
            </label>
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="billingAddress"
                  value="same"
                  checked={formData.billingAddress === "same"}
                  onChange={(e) =>
                    handleInputChange("billingAddress", e.target.value)
                  }
                  className="mr-2 text-blue-500"
                />
                <span className="text-sm font-medium text-gray-700">
                  Same as address above
                </span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="billingAddress"
                  value="different"
                  checked={formData.billingAddress === "different"}
                  onChange={(e) =>
                    handleInputChange("billingAddress", e.target.value)
                  }
                  className="mr-2 text-blue-500"
                />
                <span className="text-sm font-medium text-gray-700">
                  Use different billing address
                </span>
              </label>
            </div>
          </div>
        </div>
      )}

      {formData.paymentMethod === "paypal" && (
        <div className="text-center p-8 bg-blue-50 rounded-lg">
          <div className="text-4xl mb-4">🅿️</div>
          <p className="text-gray-600">
            You will be redirected to PayPal to complete your payment
          </p>
        </div>
      )}

      {formData.paymentMethod === "bank" && (
        <div className="text-center p-8 bg-green-50 rounded-lg">
          <div className="text-4xl mb-4">🏦</div>
          <p className="text-gray-600">
            Bank transfer details will be provided after form submission
          </p>
        </div>
      )}
    </div>
  );

  const renderDocuments = () => (
    <div className="space-y-6 animate-in slide-in-from-right-5 duration-300">
      <div className="flex items-center gap-3 mb-6">
        <FileText className="w-8 h-8 text-blue-500" />
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Document Upload</h2>
          <p className="text-gray-600">Upload required documents</p>
        </div>
      </div>

      {[
        {
          key: "resume",
          label: "Resume/CV",
          required: true,
          accept: ".pdf,.doc,.docx",
        },
        {
          key: "coverLetter",
          label: "Cover Letter",
          required: false,
          accept: ".pdf,.doc,.docx",
        },
        {
          key: "idDocument",
          label: "ID Document",
          required: false,
          accept: ".pdf,.jpg,.jpeg,.png",
        },
      ].map((doc) => (
        <div
          key={doc.key}
          className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-blue-400 transition-colors"
        >
          <div className="text-center">
            <Upload className="mx-auto h-12 w-12 text-gray-400" />
            <div className="mt-4">
              <label className="cursor-pointer">
                <span className="mt-2 block text-sm font-medium text-gray-900">
                  {doc.label} {doc.required && "*"}
                </span>
                <input
                  type="file"
                  accept={doc.accept}
                  onChange={(e) => handleFileUpload(doc.key, e.target.files[0])}
                  className="hidden"
                />
                <span className="mt-2 block text-sm text-gray-500">
                  {formData[doc.key]
                    ? formData[doc.key].name
                    : "Click to upload or drag and drop"}
                </span>
              </label>
            </div>
            {formData[doc.key] && (
              <div className="mt-2 flex items-center justify-center gap-2">
                <CheckCircle size={16} className="text-green-500" />
                <span className="text-sm text-green-600">
                  File uploaded successfully
                </span>
                <button
                  onClick={() => handleInputChange(doc.key, null)}
                  className="text-red-500 hover:text-red-700"
                >
                  <X size={16} />
                </button>
              </div>
            )}
            {errors[doc.key] && (
              <div className="flex items-center justify-center gap-1 mt-2">
                <AlertCircle size={16} className="text-red-500" />
                <p className="text-red-500 text-sm">{errors[doc.key]}</p>
              </div>
            )}
          </div>
        </div>
      ))}

      <div className="bg-blue-50 p-4 rounded-lg">
        <h3 className="font-medium text-blue-900 mb-2">File Requirements:</h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Maximum file size: 5MB</li>
          <li>
            • Accepted formats: PDF, DOC, DOCX (documents), JPG, PNG (images)
          </li>
          <li>• Files should be clear and readable</li>
        </ul>
      </div>
    </div>
  );

  const renderPreferences = () => (
    <div className="space-y-6 animate-in slide-in-from-right-5 duration-300">
      <div className="flex items-center gap-3 mb-6">
        <Settings className="w-8 h-8 text-blue-500" />
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Preferences & Terms
          </h2>
          <p className="text-gray-600">Configure your account settings</p>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-medium text-gray-800 mb-3">
            Notification Preferences
          </h3>
          <div className="space-y-3">
            {[
              {
                key: "email",
                label: "Email notifications",
                description: "Receive updates via email",
              },
              {
                key: "sms",
                label: "SMS notifications",
                description: "Receive updates via text message",
              },
              {
                key: "push",
                label: "Push notifications",
                description: "Receive browser notifications",
              },
            ].map((pref) => (
              <label
                key={pref.key}
                className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50"
              >
                <div>
                  <div className="font-medium text-gray-800">{pref.label}</div>
                  <div className="text-sm text-gray-600">
                    {pref.description}
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={formData.notifications[pref.key]}
                  onChange={(e) =>
                    handleInputChange(
                      `notifications.${pref.key}`,
                      e.target.checked
                    )
                  }
                  className="w-5 h-5 text-blue-500 rounded focus:ring-blue-500"
                />
              </label>
            ))}
          </div>
        </div>

        <div className="border-t pt-6">
          <h3 className="text-lg font-medium text-gray-800 mb-3">
            Additional Options
          </h3>
          <div className="space-y-3">
            <label className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
              <div>
                <div className="font-medium text-gray-800">
                  Newsletter subscription
                </div>
                <div className="text-sm text-gray-600">
                  Receive our monthly newsletter with updates
                </div>
              </div>
              <input
                type="checkbox"
                checked={formData.newsletter}
                onChange={(e) =>
                  handleInputChange("newsletter", e.target.checked)
                }
                className="w-5 h-5 text-blue-500 rounded focus:ring-blue-500"
              />
            </label>

            <label className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
              <div>
                <div className="font-medium text-gray-800">
                  Marketing communications
                </div>
                <div className="text-sm text-gray-600">
                  Receive promotional offers and updates
                </div>
              </div>
              <input
                type="checkbox"
                checked={formData.marketing}
                onChange={(e) =>
                  handleInputChange("marketing", e.target.checked)
                }
                className="w-5 h-5 text-blue-500 rounded focus:ring-blue-500"
              />
            </label>

            <label className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
              <div>
                <div className="font-medium text-gray-800">
                  Auto-save form data
                </div>
                <div className="text-sm text-gray-600">
                  Automatically save your progress
                </div>
              </div>
              <input
                type="checkbox"
                checked={autoSave}
                onChange={(e) => setAutoSave(e.target.checked)}
                className="w-5 h-5 text-blue-500 rounded focus:ring-blue-500"
              />
            </label>
          </div>
        </div>

        <div className="border-t pt-6">
          <h3 className="text-lg font-medium text-gray-800 mb-4">
            Legal Agreements
          </h3>
          <div className="space-y-4">
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={formData.terms}
                onChange={(e) => handleInputChange("terms", e.target.checked)}
                className="mt-1 w-5 h-5 text-blue-500 rounded focus:ring-blue-500"
              />
              <div>
                <span className="font-medium text-gray-800">
                  I accept the Terms and Conditions *
                </span>
                <p className="text-sm text-gray-600 mt-1">
                  By checking this box, you agree to our{" "}
                  <a href="#" className="text-blue-500 hover:underline">
                    Terms of Service
                  </a>
                </p>
              </div>
            </label>
            {errors.terms && (
              <div className="flex items-center gap-1 ml-8">
                <AlertCircle size={16} className="text-red-500" />
                <p className="text-red-500 text-sm">{errors.terms}</p>
              </div>
            )}

            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={formData.privacy}
                onChange={(e) => handleInputChange("privacy", e.target.checked)}
                className="mt-1 w-5 h-5 text-blue-500 rounded focus:ring-blue-500"
              />
              <div>
                <span className="font-medium text-gray-800">
                  I accept the Privacy Policy *
                </span>
                <p className="text-sm text-gray-600 mt-1">
                  By checking this box, you acknowledge that you have read our{" "}
                  <a href="#" className="text-blue-500 hover:underline">
                    Privacy Policy
                  </a>
                </p>
              </div>
            </label>
            {errors.privacy && (
              <div className="flex items-center gap-1 ml-8">
                <AlertCircle size={16} className="text-red-500" />
                <p className="text-red-500 text-sm">{errors.privacy}</p>
              </div>
            )}
          </div>
        </div>

        {lastSaved && (
          <div className="text-center text-sm text-green-600 flex items-center justify-center gap-2">
            <Save size={16} />
            Last saved: {lastSaved.toLocaleTimeString()}
          </div>
        )}
      </div>
    </div>
  );

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return renderPersonalInfo();
      case 2:
        return renderProfessionalInfo();
      case 3:
        return renderAddressInfo();
      case 4:
        return renderPaymentInfo();
      case 5:
        return renderDocuments();
      case 6:
        return renderPreferences();
      default:
        return null;
    }
  };

  const renderSuccessMessage = () => (
    <div className="text-center py-12">
      <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
        <Check size={40} className="text-white" />
      </div>
      <h2 className="text-3xl font-bold text-gray-800 mb-4">
        Form Submitted Successfully!
      </h2>
      <p className="text-gray-600 mb-8">
        Thank you for completing the form. We'll be in touch soon.
      </p>
      <div className="bg-green-50 border border-green-200 rounded-lg p-4 max-w-md mx-auto">
        <p className="text-sm text-green-800">
          <strong>Confirmation ID:</strong> #
          {Math.random().toString(36).substr(2, 9).toUpperCase()}
        </p>
      </div>
    </div>
  );

  if (submitSuccess) {
    return (
      <div className="max-w-4xl mx-auto bg-white/90 backdrop-blur-sm rounded-xl shadow-2xl p-6 my-8">
        <div className="bg-white rounded-xl ring-1 ring-gray-100 shadow-sm p-8">
          {renderSuccessMessage()}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto bg-white/90 backdrop-blur-sm rounded-xl shadow-2xl p-6 my-8">
      <div className="bg-white rounded-xl ring-1 ring-gray-100 shadow-sm p-8">
        {renderStepIndicator()}

        <div className="min-h-[500px]">{renderStepContent()}</div>

        <div className="flex justify-between items-center mt-8 pt-6 border-t">
          <button
            onClick={handlePrev}
            disabled={currentStep === 1}
            className={`flex items-center px-6 py-3 rounded-lg transition-all duration-200 font-medium ${
              currentStep === 1
                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300 hover:shadow-md"
            }`}
          >
            <ChevronLeft size={20} className="mr-2" />
            Previous
          </button>

          <div className="text-sm text-gray-500">
            Step {currentStep} of {steps.length}
          </div>

          {currentStep < steps.length ? (
            <button
              onClick={handleNext}
              className="flex items-center px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all duration-200 font-medium hover:shadow-lg transform hover:scale-105"
            >
              Next
              <ChevronRight size={20} className="ml-2" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className={`flex items-center px-6 py-3 rounded-lg transition-all duration-200 font-medium hover:shadow-lg transform hover:scale-105 ${
                isSubmitting
                  ? "bg-gray-400 text-white cursor-not-allowed"
                  : "bg-green-500 text-white hover:bg-green-600"
              }`}
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Submitting...
                </>
              ) : (
                <>
                  <Check size={20} className="mr-2" />
                  Submit Form
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
