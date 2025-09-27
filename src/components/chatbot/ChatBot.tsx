import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Bot, User, MessageCircle, Phone, Mail, ArrowRight, Clock, CreditCard, MapPin, Shield } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Card, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';

interface Message {
  id: string;
  type: 'bot' | 'user';
  content: string;
  timestamp: Date;
  options?: ChatOption[];
  isTyping?: boolean;
}

interface ChatOption {
  id: string;
  text: string;
  action: string;
  icon?: React.ReactNode;
}

interface ChatBotProps {
  isOpen: boolean;
  onClose: () => void;
}

const initialQuickActions: ChatOption[] = [
  {
    id: 'booking-help',
    text: 'Booking Help',
    action: 'booking_help',
    icon: <CreditCard className="w-4 h-4" />
  },
  {
    id: 'cancellation',
    text: 'Cancellation & Refunds',
    action: 'cancellation',
    icon: <Clock className="w-4 h-4" />
  },
  {
    id: 'travel-requirements',
    text: 'Travel Requirements',
    action: 'travel_requirements',
    icon: <MapPin className="w-4 h-4" />
  },
  {
    id: 'safety-insurance',
    text: 'Safety & Insurance',
    action: 'safety_insurance',
    icon: <Shield className="w-4 h-4" />
  }
];

const chatFlows = {
  greeting: {
    message: "Hi there! 👋 I'm TrotBot, your travel assistant. I'm here to help you with any questions about booking adventures, travel requirements, cancellations, and more. How can I assist you today?",
    options: initialQuickActions
  },
  booking_help: {
    message: "I'd be happy to help with your booking! What specific question do you have?",
    options: [
      { id: 'how-to-book', text: 'How do I book a tour?', action: 'how_to_book' },
      { id: 'payment-methods', text: 'What payment methods do you accept?', action: 'payment_methods' },
      { id: 'booking-confirmation', text: 'I haven\'t received my booking confirmation', action: 'booking_confirmation' },
      { id: 'modify-booking', text: 'Can I modify my booking?', action: 'modify_booking' }
    ]
  },
  how_to_book: {
    message: "Booking with TrotPlanet is easy! Here's how:\n\n1. 🔍 Browse our experiences or search for destinations\n2. 📅 Select your preferred dates and number of travelers\n3. 💳 Complete secure checkout with your payment details\n4. 📧 Receive instant confirmation via email\n5. 📱 Download your mobile voucher\n\nNeed help with a specific step?",
    options: [
      { id: 'find-tours', text: 'Help me find tours', action: 'find_tours' },
      { id: 'payment-help', text: 'Payment issues', action: 'payment_help' },
      { id: 'back-booking', text: '← Back to Booking Help', action: 'booking_help' }
    ]
  },
  payment_methods: {
    message: "We accept multiple payment methods for your convenience:\n\n💳 **Credit/Debit Cards**: Visa, Mastercard, American Express\n🅿️ **PayPal**: Secure PayPal payments\n🇨🇳 **AliPay**: For international travelers\n💙 **GCash**: Philippines mobile wallet\n🟢 **Maya (PayMaya)**: Philippines digital wallet\n\nAll payments are secured with 256-bit SSL encryption. We never store your payment information.",
    options: [
      { id: 'payment-security', text: 'Is my payment secure?', action: 'payment_security' },
      { id: 'payment-failed', text: 'My payment failed', action: 'payment_failed' },
      { id: 'back-booking', text: '← Back to Booking Help', action: 'booking_help' }
    ]
  },
  cancellation: {
    message: "I can help you with cancellations and refunds. What would you like to know?",
    options: [
      { id: 'cancel-policy', text: 'What\'s your cancellation policy?', action: 'cancel_policy' },
      { id: 'how-to-cancel', text: 'How do I cancel my booking?', action: 'how_to_cancel' },
      { id: 'refund-time', text: 'How long do refunds take?', action: 'refund_time' },
      { id: 'operator-cancelled', text: 'Tour operator cancelled my trip', action: 'operator_cancelled' }
    ]
  },
  cancel_policy: {
    message: "Our cancellation policy varies by tour operator, but here are the general guidelines:\n\n✅ **Free Cancellation**: Most tours offer free cancellation up to 24-48 hours before departure\n⏰ **7+ Days Before**: Usually full refund minus processing fees\n⚠️ **48 Hours Before**: Partial refund (typically 50%)\n❌ **24 Hours Before**: Usually non-refundable\n\nCheck your booking confirmation for specific terms. Weather-related cancellations by operators result in full refunds.",
    options: [
      { id: 'cancel-now', text: 'I want to cancel my booking', action: 'how_to_cancel' },
      { id: 'weather-cancel', text: 'What about weather cancellations?', action: 'weather_cancel' },
      { id: 'back-cancel', text: '← Back to Cancellation Help', action: 'cancellation' }
    ]
  },
  travel_requirements: {
    message: "I can help you prepare for your adventure! What do you need to know?",
    options: [
      { id: 'visa-requirements', text: 'Do I need a visa?', action: 'visa_requirements' },
      { id: 'what-to-pack', text: 'What should I pack?', action: 'what_to_pack' },
      { id: 'age-restrictions', text: 'Are there age restrictions?', action: 'age_restrictions' },
      { id: 'dietary-restrictions', text: 'I have dietary restrictions', action: 'dietary_restrictions' }
    ]
  },
  safety_insurance: {
    message: "Your safety is our top priority! How can I help you feel confident about your adventure?",
    options: [
      { id: 'safety-measures', text: 'What safety measures are in place?', action: 'safety_measures' },
      { id: 'travel-insurance', text: 'Do I need travel insurance?', action: 'travel_insurance' },
      { id: 'emergency-support', text: 'Emergency support during tours', action: 'emergency_support' },
      { id: 'operator-verification', text: 'How are operators verified?', action: 'operator_verification' }
    ]
  },
  safety_measures: {
    message: "We take safety seriously with multiple layers of protection:\n\n🛡️ **DOT-Accredited Operators**: All partners are government-certified\n👨‍🏫 **Licensed Guides**: Professional, trained local guides\n🎒 **Safety Equipment**: Provided for all adventure activities\n📞 **24/7 Emergency Support**: Always available during tours\n🏥 **First Aid Trained**: Guides certified in first aid\n📋 **Safety Briefings**: Comprehensive pre-tour safety instructions\n\nEvery tour undergoes safety assessment before listing.",
    options: [
      { id: 'emergency-contact', text: 'Emergency contact numbers', action: 'emergency_contact' },
      { id: 'insurance-recommend', text: 'Do you recommend insurance?', action: 'travel_insurance' },
      { id: 'back-safety', text: '← Back to Safety Help', action: 'safety_insurance' }
    ]
  },
  live_agent: {
    message: "I'll connect you with one of our travel specialists who can provide personalized assistance. Please provide your contact information and a brief description of how we can help you.",
    options: [
      { id: 'phone-callback', text: '📞 Request Phone Callback', action: 'phone_callback' },
      { id: 'email-support', text: '📧 Email Support', action: 'email_support' },
      { id: 'urgent-help', text: '🚨 Urgent Travel Emergency', action: 'urgent_help' }
    ]
  }
};

export const ChatBot: React.FC<ChatBotProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [currentFlow, setCurrentFlow] = useState('greeting');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Initialize with greeting
      setTimeout(() => {
        addBotMessage(chatFlows.greeting.message, chatFlows.greeting.options);
      }, 500);
    }
  }, [isOpen]);

  const addBotMessage = (content: string, options?: ChatOption[]) => {
    const message: Message = {
      id: Date.now().toString(),
      type: 'bot',
      content,
      timestamp: new Date(),
      options
    };
    setMessages(prev => [...prev, message]);
  };

  const addUserMessage = (content: string) => {
    const message: Message = {
      id: Date.now().toString(),
      type: 'user',
      content,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, message]);
  };

  const simulateTyping = (callback: () => void, delay = 1000) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      callback();
    }, delay);
  };

  const handleOptionClick = (option: ChatOption) => {
    addUserMessage(option.text);
    
    simulateTyping(() => {
      const flow = chatFlows[option.action as keyof typeof chatFlows];
      if (flow) {
        addBotMessage(flow.message, flow.options);
        setCurrentFlow(option.action);
      } else {
        // Handle special actions
        handleSpecialAction(option.action);
      }
    });
  };

  const handleSpecialAction = (action: string) => {
    switch (action) {
      case 'find_tours':
        addBotMessage("Great! I can help you find the perfect adventure. You can:\n\n🔍 **Browse by Category**: Adventure, Cultural, Nature, Beach, Mountain, Wildlife\n🗺️ **Search by Destination**: Philippines, Southeast Asia, and more\n💰 **Filter by Budget**: Find tours within your price range\n📅 **Check Availability**: See what's available for your dates\n\nWould you like me to connect you with a travel specialist for personalized recommendations?", [
          { id: 'live-agent', text: 'Yes, connect me with a specialist', action: 'live_agent' },
          { id: 'browse-myself', text: 'I\'ll browse on my own', action: 'browse_myself' }
        ]);
        break;
      
      case 'payment_security':
        addBotMessage("Absolutely! Your payment security is guaranteed:\n\n🔒 **256-bit SSL Encryption**: Bank-level security\n🛡️ **PCI DSS Compliant**: Industry standard compliance\n🚫 **No Storage**: We never store your payment details\n✅ **Verified Partners**: All payment processors are certified\n🔐 **Fraud Protection**: Advanced fraud detection systems\n\nYour financial information is as secure as online banking.", [
          { id: 'payment-failed', text: 'My payment still failed', action: 'payment_failed' },
          { id: 'back-booking', text: '← Back to Booking Help', action: 'booking_help' }
        ]);
        break;
      
      case 'emergency_contact':
        addBotMessage("Here are your emergency contact numbers:\n\n🚨 **24/7 Emergency Hotline**: +63 912 345 6789\n📧 **Emergency Email**: emergency@trotplanet.com\n💬 **WhatsApp Support**: +63 912 345 6789\n🏥 **Local Emergency Services**: 911 (Philippines)\n\n**During Tours**: Your guide will have direct contact with our emergency response team. Keep these numbers saved in your phone!", [
          { id: 'save-contacts', text: 'How do I save these contacts?', action: 'save_contacts' },
          { id: 'back-safety', text: '← Back to Safety Help', action: 'safety_insurance' }
        ]);
        break;
      
      case 'live_agent':
        addBotMessage("I'll connect you with one of our travel specialists! They're available:\n\n📞 **Phone Support**: Mon-Fri, 9AM-6PM PST\n💬 **Live Chat**: Available 24/7\n📧 **Email Support**: Response within 24 hours\n\nWhat's the best way to reach you?", chatFlows.live_agent.options);
        break;
      
      case 'phone_callback':
        addBotMessage("Perfect! I'll arrange a phone callback for you. Please provide:\n\n📱 Your phone number\n🕐 Preferred time for callback\n📝 Brief description of your inquiry\n\nOur travel specialists typically call back within 2 hours during business hours.", [
          { id: 'callback-form', text: 'Fill callback form', action: 'callback_form' },
          { id: 'other-contact', text: 'Try another contact method', action: 'live_agent' }
        ]);
        break;
      
      default:
        addBotMessage("I understand you need help with that. Let me connect you with a human agent who can provide more detailed assistance.", [
          { id: 'live-agent', text: 'Connect with live agent', action: 'live_agent' },
          { id: 'main-menu', text: '← Back to main menu', action: 'greeting' }
        ]);
    }
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;
    
    addUserMessage(inputValue);
    const userInput = inputValue.toLowerCase();
    setInputValue('');
    
    // Simple keyword matching for free-form input
    simulateTyping(() => {
      if (userInput.includes('book') || userInput.includes('reservation')) {
        const flow = chatFlows.booking_help;
        addBotMessage(flow.message, flow.options);
      } else if (userInput.includes('cancel') || userInput.includes('refund')) {
        const flow = chatFlows.cancellation;
        addBotMessage(flow.message, flow.options);
      } else if (userInput.includes('visa') || userInput.includes('travel') || userInput.includes('requirement')) {
        const flow = chatFlows.travel_requirements;
        addBotMessage(flow.message, flow.options);
      } else if (userInput.includes('safe') || userInput.includes('insurance') || userInput.includes('emergency')) {
        const flow = chatFlows.safety_insurance;
        addBotMessage(flow.message, flow.options);
      } else if (userInput.includes('human') || userInput.includes('agent') || userInput.includes('person')) {
        const flow = chatFlows.live_agent;
        addBotMessage(flow.message, flow.options);
      } else {
        addBotMessage("I understand you're looking for help. Let me show you the main topics I can assist with, or I can connect you with a human agent for more specific questions.", [
          ...initialQuickActions,
          { id: 'live-agent', text: '👤 Talk to a human agent', action: 'live_agent' }
        ]);
      }
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-end p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md h-[600px] flex flex-col border border-slate-200">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-200 bg-gradient-to-r from-amber-500 to-amber-400 rounded-t-2xl">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-white">TrotBot</h3>
              <p className="text-xs text-white/80">Travel Assistant</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[80%] ${message.type === 'user' ? 'order-2' : 'order-1'}`}>
                <div
                  className={`rounded-2xl px-4 py-2 ${
                    message.type === 'user'
                      ? 'bg-amber-500 text-white'
                      : 'bg-slate-100 text-slate-900'
                  }`}
                >
                  <p className="text-sm whitespace-pre-line">{message.content}</p>
                </div>
                
                {message.options && (
                  <div className="mt-3 space-y-2">
                    {message.options.map((option) => (
                      <button
                        key={option.id}
                        onClick={() => handleOptionClick(option)}
                        className="w-full text-left p-3 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:border-amber-200 transition-colors text-sm flex items-center"
                      >
                        {option.icon && <span className="mr-2">{option.icon}</span>}
                        {option.text}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                message.type === 'user' ? 'order-1 ml-2 bg-amber-100' : 'order-2 mr-2 bg-slate-200'
              }`}>
                {message.type === 'user' ? (
                  <User className="w-4 h-4 text-amber-600" />
                ) : (
                  <Bot className="w-4 h-4 text-slate-600" />
                )}
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="flex items-center space-x-2 bg-slate-100 rounded-2xl px-4 py-2">
                <Bot className="w-4 h-4 text-slate-600" />
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t border-slate-200">
          <div className="flex space-x-2">
            <Input
              placeholder="Type your message..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              className="flex-1"
            />
            <Button
              onClick={handleSendMessage}
              disabled={!inputValue.trim()}
              variant="gold"
              size="sm"
              className="px-3"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
          <p className="text-xs text-slate-500 mt-2 text-center">
            Powered by TrotPlanet AI • Available 24/7
          </p>
        </div>
      </div>
    </div>
  );
};