export type HomeType = '1 BHK' | '2 BHK' | '3 BHK' | '4 BHK+' | 'Individual Room';

export type RoomType = 
  | 'Living Room' 
  | 'Bedroom' 
  | 'Dining Area' 
  | 'Home Office' 
  | 'Balcony' 
  | 'Bathroom' 
  | 'Kids Room' 
  | 'Other';

export interface PhotoUploadGuide {
  angleId: 'main' | 'opposite' | 'window' | 'furniture';
  title: string;
  description: string;
  sampleImageUrl: string;
}

export interface UploadedPhotoItem {
  id: string;
  roomType: RoomType;
  angleTitle: string;
  dataUrl: string;
  fileName: string;
}

export interface StylePreference {
  id: string;
  name: string;
  tagline: string;
  description: string;
  imageUrl: string;
  badge?: string;
}

export interface BudgetTier {
  id: string;
  title: string;
  range: string;
  description: string;
  recommendedFor: string;
}

export interface ConsultationFormData {
  // Step 1: Personal
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;

  // Step 2: Home
  homeType: HomeType;

  // Step 3: Space
  selectedRooms: RoomType[];

  // Step 4: Photos
  uploadedPhotos: UploadedPhotoItem[];

  // Step 5: Style
  selectedStyle: string;

  // Step 6: Budget
  selectedBudget: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: RoomType | 'Full Home';
  location: string;
  imageUrl: string;
  secondaryImageUrls?: string[];
  description: string;
  details: {
    spaceType: string;
    styleTag: string;
    budgetCategory: string;
    timeline: string;
  };
}

export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface CalendarDay {
  date: string; // YYYY-MM-DD
  dayName: string;
  displayDate: string;
  slots: TimeSlot[];
}
