export interface Supporter {
  externalChannelId: string;
  displayName: string;
  profileImageUrl: string;
  tierId?: string;
  durationAtCurrentTier?: {
    amount: number;
    timeUnit: string;
  };
  lastEvent?: {
    duration: {
      amount: number;
      timeUnit: string;
    };
    type: string;
  };
  loyaltyBadge?: {
    thumbnailUrl: string;
  };
  durationTotal?: {
    amount: number;
    timeUnit: string;
  };
}

export interface StarWarsCrawlProps {
  subtitle?: string;
  supporters?: Supporter[];
  dataSourceUrl?: string;
}
