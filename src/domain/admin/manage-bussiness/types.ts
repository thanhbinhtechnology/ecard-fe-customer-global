export interface BusinessItem {
  id: string;
  companyName: string;
  email: string;
  slug?: string;
  businessCode?: string;
  taxCode?: string;
  phone?: string;
  website?: string;
  address?: string;
  contactPersonName?: string;
  contactPersonPhone?: string;
  contactPersonEmail?: string;
  isActive?: boolean;
  createdAt?: string;
}

export interface BusinessFiltersValue {
  search: string;
  taxCode: string;
  status: 'all' | 'active' | 'inactive';
}
