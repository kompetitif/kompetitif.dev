import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Heading from '@theme/Heading';
import IconExternalLink from '@theme/Icon/ExternalLink';
import Layout from '@theme/Layout';
import HeroIllustration from '@site/src/components/illustrations/Hero';
import JudgelsIllustration from '@site/src/components/illustrations/Judgels';
import TCFrameIllustration from '@site/src/components/illustrations/TCFrame';
import styles from './index.module.css';

const TCFRAME_URL = 'https://tcframe.kompetitif.dev';
const JUDGELS_URL = 'https://judgels.kompetitif.dev';

function Hero() {
  return (
    <header className={styles.hero}>
      <div>
        <Heading as="h1" className={styles.heroTitle}>
          Open-source tools for running programming contests
        </Heading>
        <div className={styles.heroActions}>
          <Link
            className="button button--primary button--lg"
            to={TCFRAME_URL}
            target="_self">
            Prepare test cases
          </Link>
          <Link
            className="button button--outline button--primary button--lg"
            to={JUDGELS_URL}
            target="_self">
            Run a contest
          </Link>
        </div>
      </div>
      <HeroIllustration className={styles.heroIllustration} />
    </header>
  );
}

type ToolProps = {
  name: string;
  logo: string;
  url: string;
  illustration: ReactNode;
  children: ReactNode;
};

function Tool({name, logo, url, illustration, children}: ToolProps) {
  return (
    <li className={styles.tool}>
      <div className={styles.cover}>{illustration}</div>
      <div className={styles.toolContent}>
        <Heading as="h3" className={styles.toolName}>
          <img className={styles.logo} src={useBaseUrl(logo)} alt="" />
          <Link to={url} target="_self">
            {name}
          </Link>
        </Heading>
        <p className={styles.description}>{children}</p>
      </div>
    </li>
  );
}

function Tools() {
  return (
    <section className={styles.section}>
      <Heading as="h2" className={styles.sectionTitle}>
        For setters and organizers
      </Heading>
      <ul className={styles.tools}>
        <Tool
          name="TCFrame"
          logo="/img/tcframe.svg"
          url={TCFRAME_URL}
          illustration={<TCFrameIllustration />}>
          A C++ framework for generating test cases, with declarative input/output
          formats and constraints.
        </Tool>
        <Tool
          name="Judgels"
          logo="/img/judgels.svg"
          url={JUDGELS_URL}
          illustration={<JudgelsIllustration />}>
          A platform for IOI- and ICPC-style contests, with batch, interactive,
          output-only, and functional problems.
        </Tool>
      </ul>
    </section>
  );
}

const USERS: {name: string; description: string; url: string}[] = [
  {
    name: 'TLX',
    description: 'Online judge',
    url: 'https://tlx.toki.id',
  },
  {
    name: 'OSN Informatika',
    description: 'Indonesian National Olympiad in Informatics',
    url: 'https://osn.toki.id',
  },
  {
    name: 'Liga Kompetitif Indonesia',
    description: 'Indonesian competitive programming league',
    url: 'https://kompetitif.id/liga',
  },
];

function TrustedBy() {
  return (
    <section className={clsx(styles.section, styles.trustedBy)}>
      <Heading as="h2" className={styles.sectionTitle}>
        Trusted by
      </Heading>
      <ul className={styles.users}>
        {USERS.map(({name, description, url}) => (
          <li key={name}>
            <span className={styles.userName}>
              <Link href={url}>
                {name}
                <IconExternalLink />
              </Link>
            </span>
            <span className={styles.userDescription}>{description}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={siteConfig.tagline}
      description="Open-source tools for generating test cases and running programming contests, built by Kompetitif.">
      <Hero />
      <main>
        <Tools />
        <TrustedBy />
      </main>
    </Layout>
  );
}
