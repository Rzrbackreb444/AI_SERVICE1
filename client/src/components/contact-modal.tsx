import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { X } from "lucide-react";

export default function ContactModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    interest: "",
    message: ""
  });

  useEffect(() => {
    const handleShowModal = () => setIsOpen(true);
    window.addEventListener('showContactModal', handleShowModal);
    return () => window.removeEventListener('showContactModal', handleShowModal);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const subject = `TLFG Inquiry - ${formData.interest || 'General'}`;
    const body = `
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Interest: ${formData.interest}

Message:
${formData.message}
    `.trim();

    const mailtoLink = `mailto:thelaundromatfb@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;
    
    setIsOpen(false);
    setFormData({ name: "", email: "", phone: "", interest: "", message: "" });
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-tlfg-dark">
            Connect with TLFG
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name">Full Name *</Label>
            <Input
              id="name"
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              className="focus:ring-tlfg-primary focus:border-tlfg-primary"
            />
          </div>

          <div>
            <Label htmlFor="email">Email *</Label>
            <Input
              id="email"
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
              className="focus:ring-tlfg-primary focus:border-tlfg-primary"
            />
          </div>

          <div>
            <Label htmlFor="phone">Phone</Label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
              className="focus:ring-tlfg-primary focus:border-tlfg-primary"
            />
          </div>

          <div>
            <Label htmlFor="interest">Interest *</Label>
            <Select value={formData.interest} onValueChange={(value) => setFormData(prev => ({ ...prev, interest: value }))}>
              <SelectTrigger className="focus:ring-tlfg-primary focus:border-tlfg-primary">
                <SelectValue placeholder="Select your interest..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="startup-funding">Startup Funding (Up to $500K)</SelectItem>
                <SelectItem value="business-financing">Business Financing ($10K-$5M)</SelectItem>
                <SelectItem value="acquisition-funding">Business Acquisition</SelectItem>
                <SelectItem value="equipment-financing">Equipment Financing</SelectItem>
                <SelectItem value="industry-consultation">Industry Consultation</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
              placeholder="Tell us about your project or funding needs..."
              className="focus:ring-tlfg-primary focus:border-tlfg-primary"
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-tlfg-primary hover:bg-tlfg-secondary text-white"
          >
            Send Message
          </Button>

          <p className="text-sm text-gray-600 text-center">
            All inquiries are sent directly to <strong>thelaundromatfb@gmail.com</strong>
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
}
