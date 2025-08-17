import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, User, Building, MapPin } from 'lucide-react';
import '../styles/signUpForm.css'

interface FormData {
  name: string;
  email: string;
  password: string;
  role: string;
  company: string;
  interests: string[];
  profilePicture: File | null;
  industryType: string;
  companySize: string;
  location: string;
  about: string;
}

type SignUpFormProps = {
  setIsLogin: React.Dispatch<React.SetStateAction<boolean>>;
};

const SignUpForm = ({setIsLogin}:SignUpFormProps) => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    password: '',
    role: '',
    company: '',
    interests: [],
    profilePicture: null,
    industryType: '',
    companySize: '',
    location: '',
    about: ''
  });
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [profilePreview, setProfilePreview] = useState<string | null>(null);

  const careerInterests = [
    'Technology & Software Development',
    'Marketing & Digital Media',
    'Finance & Accounting',
    'Healthcare & Medical',
    'Education & Training',
    'Sales & Business Development',
    'Human Resources',
    'Design & Creative Arts',
    'Engineering & Manufacturing',
    'Consulting & Strategy',
    'Data Science & Analytics',
    'Customer Service & Support'
  ];

  const industryTypes = [
    'Technology',
    'Healthcare',
    'Finance',
    'Education',
    'Manufacturing',
    'Retail',
    'Construction',
    'Hospitality',
    'Transportation',
    'Energy',
    'Agriculture',
    'Entertainment',
    'Non-Profit',
    'Government',
    'Other'
  ];

  const companySizes = [
    '1-10 employees',
    '11-50 employees',
    '51-200 employees',
    '201-500 employees',
    '501-1000 employees',
    '1000+ employees'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    const form = new FormData();

    form.append('name',formData.name);
    form.append('email',formData.email);
    form.append('password',formData.password);
    form.append('role', formData.role)

    if(formData.profilePicture) {
      form.append('profile_picture', formData.profilePicture)
    }
    
    if(formData.role === 'Job Seeker'){
      formData.interests.forEach((interest)=> {
        form.append('career_interest[]',interest)
      })
    }

    if (formData.role === 'Employer') {
      form.append('industry_type', formData.industryType);
      form.append('size', formData.companySize);
      form.append('location', formData.location);
      form.append('about', formData.about);
    }

    try {

      const res = await fetch('http://localhost:5000/api/v1/users/register', {
        method: 'POST',
        body: form,
      });

      const result = await res.json();
      console.log("ini buat cari tahu resnya",res.ok);
      console.log("ini resultnya", result);

      if (res.ok) {
        alert('Registration successful!');
        setIsLogin(true)
        console.log(result);
      } else {
        alert(result.message || 'Registration failed.');
      }
      
    } catch (error) {
      console.error('Signup error:', error);
      alert('Something went wrong');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData(prev => ({ ...prev, profilePicture: file }));
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result;
        if (typeof result === 'string') {
          setProfilePreview(result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleInterestToggle = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="signupform-container">

      <div className="signupform-field">
        <label className="signupform-label">
          Profile Picture
        </label>
        <div className="signupform-profile-section">
          {profilePreview ? (
            <img
              src={profilePreview}
              alt="Profile preview"
              className="signupform-profile-preview"
            />
          ) : (
            <div className="signupform-profile-placeholder">
            </div>
          )}
          <div>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="signupform-file-input"
              id="profile-picture"
            />
            <label
              htmlFor="profile-picture"
              className="signupform-file-label"
            >
              <span>Choose Image</span>
            </label>
          </div>
        </div>
      </div>

      {/* Name Field */}
      <div className="signupform-field">
        <label htmlFor="name" className="signupform-label">
          Full Name
        </label>
        <div className="signupform-input-wrapper">
          <User className="signupform-icon" />
          <input
            id="name"
            name="name"
            type="text"
            required
            value={formData.name}
            onChange={handleChange}
            className="signupform-input"
            placeholder="Enter your full name"
          />
        </div>
      </div>

      {/* Email Field */}
      <div className="signupform-field">
        <label htmlFor="email" className="signupform-label">
          Email Address
        </label>
        <div className="signupform-input-wrapper">
          <Mail className="signupform-icon" />
          <input
            id="email"
            name="email"
            type="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="signupform-input"
            placeholder="Enter your email"
          />
        </div>
      </div>

      {/* Password Field */}
      <div className="signupform-field">
        <label htmlFor="password" className="signupform-label">
          Password
        </label>
        <div className="signupform-password-wrapper">
          <Lock className="signupform-icon" />
          <input
            id="password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            required
            value={formData.password}
            onChange={handleChange}
            className="signupform-password-input"
            placeholder="Create a password"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="signupform-password-toggle"
          >
            {showPassword ? <EyeOff className="signupform-icon" /> : <Eye className="signupform-icon" />}
          </button>
        </div>
      </div>

      {/* Role Selection */}
      <div className="signupform-field">
        <label className="signupform-label">
          I am a/an
        </label>
        <select 
          value={formData.role} 
          onChange={handleChange}
          name="role"
          className="signupform-select"
        >
          <option value="">Select your role</option>
          <option value="Job Seeker">Job Seeker</option>
          <option value="Employer">Employer</option>
        </select>
      </div>

      {/* Conditional Fields based on Role */}
      {formData.role === 'Employer' && (
        <div className="signupform-conditional-fields">
          <div className="signupform-field">
            <label htmlFor="company" className="signupform-label">
              Company Name
            </label>
            <div className="signupform-input-wrapper">
              <Building className="signupform-icon" />
              <input
                id="company"
                name="company"
                type="text"
                required
                value={formData.company}
                onChange={handleChange}
                className="signupform-input"
                placeholder="Enter your company name"
              />
            </div>
          </div>

          <div className="signupform-field">
            <label className="signupform-label">
              Industry Type
            </label>
            <select 
              value={formData.industryType} 
              onChange={handleChange}
              name="industryType"
              className="signupform-select"
            >
              <option value="">Select industry type</option>
              {industryTypes.map((industry) => (
                <option key={industry} value={industry}>
                  {industry}
                </option>
              ))}
            </select>
          </div>

          <div className="signupform-field">
            <label className="signupform-label">
              Company Size
            </label>
            <select 
              value={formData.companySize} 
              onChange={handleChange}
              name="companySize"
              className="signupform-select"
            >
              <option value="">Select company size</option>
              {companySizes.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>

          <div className="signupform-field">
            <label htmlFor="location" className="signupform-label">
              Location
            </label>
            <div className="signupform-input-wrapper">
              <MapPin className="signupform-icon" />
              <input
                id="location"
                name="location"
                type="text"
                required
                value={formData.location}
                onChange={handleChange}
                className="signupform-input"
                placeholder="Enter company location"
              />
            </div>
          </div>

          <div className="signupform-field">
            <label htmlFor="about" className="signupform-label">
              About Company
            </label>
            <textarea
              id="about"
              name="about"
              value={formData.about}
              onChange={handleChange}
              className="signupform-textarea"
              placeholder="Tell us about your company..."
              rows={3}
            />
          </div>
        </div>
      )}

      {formData.role === 'Job Seeker' && (
        <div className="signupform-field">
          <label className="signupform-label">
            Career Interests (Select all that apply)
          </label>
          <div className="signupform-interests-grid">
            {careerInterests.map((interest) => (
              <label
                key={interest}
                className="signupform-interest-item"
              >
                <input
                  type="checkbox"
                  checked={formData.interests.includes(interest)}
                  onChange={() => handleInterestToggle(interest)}
                  className="signupform-checkbox"
                />
                <span className="signupform-interest-text">{interest}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading || !formData.role}
        className="signupform-submit-button"
      >
        {isLoading ? 'Creating Account...' : 'Create Account'}
      </button>
    </form>
  );
};

export default SignUpForm;