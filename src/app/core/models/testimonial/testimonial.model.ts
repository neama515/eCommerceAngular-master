
export interface Testimonial {
  _id: string;

  content: string;

  stars: number;

  status: 'pending' | 'approved' | 'refused';

  userId:
    | string
    | {
        _id: string;
        name: string;
      };

  userName?: string;

  createdAt?: string;
    isViewed: boolean;

}
