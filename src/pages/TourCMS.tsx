import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Eye, Send, Plus, Trash2, MapPin, Clock, Users, DollarSign, Calendar, Image, Globe, Shield } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';

interface TourFormData {
  // Basic Information
  title: string;
  shortDescription: string;
  longDescription: string;
  category: string;
  difficulty: string;
  featured: boolean;
  
  // Location & Duration
  continent: string;
  country: string;
  region: string;
  city: string;
  specificLocation: string;
  coordinates: { lat: string; lng: string };
  duration: { value: string; type: string };
  
  // Participants & Pricing
  minParticipants: string;
  maxParticipants: string;
  minAge: string;
  maxAge: string;
  basePrice: string;
  currency: string;
  groupDiscounts: Array<{ size: string; discount: string }>;
  
  // Schedule & Availability
  serviceType: string;
  availabilityType: string;
  tourSchedules: Array<{ id: string; startDate: string; endDate: string }>;
  operatingDays: string[];
  operatingHours: { start: string; end: string };
  advanceBookingDays: string;
  bookingCutoffHours: string;
  instantBooking: boolean;
  
  // Itinerary & Details
  itinerary: Array<{ day: string; title: string; description: string; activities: string[] }>;
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  
  // Accommodation & Transport
  accommodation: {
    type: string;
    amenities: string[];
    description: string;
  };
  transport: {
    pickupLocation: string;
    dropoffLocation: string;
    transportType: string;
    description: string;
  };
  
  // Requirements & Safety
  fitnessLevel: string;
  requiredEquipment: string[];
  providedEquipment: string[];
  safetyMeasures: string[];
  emergencyProcedures: string;
  guideInfo: {
    languages: string[];
    certifications: string[];
    experience: string;
  };
  
  // Media & SEO
  images: string[];
  primaryImage: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
  whatToBring: string[];
  weatherConsiderations: string;
  culturalConsiderations: string;
  cancellationPolicy: string;
}

const initialFormData: TourFormData = {
  title: '',
  shortDescription: '',
  longDescription: '',
  category: '',
  difficulty: '',
  featured: false,
  continent: '',
  country: '',
  region: '',
  city: '',
  specificLocation: '',
  coordinates: { lat: '', lng: '' },
  duration: { value: '', type: 'hours' },
  minParticipants: '1',
  maxParticipants: '',
  minAge: '',
  maxAge: '',
  basePrice: '',
  currency: 'USD',
  groupDiscounts: [],
  serviceType: 'tour',
  availabilityType: 'shared',
  tourSchedules: [],
  operatingDays: [],
  operatingHours: { start: '', end: '' },
  advanceBookingDays: '',
  bookingCutoffHours: '',
  instantBooking: false,
  itinerary: [],
  highlights: [],
  inclusions: [],
  exclusions: [],
  accommodation: {
    type: '',
    amenities: [],
    description: ''
  },
  transport: {
    pickupLocation: '',
    dropoffLocation: '',
    transportType: '',
    description: ''
  },
  fitnessLevel: '',
  requiredEquipment: [],
  providedEquipment: [],
  safetyMeasures: [],
  emergencyProcedures: '',
  guideInfo: {
    languages: [],
    certifications: [],
    experience: ''
  },
  images: [],
  primaryImage: '',
  seoTitle: '',
  seoDescription: '',
  seoKeywords: [],
  whatToBring: [],
  weatherConsiderations: '',
  culturalConsiderations: '',
  cancellationPolicy: ''
};

export function TourCMS() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<TourFormData>(initialFormData);
  const [isPreviewMode, setIsPreviewMode] = useState(false);

  const steps = [
    { id: 1, title: 'Basic Information', icon: Globe },
    { id: 2, title: 'Location & Duration', icon: MapPin },
    { id: 3, title: 'Participants & Pricing', icon: Users },
    { id: 4, title: 'Schedule & Availability', icon: Calendar },
    { id: 5, title: 'Itinerary & Details', icon: Clock },
    { id: 6, title: 'Accommodation & Transport', icon: MapPin },
    { id: 7, title: 'Requirements & Safety', icon: Shield },
    { id: 8, title: 'Media & SEO', icon: Image }
  ];

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNestedInputChange = (parent: string, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [parent]: {
        ...prev[parent as keyof TourFormData] as any,
        [field]: value
      }
    }));
  };

  const handleArrayAdd = (field: string, value: string) => {
    if (value.trim()) {
      setFormData(prev => ({
        ...prev,
        [field]: [...(prev[field as keyof TourFormData] as string[]), value.trim()]
      }));
    }
  };

  const handleArrayRemove = (field: string, index: number) => {
    setFormData(prev => ({
      ...prev,
      [field]: (prev[field as keyof TourFormData] as string[]).filter((_, i) => i !== index)
    }));
  };

  const addTourSchedule = () => {
    const newSchedule = {
      id: Date.now().toString(),
      startDate: '',
      endDate: ''
    };
    setFormData(prev => ({
      ...prev,
      tourSchedules: [...prev.tourSchedules, newSchedule]
    }));
  };

  const removeTourSchedule = (scheduleId: string) => {
    setFormData(prev => ({
      ...prev,
      tourSchedules: prev.tourSchedules.filter(schedule => schedule.id !== scheduleId)
    }));
  };

  const updateTourSchedule = (scheduleId: string, field: 'startDate' | 'endDate', value: string) => {
    setFormData(prev => ({
      ...prev,
      tourSchedules: prev.tourSchedules.map(schedule =>
        schedule.id === scheduleId ? { ...schedule, [field]: value } : schedule
      )
    }));
  };
  const handleSaveDraft = () => {
    // Save draft logic
    console.log('Saving draft...', formData);
    alert('Draft saved successfully!');
  };

  const handleSubmitForReview = () => {
    // Submit for review logic
    console.log('Submitting for review...', formData);
    alert('Tour submitted for review successfully!');
    navigate('/vendor');
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Basic Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tour Title *
                </label>
                <Input
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  placeholder="Enter tour title"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category *
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => handleInputChange('category', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select category</option>
                  <option value="adventure">Adventure Tours</option>
                  <option value="cultural">Cultural Tours</option>
                  <option value="nature">Nature Tours</option>
                  <option value="food">Food Tours</option>
                  <option value="historical">Historical Tours</option>
                  <option value="beach">Beach Tours</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Short Description *
              </label>
              <textarea
                value={formData.shortDescription}
                onChange={(e) => handleInputChange('shortDescription', e.target.value)}
                placeholder="Brief description (max 150 characters)"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={3}
                maxLength={150}
              />
              <p className="text-sm text-gray-500 mt-1">
                {formData.shortDescription.length}/150 characters
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Long Description *
              </label>
              <textarea
                value={formData.longDescription}
                onChange={(e) => handleInputChange('longDescription', e.target.value)}
                placeholder="Detailed description"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={6}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Difficulty Level
                </label>
                <select
                  value={formData.difficulty}
                  onChange={(e) => handleInputChange('difficulty', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select difficulty</option>
                  <option value="easy">Easy</option>
                  <option value="moderate">Moderate</option>
                  <option value="challenging">Challenging</option>
                  <option value="extreme">Extreme</option>
                </select>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="featured"
                  checked={formData.featured}
                  onChange={(e) => handleInputChange('featured', e.target.checked)}
                  className="mr-2"
                />
                <label htmlFor="featured" className="text-sm font-medium text-gray-700">
                  Featured Tour
                </label>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Location & Duration</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Continent *
                </label>
                <select
                  value={formData.continent}
                  onChange={(e) => handleInputChange('continent', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select continent</option>
                  <option value="asia">Asia</option>
                  <option value="europe">Europe</option>
                  <option value="north-america">North America</option>
                  <option value="south-america">South America</option>
                  <option value="africa">Africa</option>
                  <option value="oceania">Oceania</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Country *
                </label>
                <Input
                  value={formData.country}
                  onChange={(e) => handleInputChange('country', e.target.value)}
                  placeholder="Enter country"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Region
                </label>
                <Input
                  value={formData.region}
                  onChange={(e) => handleInputChange('region', e.target.value)}
                  placeholder="Enter region/state"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  City *
                </label>
                <Input
                  value={formData.city}
                  onChange={(e) => handleInputChange('city', e.target.value)}
                  placeholder="Enter city"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Specific Location
              </label>
              <Input
                value={formData.specificLocation}
                onChange={(e) => handleInputChange('specificLocation', e.target.value)}
                placeholder="Enter specific location or landmark"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Latitude
                </label>
                <Input
                  value={formData.coordinates.lat}
                  onChange={(e) => handleNestedInputChange('coordinates', 'lat', e.target.value)}
                  placeholder="Enter latitude"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Longitude
                </label>
                <Input
                  value={formData.coordinates.lng}
                  onChange={(e) => handleNestedInputChange('coordinates', 'lng', e.target.value)}
                  placeholder="Enter longitude"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Duration Value *
                </label>
                <Input
                  type="number"
                  value={formData.duration.value}
                  onChange={(e) => handleNestedInputChange('duration', 'value', e.target.value)}
                  placeholder="Enter duration"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Duration Type *
                </label>
                <select
                  value={formData.duration.type}
                  onChange={(e) => handleNestedInputChange('duration', 'type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="hours">Hours</option>
                  <option value="days">Days</option>
                  <option value="weeks">Weeks</option>
                </select>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Participants & Pricing</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Minimum Participants *
                </label>
                <Input
                  type="number"
                  value={formData.minParticipants}
                  onChange={(e) => handleInputChange('minParticipants', e.target.value)}
                  placeholder="Enter minimum participants"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Maximum Participants *
                </label>
                <Input
                  type="number"
                  value={formData.maxParticipants}
                  onChange={(e) => handleInputChange('maxParticipants', e.target.value)}
                  placeholder="Enter maximum participants"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Minimum Age
                </label>
                <Input
                  type="number"
                  value={formData.minAge}
                  onChange={(e) => handleInputChange('minAge', e.target.value)}
                  placeholder="Enter minimum age"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Maximum Age
                </label>
                <Input
                  type="number"
                  value={formData.maxAge}
                  onChange={(e) => handleInputChange('maxAge', e.target.value)}
                  placeholder="Enter maximum age (leave blank for no limit)"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Base Price *
                </label>
                <Input
                  type="number"
                  value={formData.basePrice}
                  onChange={(e) => handleInputChange('basePrice', e.target.value)}
                  placeholder="Enter base price per person"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Currency *
                </label>
                <select
                  value={formData.currency}
                  onChange={(e) => handleInputChange('currency', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="USD">USD</option>
                  <option value="PHP">PHP</option>
                  <option value="EUR">EUR</option>
                  <option value="GBP">GBP</option>
                </select>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Schedule & Availability</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Type of Service *
                </label>
                <select
                  value={formData.serviceType}
                  onChange={(e) => handleInputChange('serviceType', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="tour">Tour</option>
                  <option value="experience">Experience</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Availability Type *
                </label>
                <select
                  value={formData.availabilityType}
                  onChange={(e) => handleInputChange('availabilityType', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="shared">Shared (Group bookings)</option>
                  <option value="exclusive">Exclusive (Private bookings)</option>
                </select>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <label className="block text-sm font-medium text-gray-700">
                  Tour Schedules *
                </label>
                <button
                  type="button"
                  onClick={addTourSchedule}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                >
                  + Add Schedule
                </button>
              </div>
              
              {formData.tourSchedules.length === 0 ? (
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <div className="text-gray-500 mb-2">No schedules added yet</div>
                  <div className="text-sm text-gray-400">Click "Add Schedule" to create your first tour schedule</div>
                </div>
              ) : (
                <div className="space-y-4">
                  {formData.tourSchedules.map((schedule, index) => (
                    <div key={schedule.id} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium text-gray-900">Schedule {index + 1}</h4>
                        <button
                          type="button"
                          onClick={() => removeTourSchedule(schedule.id)}
                          className="text-red-600 hover:text-red-800 text-sm"
                        >
                          Remove
                        </button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Start Date
                          </label>
                          <input
                            type="date"
                            value={schedule.startDate}
                            onChange={(e) => updateTourSchedule(schedule.id, 'startDate', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            End Date
                          </label>
                          <input
                            type="date"
                            value={schedule.endDate}
                            onChange={(e) => updateTourSchedule(schedule.id, 'endDate', e.target.value)}
                            min={schedule.startDate}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Advance Booking Days
                </label>
                <input
                  type="number"
                  value={formData.advanceBookingDays}
                  onChange={(e) => handleInputChange('advanceBookingDays', e.target.value)}
                  placeholder="e.g., 7"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <p className="text-xs text-gray-500 mt-1">Minimum days required to book ahead</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Booking Cutoff Hours
                </label>
                <input
                  type="number"
                  value={formData.bookingCutoffHours}
                  onChange={(e) => handleInputChange('bookingCutoffHours', e.target.value)}
                  placeholder="e.g., 24"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <p className="text-xs text-gray-500 mt-1">Hours before tour when booking closes</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Instant Booking
                </label>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="instantBooking"
                    checked={formData.instantBooking}
                    onChange={(e) => handleInputChange('instantBooking', e.target.checked)}
                    className="mr-2"
                  />
                  <label htmlFor="instantBooking" className="text-sm text-gray-700">
                    Enable instant confirmation
                  </label>
                </div>
                <p className="text-xs text-gray-500 mt-1">Bookings are confirmed immediately</p>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Step {currentStep}</h3>
            <p className="text-gray-600">Content for step {currentStep} will be implemented here.</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Button
                variant="ghost"
                onClick={() => navigate('/vendor')}
                className="mr-4"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
              <h1 className="text-xl font-semibold text-gray-900">
                {formData.title || 'Create New Tour'}
              </h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                onClick={() => setIsPreviewMode(!isPreviewMode)}
              >
                <Eye className="w-4 h-4 mr-2" />
                {isPreviewMode ? 'Edit Mode' : 'Preview'}
              </Button>
              
              <Button
                variant="outline"
                onClick={handleSaveDraft}
              >
                <Save className="w-4 h-4 mr-2" />
                Save Draft
              </Button>
              
              <Button
                onClick={handleSubmitForReview}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Send className="w-4 h-4 mr-2" />
                Submit for Review
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Sidebar */}
          <div className="w-64 flex-shrink-0">
            <Card className="p-4">
              <h3 className="font-semibold text-gray-900 mb-4">Progress</h3>
              <div className="space-y-2">
                {steps.map((step) => {
                  const Icon = step.icon;
                  const isActive = step.id === currentStep;
                  const isCompleted = step.id < currentStep;
                  
                  return (
                    <button
                      key={step.id}
                      onClick={() => setCurrentStep(step.id)}
                      className={`w-full flex items-center p-3 rounded-lg text-left transition-colors ${
                        isActive
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : isCompleted
                          ? 'bg-green-50 text-green-700'
                          : 'text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      <Icon className="w-4 h-4 mr-3" />
                      <div>
                        <div className="text-sm font-medium">{step.title}</div>
                        <div className="text-xs">
                          Step {step.id} of {steps.length}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </Card>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <Card className="p-6">
              {renderStepContent()}
              
              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
                <Button
                  variant="outline"
                  onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                  disabled={currentStep === 1}
                >
                  Previous
                </Button>
                
                <Button
                  onClick={() => setCurrentStep(Math.min(steps.length, currentStep + 1))}
                  disabled={currentStep === steps.length}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  Next
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}