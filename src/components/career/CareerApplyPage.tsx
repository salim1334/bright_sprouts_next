'use client';

import Link from 'next/link';
import HeaderFooter from '@/components/shares/header-footer';
import SiteThemeStyles from '@/components/SiteThemeStyles';
import CareerJobOpportunities from '@/components/career/CareerJobOpportunities';
import type { SiteContent } from '@/types/site-content';

interface CareerApplyPageProps {
  content: SiteContent;
}

export default function CareerApplyPage({ content }: CareerApplyPageProps) {
  return (
    <>
      <SiteThemeStyles theme={content.theme} />
      <HeaderFooter footer={content.footer}>
        <section id="career-apply" className="color-section career-apply-page">
          <div className="container pb-5">
            <div className="row justify-content-center mb-4">
              <div className="col-lg-10 text-center">
                <h1>{content.career.title}</h1>
                <p className="mb-0">{content.career.description}</p>
              </div>
            </div>

            <CareerJobOpportunities />

            <p className="text-center mt-4 mb-0">
              <Link href="/" className="btn btn-secondary">
                Back to homepage
              </Link>
            </p>
          </div>
        </section>
      </HeaderFooter>
    </>
  );
}
