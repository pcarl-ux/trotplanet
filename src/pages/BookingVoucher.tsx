import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { 
  Download, 
  CheckCircle, 
  Calendar,
  Users,
  MapPin,
  Clock,
  Mail,
  Phone,
  QrCode,
  Share2,
  Home,
  Star,
  Shield
} from 'lucide-react';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { allTours } from '../data/mockData';

export const BookingVoucher: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [isDownloading, setIsDownloading] = useState(false);

  // Get booking details from URL params
  const bookingId = searchParams.get('bookingId');
  const tourId = searchParams.get('tourId');
  const date = searchParams.get('date');
  const travelers = searchParams.get('travelers');
  const total = searchParams.get('total');
  const customerName = searchParams.get('customerName');
  const email = searchParams.get('email');

  const tour = allTours.find(t => t.id === tourId);

  useEffect(() => {
    if (!bookingId || !tour) {
      navigate('/experience');
    }
  }, [bookingId, tour, navigate]);

  const generatePDF = async () => {
    setIsDownloading(true);
    
    try {
      // Create voucher content
      const voucherContent = `
        TROTPLANET BOOKING VOUCHER
        ========================
        
        Booking ID: ${bookingId}
        Date Issued: ${new Date().toLocaleDateString()}
        
        CUSTOMER INFORMATION
        -------------------
        Name: ${customerName}
        Email: ${email}
        
        TOUR DETAILS
        -----------
        Tour: ${tour?.title}
        Destination: ${tour?.destination.name}, ${tour?.destination.country}
        Date: ${new Date(date || '').toLocaleDateString()}
        Duration: ${tour?.duration} days
        Travelers: ${travelers} ${parseInt(travelers || '1') === 1 ? 'person' : 'people'}
        
        BOOKING SUMMARY
        --------------
        Tour Price: $${tour?.price.base} × ${travelers} travelers
        Total Amount: $${total}
        Payment Status: CONFIRMED
        
        IMPORTANT INFORMATION
        --------------------
        • Please arrive at the meeting point 30 minutes before departure
        • Bring a valid ID and this voucher (digital or printed)
        • Free cancellation up to 24 hours before departure
        • Contact support for any changes or questions
        
        INCLUSIONS
        ----------
        ${tour?.inclusions.map(item => `• ${item}`).join('\n        ')}
        
        WHAT TO BRING
        ------------
        • Comfortable walking shoes
        • Weather-appropriate clothing
        • Personal medications
        • Camera for memories
        
        CONTACT INFORMATION
        ------------------
        TrotPlanet Support: support@trotplanet.com
        Emergency Hotline: +63 912 345 6789
        
        Thank you for choosing TrotPlanet!
        Visit us at: https://trotplanet.com
        
        ========================
        This voucher is valid for the specified date and cannot be transferred.
      `;

      // Create and download the PDF-like text file
      const blob = new Blob([voucherContent], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `TrotPlanet-Voucher-${bookingId}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      // In a real implementation, you would use a PDF library like jsPDF or react-pdf
      console.log('Voucher downloaded successfully');
      
    } catch (error) {
      console.error('Error downloading voucher:', error);
    } finally {
      setIsDownloading(false);
    }
  };

  const shareVoucher = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'TrotPlanet Booking Voucher',
          text: `My booking confirmation for ${tour?.title}`,
          url: window.location.href
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Voucher link copied to clipboard!');
    }
  };

  if (!tour || !bookingId) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Booking Not Found</h2>
          <Button onClick={() => navigate('/experience')} variant="gold">
            Browse Tours
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-amber-50">
      {/* Success Header */}
      <div className="bg-gradient-to-r from-green-500 to-green-600 text-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Booking Confirmed!
          </h1>
          <p className="text-xl text-green-100 mb-2">
            Your adventure awaits! We've sent a confirmation email to {email}
          </p>
          <p className="text-green-200">
            Booking ID: <span className="font-mono font-semibold">{bookingId}</span>
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <Button
            variant="gold"
            size="lg"
            onClick={generatePDF}
            disabled={isDownloading}
            className="flex-1"
          >
            {isDownloading ? (
              <div className="flex items-center">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Generating...
              </div>
            ) : (
              <>
                <Download className="w-5 h-5 mr-2" />
                Download Voucher
              </>
            )}
          </Button>
          <Button variant="outline" size="lg" onClick={shareVoucher} className="flex-1">
            <Share2 className="w-5 h-5 mr-2" />
            Share Voucher
          </Button>
          <Button variant="outline" size="lg" onClick={() => navigate('/')} className="flex-1">
            <Home className="w-5 h-5 mr-2" />
            Back to Home
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Voucher Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Tour Information */}
            <Card className="overflow-hidden">
              <div className="relative h-48">
                <img
                  src={tour.imageUrls[0]}
                  alt={tour.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <h2 className="text-xl font-bold mb-1">{tour.title}</h2>
                  <div className="flex items-center text-sm">
                    <MapPin className="w-4 h-4 mr-1" />
                    {tour.destination.name}, {tour.destination.country}
                  </div>
                </div>
                <div className="absolute top-4 right-4">
                  <Badge variant="success">Confirmed</Badge>
                </div>
              </div>
              
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <Calendar className="w-5 h-5 text-slate-500 mr-3" />
                      <div>
                        <p className="text-sm text-slate-600">Departure Date</p>
                        <p className="font-semibold text-slate-900">
                          {new Date(date || '').toLocaleDateString('en-US', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <Users className="w-5 h-5 text-slate-500 mr-3" />
                      <div>
                        <p className="text-sm text-slate-600">Travelers</p>
                        <p className="font-semibold text-slate-900">
                          {travelers} {parseInt(travelers || '1') === 1 ? 'person' : 'people'}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <Clock className="w-5 h-5 text-slate-500 mr-3" />
                      <div>
                        <p className="text-sm text-slate-600">Duration</p>
                        <p className="font-semibold text-slate-900">{tour.duration} days</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <Star className="w-5 h-5 text-slate-500 mr-3" />
                      <div>
                        <p className="text-sm text-slate-600">Tour Rating</p>
                        <p className="font-semibold text-slate-900">{tour.rating} ★ ({tour.reviewCount} reviews)</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Customer Information */}
            <Card>
              <CardHeader>
                <h3 className="text-lg font-semibold text-slate-900">Customer Information</h3>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex items-center">
                    <Mail className="w-5 h-5 text-slate-500 mr-3" />
                    <div>
                      <p className="text-sm text-slate-600">Email</p>
                      <p className="font-medium text-slate-900">{email}</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Phone className="w-5 h-5 text-slate-500 mr-3" />
                    <div>
                      <p className="text-sm text-slate-600">Contact</p>
                      <p className="font-medium text-slate-900">On file</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Important Information */}
            <Card>
              <CardHeader>
                <h3 className="text-lg font-semibold text-slate-900">Important Information</h3>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                  <h4 className="font-medium text-amber-800 mb-2">Before You Go</h4>
                  <ul className="text-sm text-amber-700 space-y-1">
                    <li>• Arrive at meeting point 30 minutes before departure</li>
                    <li>• Bring valid ID and this voucher (digital or printed)</li>
                    <li>• Check weather conditions and dress appropriately</li>
                    <li>• Bring personal medications and essentials</li>
                  </ul>
                </div>
                
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h4 className="font-medium text-green-800 mb-2">Cancellation Policy</h4>
                  <p className="text-sm text-green-700">
                    Free cancellation up to 24 hours before departure. 
                    Contact our support team for any changes.
                  </p>
                </div>
                
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-medium text-blue-800 mb-2">Need Help?</h4>
                  <p className="text-sm text-blue-700">
                    Contact our 24/7 support team at support@trotplanet.com or +63 912 345 6789
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Summary & QR Code */}
          <div className="lg:col-span-1 space-y-6">
            {/* QR Code */}
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-32 h-32 bg-slate-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <QrCode className="w-16 h-16 text-slate-400" />
                </div>
                <h4 className="font-semibold text-slate-900 mb-2">Mobile Voucher</h4>
                <p className="text-sm text-slate-600">
                  Show this QR code at check-in or present your booking ID
                </p>
                <div className="mt-4 p-3 bg-slate-50 rounded-lg">
                  <p className="font-mono text-sm font-semibold text-slate-900">{bookingId}</p>
                </div>
              </CardContent>
            </Card>

            {/* Payment Summary */}
            <Card>
              <CardHeader>
                <h3 className="text-lg font-semibold text-slate-900">Payment Summary</h3>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Tour Price</span>
                  <span className="text-slate-900">${tour.price.base}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Travelers</span>
                  <span className="text-slate-900">× {travelers}</span>
                </div>
                <div className="border-t border-slate-200 pt-4">
                  <div className="flex justify-between font-semibold text-lg">
                    <span className="text-slate-900">Total Paid</span>
                    <span className="text-green-600">${total}</span>
                  </div>
                </div>
                <div className="flex items-center justify-center text-sm text-green-600 mt-4">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Payment Confirmed
                </div>
              </CardContent>
            </Card>

            {/* Safety & Trust */}
            <Card>
              <CardContent className="p-6 text-center">
                <Shield className="w-8 h-8 text-green-500 mx-auto mb-3" />
                <h4 className="font-semibold text-slate-900 mb-2">Protected Booking</h4>
                <p className="text-sm text-slate-600">
                  Your booking is protected by TrotPlanet's guarantee. 
                  Safe travels and enjoy your adventure!
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};