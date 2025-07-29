console.log("Testing environment variables:");
console.log("VITE_GA_MEASUREMENT_ID:", import.meta.env.VITE_GA_MEASUREMENT_ID);
console.log("All VITE vars:", Object.keys(import.meta.env).filter(key => key.startsWith('VITE_')));