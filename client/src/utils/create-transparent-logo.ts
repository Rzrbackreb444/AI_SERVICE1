// Create transparent background version of TLFG logo for better search results

export function createTransparentLogo() {
  // Create canvas element
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  
  if (!ctx) return null;
  
  // Set canvas size
  canvas.width = 400;
  canvas.height = 150;
  
  // Clear background (transparent)
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  // Create TLFG logo with transparent background
  // Main text styling
  ctx.fillStyle = '#1a365d'; // TLFG dark blue
  ctx.font = 'bold 32px Inter, sans-serif';
  ctx.textAlign = 'left';
  
  // Draw "THE LAUNDROMAT"
  ctx.fillText('THE LAUNDROMAT', 80, 50);
  
  // Draw "FINANCIAL GROUP"
  ctx.font = 'bold 24px Inter, sans-serif';
  ctx.fillText('FINANCIAL GROUP', 80, 80);
  
  // Draw washing machine icon (simplified)
  ctx.fillStyle = '#059669'; // Teal color
  ctx.fillRect(20, 20, 50, 50);
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(45, 45, 15, 0, 2 * Math.PI);
  ctx.fill();
  
  // Add small circles for door
  ctx.fillStyle = '#1a365d';
  ctx.beginPath();
  ctx.arc(45, 45, 8, 0, 2 * Math.PI);
  ctx.fill();
  
  // Convert to data URL
  return canvas.toDataURL('image/png');
}

// Alternative: Use SVG for perfect transparency
export function createSVGLogo(): string {
  return `data:image/svg+xml;base64,${btoa(`
    <svg width="400" height="150" xmlns="http://www.w3.org/2000/svg">
      <!-- Washing machine icon -->
      <rect x="20" y="30" width="50" height="50" fill="#059669" rx="4"/>
      <circle cx="45" cy="55" r="15" fill="#ffffff"/>
      <circle cx="45" cy="55" r="8" fill="#1a365d"/>
      <circle cx="35" cy="40" r="2" fill="#ffffff"/>
      <circle cx="55" cy="40" r="2" fill="#ffffff"/>
      
      <!-- Text -->
      <text x="80" y="50" font-family="Inter, sans-serif" font-size="28" font-weight="bold" fill="#1a365d">
        THE LAUNDROMAT
      </text>
      <text x="80" y="75" font-family="Inter, sans-serif" font-size="20" font-weight="bold" fill="#1a365d">
        FINANCIAL GROUP
      </text>
    </svg>
  `)}`}`;
}