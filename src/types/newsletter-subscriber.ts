export interface NewsletterSubscriber {
  id: string;
  email: string;
  status: 'active' | 'unsubscribed';
  source: string;
  createdAt: string;
  updatedAt: string;
}

export interface NewsletterSubscribeInput {
  email: string;
  source?: string;
}
