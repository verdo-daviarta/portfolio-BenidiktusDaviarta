import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CredentialGallery } from "@/components/credential-gallery";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ProjectGallery } from "@/components/project-gallery";
import { SocialProfileCards } from "@/components/social-profile-cards";
import { certifications } from "@/data/certifications";
import { educationDocuments } from "@/data/education";
import { portfolioSections } from "@/data/portfolio-sections";

type Props = { params: Promise<{ section: string }> };

export function generateStaticParams() {
  return portfolioSections.map(({ slug }) => ({ section: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section } = await params;
  const entry = portfolioSections.find(({ slug }) => slug === section);
  if (!entry) notFound();
  return {
    title: entry.title,
    description: entry.description,
    alternates: { canonical: `/portfolio/${entry.slug}` },
  };
}

export default async function PortfolioSection({ params }: Props) {
  const { section } = await params;
  const entry = portfolioSections.find(({ slug }) => slug === section);
  if (!entry) notFound();
  return (
    <>
      <Header detail />
      <main id="main-content" className="container portfolio-section-page">
        <div id="home">
          <Link className="text-link" href="/portfolio#explore">
            Back to portfolio
          </Link>
          {section === "work-gallery" ? (
            <ProjectGallery fullPage />
          ) : (
            <>
              <header className="section-heading portfolio-page-heading">
                <h1>{entry.title}</h1>
                <p className="section-description">{entry.description}</p>
              </header>
              {section === "certifications" && (
                <CredentialGallery
                  credentials={certifications}
                  filterLabel="Filter certifications"
                />
              )}
              {section === "education" && (
                <CredentialGallery
                  credentials={educationDocuments}
                  className="education-gallery"
                />
              )}
              {section === "social-media" && <SocialProfileCards />}
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
