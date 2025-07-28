// Image optimization strategy for different use cases

export const IMAGE_STRATEGY = {
  // Large images for social sharing (Facebook, Twitter, LinkedIn)
  social: {
    default: "/assets/tlfg social_1753662514681.png",
    width: 1200,
    height: 630,
    purpose: "Social media sharing with maximum visual impact"
  },
  
  // Smaller images for search results and performance
  search: {
    default: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjE1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8IS0tIFdhc2hpbmcgbWFjaGluZSBpY29uIC0tPgogIDxyZWN0IHg9IjIwIiB5PSIzMCIgd2lkdGg9IjUwIiBoZWlnaHQ9IjUwIiBmaWxsPSIjMDU5NjY5IiByeD0iNCIvPgogIDxjaXJjbGUgY3g9IjQ1IiBjeT0iNTUiIHI9IjE1IiBmaWxsPSIjZmZmZmZmIi8+CiAgPGNpcmNsZSBjeD0iNDUiIGN5PSI1NSIgcj0iOCIgZmlsbD0iIzFhMzY1ZCIvPgogIDxjaXJjbGUgY3g9IjM1IiBjeT0iNDAiIHI9IjIiIGZpbGw9IiNmZmZmZmYiLz4KICA8Y2lyY2xlIGN4PSI1NSIgY3k9IjQwIiByPSIyIiBmaWxsPSIjZmZmZmZmIi8+CiAgCiAgPCEtLSBUZXh0IC0tPgogIDx0ZXh0IHg9IjgwIiB5PSI1MCIgZm9udC1mYW1pbHk9IkludGVyLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjI4IiBmb250LXdlaWdodD0iYm9sZCIgZmlsbD0iIzFhMzY1ZCI+CiAgICBUSEUgTEFVTkRST01BVAogIDwvdGV4dD4KICA8dGV4dCB4PSI4MCIgeT0iNzUiIGZvbnQtZmFtaWx5PSJJbnRlciwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiMxYTM2NWQiPgogICAgRklOQU5DSUFMIEdST1VQCiAgPC90ZXh0Pgo8L3N2Zz4=",
    purpose: "Fast loading search result previews with transparent background"
  },
  
  // Profile/avatar images
  profile: {
    nick: "/assets/460672100_531600456183583_4302237929172513944_n_1753613127753.jpg",
    purpose: "Personal branding and about pages"
  }
};

// Helper functions
export function getSocialImageUrl() {
  return `${window.location.origin}${IMAGE_STRATEGY.social.default}`;
}

export function getSearchImageUrl() {
  return `${window.location.origin}${IMAGE_STRATEGY.search.default}`;
}

export function getProfileImageUrl() {
  return `${window.location.origin}${IMAGE_STRATEGY.profile.nick}`;
}

// Comprehensive image strategy for meta tags
export function getOptimalImageForContext(context: 'social' | 'search' | 'profile' = 'social') {
  switch (context) {
    case 'social':
      return getSocialImageUrl();
    case 'search':
      return getSearchImageUrl();
    case 'profile':
      return getProfileImageUrl();
    default:
      return getSocialImageUrl();
  }
}