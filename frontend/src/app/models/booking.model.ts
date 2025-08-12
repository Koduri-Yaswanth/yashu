export interface Customer {
  id: number;
  customerName: string;
  email: string;
  mobileNumber: string;
  countryCode: string;
  address: string;
  role: string;
}

export interface Booking {
  id?: string;
  bookingId?: string;
  customerId?: number;
  receiverName: string;
  receiverAddress: string;
  receiverPin: string;
  receiverMobile: string;
  parcelWeight: number;
  parcelWeightInGram?: number;
  parcelContents: string;
  parcelContentsDescription?: string;
  deliveryType: DeliveryType;
  parcelDeliveryType?: string;
  packingPreference: PackingPreference;
  parcelPackingPreference?: string;
  pickupDateTime?: string;
  parcelPickupTime?: string;
  dropDateTime?: string;
  parcelDropoffTime?: string;
  status: ParcelStatus;
  parcelStatus?: ParcelStatus;
  totalCost?: number;
  parcelServiceCost?: number;
  createdAt?: string;
  updatedAt?: string;
  customer?: Customer;
}

export interface BookingRequest {
  receiverName: string;
  receiverAddress: string;
  receiverPin?: string;
  receiverMobile: string;
  parcelWeightInGram: number;
  parcelContentsDescription: string;
  parcelDeliveryType: string;
  parcelPackingPreference: string;
  parcelPickupTime: string;
  parcelDropoffTime: string;
}

export interface BookingResponse {
  success: boolean;
  message: string;
  booking?: Booking;
}

export interface BookingPage {
  content: Booking[];
  totalElements: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
}

export enum DeliveryType {
  STANDARD = 'STANDARD',
  EXPRESS = 'EXPRESS',
  SAME_DAY = 'SAME_DAY'
}

export enum PackingPreference {
  BASIC = 'BASIC',
  PREMIUM = 'PREMIUM'
}

export enum ParcelStatus {
  SCHEDULED = 'SCHEDULED',
  PICKED_UP = 'PICKED_UP',
  ASSIGNED = 'ASSIGNED',
  BOOKED = 'BOOKED',
  IN_TRANSIT = 'IN_TRANSIT',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED'
} 