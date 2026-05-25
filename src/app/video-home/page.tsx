import type { Metadata } from 'next';
import HeaderFooter from '@/components/shares/header-footer';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Video Home',
  description: 'Video home page for Bright Sprouts Learning.',
  robots: { index: false, follow: false },
};

export default function VideoHomePage() {
  return (
    <HeaderFooter>
      <div className="pt-20">
        <section className="video-header">
          <div className="container text-center">
            <h1>Video Home</h1>
            <div className="video-wrapper mt-4">
              <Image
                src="/images/slide1.jpg"
                alt="Bright Sprouts Learning"
                width={800}
                height={450}
                className="img-fluid"
              />
            </div>
          </div>
        </section>
      </div>
    </HeaderFooter>
  );
}
