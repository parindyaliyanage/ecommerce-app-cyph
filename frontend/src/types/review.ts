export interface Review {
  id: number;
  authorName: string;
  rating: number;
  comment: string;
  verified: boolean;
  createdAt: string;
}

export type ReviewSort = "LATEST" | "OLDEST" | "HIGHEST" | "LOWEST";

export interface CreateReviewRequest {
  authorName: string;
  rating: number;
  comment: string;
}
