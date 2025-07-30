import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, Printer } from "lucide-react";

const meetingNotes = `# RYAN SMITH MEETING NOTES - EVI INDUSTRIES PARTNERSHIP

## KEY TALKING POINTS FOR DALLAS MEETING

### 🎯 OPENING POSITIONING
- "Ryan, I didn't drive 4 hours to sell you software. I drove here to show you industry domination."
- "My AI + Your infrastructure = We own commercial laundry before anyone else gets close."

### 💪 COMPETITIVE ADVANTAGES (IMPOSSIBLE TO REPLICATE)
1. **30+ Years Industry Experience** - Ryan can't buy this
2. **AI System Ready NOW** - Not in development, operational 
3. **Real Equipment Knowledge** - Authentic laundromat scenarios
4. **Integration Architecture Complete** - Ready for whatever Dexter connectivity exists

### 🔥 THE PERFECT BUSINESS MODEL ALIGNMENT
**Ryan's Current Model:**
- Customer calls EVI for service → EVI dispatches technician → Diagnoses issue → Fixes or recommends replacement

**With LaundryIQ AI Enhancement:**
- Equipment predicts failure 2-3 weeks ahead → EVI calls customer proactively → "Your T-600 needs a belt replacement before it fails" → Customer sees EVI as proactive partner → Higher trust = MORE EQUIPMENT SALES

### 📊 AI ACCURACY & ROADMAP
- **Current**: 92% diagnostic accuracy (production-ready)
- **Future**: 96-98% with dual AI validation (OpenAI + Claude)
- **Value**: Higher accuracy = more customer trust = faster EVI adoption
- **Pitch**: "We're launching with 92% accuracy today, but our dual AI roadmap gets us to 96-98%. That's the highest diagnostic accuracy in the commercial laundry industry."

### 💰 REVENUE MULTIPLICATION FOR EVI
**Equipment Sales Enhancement:**
- **OLD**: Reactive service → "Can you fix this old machine?"
- **NEW**: Proactive AI alerts → "This machine will fail soon, here's your replacement options" → Equipment sale opportunity

**Service Call Enhancement:**
- Higher-margin proactive service > reactive emergency calls
- Equipment sales triggered by predictive insights  
- Customer retention through superior service experience
- Competitive advantage in equipment recommendations

### 🚀 TECHNICAL READINESS
**What's Ready NOW:**
- Complete AI diagnostic system (92% accuracy with OpenAI)
- Full equipment analysis pipeline
- Predictive maintenance algorithms
- Real-time data processing architecture
- Integration framework built for Dexter equipment data structure

**What We Need:**
- One Dexter equipment data endpoint (REST API, webhook, or data stream)
- Authentication credentials for that endpoint
- Equipment data format documentation

**Integration Timeline:**
- Day 1: Get endpoint access and test connection
- Day 2-3: Map their data format to our AI system
- Day 4-7: Deploy across EVI's network of locations
- Week 2+: Scale to all 425+ technicians nationwide

### 🎯 CLOSING POWER STATEMENT
"Ryan, this doesn't replace your service calls - it creates BETTER service calls. Instead of emergency repairs, your technicians become trusted advisors saying 'Here's what's going to fail and here's the new equipment that prevents it.'"

### 🔧 TECHNICAL DEMO HIGHLIGHTS
- Live equipment analysis of Dallas-area laundromats
- Real-time diagnostic accuracy demonstration
- Predictive maintenance cost avoidance calculations
- Integration-ready architecture showcase

### ⚡ URGENCY FACTORS
- Industry AI race is heating up
- First-mover advantage in commercial laundry AI
- EVI's 43.7% market share position at risk if competitors get AI first
- LaundryIQ already production-ready - no development delays

### 🤝 PARTNERSHIP BENEFITS
**EVI Gets:**
- Higher-value proactive service calls
- Equipment sales opportunities through predictive insights
- Customer loyalty through superior service experience
- AI competitive advantage in market

**LaundryIQ Gets:**
- Real equipment data access through EVI's network
- EVI's massive distribution network (425+ technicians)
- Proven business infrastructure to scale on

**Customers Get:**
- Avoided downtime through predictive maintenance
- Proactive service instead of emergency repairs
- Better equipment lifecycle management
- Cost savings through prevented failures

---
**REMEMBER**: You're not selling a concept - you're offering immediate capability. The hard work is done. We just need the data connection to unleash it across EVI's entire infrastructure.`;

export default function MeetingNotes() {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(meetingNotes);
  };

  const printNotes = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <Card className="shadow-lg">
          <CardHeader className="bg-blue-900 text-white">
            <div className="flex justify-between items-center">
              <CardTitle className="text-2xl">Ryan Smith Meeting Notes</CardTitle>
              <div className="space-x-2">
                <Button 
                  onClick={copyToClipboard}
                  variant="outline" 
                  size="sm"
                  className="bg-white text-blue-900 hover:bg-gray-100"
                >
                  <Copy className="w-4 h-4 mr-2" />
                  Copy
                </Button>
                <Button 
                  onClick={printNotes}
                  variant="outline" 
                  size="sm"
                  className="bg-white text-blue-900 hover:bg-gray-100"
                >
                  <Printer className="w-4 h-4 mr-2" />
                  Print
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-8">
            <div className="whitespace-pre-wrap font-mono text-sm leading-relaxed">
              {meetingNotes}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}