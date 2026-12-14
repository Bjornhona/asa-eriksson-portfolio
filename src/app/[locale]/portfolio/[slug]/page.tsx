import HeroSection, {
  ButtonsProps,
} from "@/components/HeroSection/HeroSection";
import { Github, Globe, MailIcon } from "lucide-react";
import { notFound } from "next/navigation";
import { portfolioItems } from "../portfolioProjects";
import { PortfolioItem } from "../portfolioProjects";
import { getTranslations } from "next-intl/server";
import { Metadata } from "next";
import { locales, type Locale } from "@/i18n/config";
import { createMetadata } from "@/lib/seo/metadata";
import ProjectDataSection from "@/components/sections/Portfolio/ProjectData";
import PortfolioTimeline from "@/components/sections/Portfolio/Timeline";
import CtaSection from "@/components/sections/CtaSection";
import BackButton from "@/components/BackButton/BackButton";

export async function generateStaticParams() {
  return portfolioItems.flatMap((project) =>
    locales.map((locale) => ({ locale, slug: project.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = portfolioItems.find((p) => p.slug === slug);
  if (!project) return {};

  const t = await getTranslations({
    locale,
    namespace: "portfolio.work",
  });

  const projectTitle = t(`${project.text}.title`);

  // `createMetadata` appends the site name, so the title only carries the
  // project and its section. `authors`/`creator`/`publisher` are inherited
  // from the root layout.
  return createMetadata({
    locale,
    path: `/portfolio/${slug}`,
    title: `${projectTitle} | Portfolio`,
    description: t(`${project.text}.description`),
    image: project.images.hero,
    imageAlt: t(`${project.text}.alt`),
    imageWidth: 1200,
    imageHeight: 630,
    type: "article",
  });
}

const PortfolioDetailPage = async ({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) => {
  const { slug } = await params;
  if (!slug) {
    notFound();
  }

  const project: PortfolioItem | undefined = portfolioItems.find(
    (project) => project.slug === slug,
  );
  if (!project) {
    notFound();
  }

  const t = await getTranslations(`portfolio.work`);

  const backButton: React.ReactNode = (
    <BackButton href="/portfolio" label={t("backToPortfolio")} />
  );

  const baseButtons: ButtonsProps[] = [
    {
      href: project.visitSiteUrl || "",
      icon: <Globe className="w-4 h-4" />,
      label: t("hero.viewLive"),
    },
    {
      href: "/contact",
      icon: <MailIcon className="w-4 h-4" />,
      label: t("hero.contactMe"),
    },
  ];

  const buttons: ButtonsProps[] = project.githubRepoName
    ? [
        ...baseButtons,
        {
          href: `https://github.com/bjornhona/${project.githubRepoName}`,
          icon: <Github className="w-4 h-4" />,
          label: t("hero.github"),
        },
      ]
    : baseButtons;

  return (
    <div
      id="portfolio-details"
      className="relative container max-w-full pt-[64px] pb-32"
    >
      <HeroSection
        imageSrc={project.images.hero}
        imageAlt={t(project.text + ".alt")}
        title={t(project.text + ".title")}
        subtitle={t(project.text + ".hero.subtitle")}
        texts={[t(project.text + ".hero.description")]}
        buttons={buttons}
        imageTransitionName={`project-image-${project.slug}`}
      />
      {backButton}
      <ProjectDataSection project={project} />
      <PortfolioTimeline project={project} />
      <CtaSection
        id="portfolio-cta-section"
        description={"portfolio.work." + project.text + ".finalCta.title"}
        buttonText={"portfolio.work." + project.text + ".finalCta.cta"}
        buttonHref="/contact"
      />
      {backButton}
    </div>
  );
};

export default PortfolioDetailPage;
