
import { MapProvider } from '../types';

export class NavigationService {
  /**
   * Opens the requested navigation provider with coordinates or address.
   * Implementation handles web-to-mobile deep link handovers.
   */
  static open(provider: MapProvider, destination: { lat?: number; lng?: number; address?: string }) {
    const { lat, lng, address } = destination;

    if (provider === 'google') {
      // Universal Link - Best for cross-platform reliability
      const baseUrl = 'https://www.google.com/maps/dir/?api=1';
      const destParam = lat && lng ? `${lat},${lng}` : encodeURIComponent(address || '');
      window.open(`${baseUrl}&destination=${destParam}`, '_blank');
    } else if (provider === 'waze') {
      /**
       * Refined Waze Universal Link. 
       * Using https://waze.com/ul is significantly more reliable than the waze:// scheme
       * as it handles the app-handoff via the OS's Universal Link / App Link system.
       */
      const baseUrl = 'https://waze.com/ul';
      const params = lat && lng 
        ? `ll=${lat},${lng}&navigate=yes` 
        : `q=${encodeURIComponent(address || '')}&navigate=yes`;
      
      const wazeUrl = `${baseUrl}?${params}`;
      
      // Using window.open allows the browser to handle the external protocol request more gracefully
      window.open(wazeUrl, '_blank');

      // Fallback logic for environments where the universal link might not trigger automatically
      setTimeout(() => {
        if (!document.hidden) {
           console.log("Waze navigation initiated. If the app did not open, check if it is installed.");
        }
      }, 2500);
    }
  }

  /**
   * Platform-specific Apple Maps fallback for iOS
   */
  static openAppleMaps(lat: number, lng: number) {
    window.open(`maps://?daddr=${lat},${lng}`, '_blank');
  }
}
