import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './VoiceReminder.css';


// Check if speech synthesis is supported
const isSpeechSynthesisSupported = () => {
  return 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
};

// Get a voice that sounds good (preferably a female voice if available)
const getVoice = () => {
  const voices = window.speechSynthesis.getVoices();
  // Try to find a female voice, fallback to first available voice
  return voices.find(voice => voice.name.includes('Female') || voice.lang.includes('en')) || voices[0];
};

const VoiceReminder = () => {
  const [examName, setExamName] = useState('');
  const [examTime, setExamTime] = useState('');
  const [reminderTime, setReminderTime] = useState('');
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [timerId, setTimerId] = useState(null);
  const [isTesting, setIsTesting] = useState(false);
  const speechSynthesis = useRef(null);
  const speechUtterance = useRef(null);

  // Initialize speech synthesis and clean up
  useEffect(() => {
    if (!isSpeechSynthesisSupported()) {
      setError('Speech synthesis is not supported in your browser. Please try Chrome, Edge, or Safari.');
      return;
    }

    // Load voices when they become available
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        window.speechSynthesis.onvoiceschanged = null; // Remove the event listener once voices are loaded
      }
    };

    // Set up speech synthesis
    speechSynthesis.current = window.speechSynthesis;
    
    // Some browsers (like Chrome) load voices asynchronously
    if (speechSynthesis.current.onvoiceschanged !== undefined) {
      speechSynthesis.current.onvoiceschanged = loadVoices;
    }

    // Initial load of voices
    loadVoices();

    // Clean up
    return () => {
      if (timerId) {
        clearTimeout(timerId);
      }
      if (speechSynthesis.current) {
        speechSynthesis.current.cancel();
      }
      if (speechUtterance.current) {
        speechUtterance.current = null;
      }
    };
  }, [timerId]);

  const speakText = (text) => {
    if (!isSpeechSynthesisSupported()) {
      setError('Speech synthesis is not supported in your browser.');
      return false;
    }

    // Cancel any ongoing speech
    if (speechSynthesis.current) {
      speechSynthesis.current.cancel();
    }

    // Create a new utterance
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 1;
    
    // Try to set a good voice
    const voice = getVoice();
    if (voice) {
      utterance.voice = voice;
    }

    // Event handlers
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => {
      setIsSpeaking(false);
      if (isTesting) {
        setSuccess('Test voice played successfully!');
        setTimeout(() => setSuccess(''), 3000);
        setIsTesting(false);
      }
    };
    utterance.onerror = (event) => {
      console.error('SpeechSynthesis error:', event);
      setError('Failed to speak. Please make sure your device has audio output and try again.');
      setIsSpeaking(false);
      setIsTesting(false);
    };

    // Store the utterance
    speechUtterance.current = utterance;
    
    // Speak
    try {
      speechSynthesis.current.speak(utterance);
      return true;
    } catch (err) {
      console.error('Error speaking:', err);
      setError('Error playing voice. Please try again.');
      return false;
    }
  };

  const testVoice = () => {
    setIsTesting(true);
    const testMessage = 'This is a test of the voice reminder system.';
    speakText(testMessage);
  };

  const enableVoiceAlerts = () => {
    if (!isSpeechSynthesisSupported()) {
      setError('Speech synthesis is not supported in your browser. Please try Chrome, Edge, or Safari.');
      return;
    }
    
    setIsVoiceEnabled(true);
    setSuccess('Voice alerts are now enabled. Click "Test Voice" to verify.');
    setTimeout(() => setSuccess(''), 5000);
  };

  const formatDateTime = (dateTimeString) => {
    if (!dateTimeString) return '';
    const date = new Date(dateTimeString);
    return date.toLocaleString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };


  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validate inputs
    if (!examName || !examTime || !reminderTime) {
      setError('Please fill in all fields.');
      return;
    }

    const now = new Date();
    const selectedReminderTime = new Date(reminderTime);
    const selectedExamTime = new Date(examTime);

    if (selectedReminderTime >= selectedExamTime) {
      setError('Reminder time must be before the exam time.');
      return;
    }

    if (selectedReminderTime <= now) {
      setError('Reminder time must be in the future.');
      return;
    }

    // Clear any existing timeout
    if (timerId) {
      clearTimeout(timerId);
    }

    // Calculate delay in milliseconds
    const delay = selectedReminderTime.getTime() - now.getTime();

    // Set the reminder
    const newTimerId = setTimeout(() => {
      const message = `Reminder. Your exam ${examName} is scheduled at ${formatDateTime(examTime)}.`;
      speakText(message);
      
      // Show a success message that will be spoken
      setSuccess(`Reminder triggered for ${examName} at ${formatDateTime(reminderTime)}`);
    }, delay);

    setTimerId(newTimerId);
    setSuccess(`Reminder set for ${formatDateTime(reminderTime)}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-md overflow-hidden">
        <div className="p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Voice-Enabled Exam Reminder</h1>
            <p className="mt-2 text-sm text-gray-600">
              Schedule voice alerts for upcoming exams.
            </p>
            <p className="mt-1 text-xs text-gray-500">
              For demo purposes, you may set the reminder time a few seconds from now.
            </p>
          </div>

          {error && (
            <div className="mb-6 p-3 bg-red-50 text-red-700 rounded-md text-sm">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-6 p-3 bg-green-50 text-green-700 rounded-md text-sm">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Exam Details */}
            <div>
              <h2 className="text-lg font-medium text-gray-900 mb-4">Exam Details</h2>
              <div className="space-y-4">
                <div>
                  <label htmlFor="examName" className="block text-sm font-medium text-gray-700">
                    Exam Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="examName"
                    value={examName}
                    onChange={(e) => setExamName(e.target.value)}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    placeholder="e.g., Final Mathematics Exam"
                    aria-required="true"
                    aria-label="Enter exam name"
                  />
                </div>

                <div>
                  <label htmlFor="examTime" className="block text-sm font-medium text-gray-700">
                    Exam Date & Time <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="datetime-local"
                    id="examTime"
                    value={examTime}
                    onChange={(e) => setExamTime(e.target.value)}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    aria-required="true"
                    aria-label="Select exam date and time"
                  />
                </div>
              </div>
            </div>

            {/* Reminder Time */}
            <div>
              <h2 className="text-lg font-medium text-gray-900 mb-4">Reminder Time</h2>
              <div>
                <label htmlFor="reminderTime" className="block text-sm font-medium text-gray-700">
                  Reminder Date & Time <span className="text-red-500">*</span>
                </label>
                <input
                  type="datetime-local"
                  id="reminderTime"
                  value={reminderTime}
                  onChange={(e) => setReminderTime(e.target.value)}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  aria-required="true"
                  aria-label="Select reminder date and time"
                />
              </div>
            </div>

            <div className="flex flex-col space-y-3 sm:flex-row sm:space-y-0 sm:space-x-4">
              {!isVoiceEnabled ? (
                <button
                  type="button"
                  onClick={enableVoiceAlerts}
                  disabled={isSpeaking}
                  className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label="Enable voice alerts"
                >
                  {isSpeaking ? 'Initializing...' : 'Enable Voice Alerts'}
                </button>
              ) : (
                <>
                  <button
                    type="submit"
                    disabled={isSpeaking}
                    className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed"
                    aria-label="Set voice reminder"
                  >
                    {isSpeaking ? 'Speaking...' : 'Set Voice Reminder'}
                  </button>
                  <button
                    type="button"
                    onClick={testVoice}
                    disabled={isSpeaking}
                    className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed"
                    aria-label="Test voice"
                  >
                    {isSpeaking ? 'Speaking...' : 'Test Voice'}
                  </button>
                </>
              )}
              
              <Link
                to="/"
                className="w-full flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 text-center disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Cancel and go back to home"
              >
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default VoiceReminder;
