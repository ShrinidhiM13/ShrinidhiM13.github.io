import { Column, Heading, Icon, Media, Row, Text } from "@once-ui-system/core";
import { home, person } from "@/resources";

export function HeroSplit() {
  return (
    <Row
      fillWidth
      gap="48"
      vertical="center"
      paddingTop="24"
      s={{ direction: "column-reverse", gap: "24", paddingTop: "8" }}
    >
      <Column flex={7} gap="16">
        <Heading as="h1" textVariant="display-strong-l">
          {home.headline}
        </Heading>
        <Text textVariant="body-default-l" onBackground="neutral-weak" wrap="pretty">
          {home.subline}
        </Text>
        <Row gap="8" wrap paddingTop="8">
          <a
            href="/Shrinidhi_M_Resume_20122026.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-btn hero-btn-primary"
          >
            <Icon name="document" size="xs" />
            <span>Resume PDF</span>
          </a>
          <a
            href="https://github.com/ShrinidhiM13"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-btn"
          >
            <Icon name="github" size="xs" />
            <span>GitHub</span>
          </a>
          <a
            href="https://www.linkedin.com/in/shrinidhim2004/"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-btn"
          >
            <Icon name="linkedin" size="xs" />
            <span>LinkedIn</span>
          </a>
          <a href={`mailto:${person.email}`} className="hero-btn">
            <Icon name="email" size="xs" />
            <span>Email</span>
          </a>
        </Row>
      </Column>
      <Column flex={4} maxWidth="16.5rem" s={{ maxWidth: "15rem" }} gap="8">
        <Column fillWidth radius="l" overflow="hidden" border="neutral-alpha-medium">
          <Media
            priority
            src="/images/hero.jpg"
            alt="Shrinidhi M"
            aspectRatio="4 / 5"
            sizes="(max-width: 768px) 240px, 264px"
            radius="none"
          />
        </Column>
        <Text textVariant="label-default-xs" onBackground="neutral-weak" align="center">
          Mangalore, India
        </Text>
      </Column>
    </Row>
  );
}
