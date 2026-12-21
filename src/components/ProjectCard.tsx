"use client";

import { Column, Flex, Heading, Icon, Row, SmartLink, Text } from "@once-ui-system/core";
import type { IconName } from "@/resources/icons";

interface ProjectCardProps {
  href: string;
  priority?: boolean;
  images?: string[];
  title: string;
  hasContent: boolean;
  description: string;
  avatars?: { src: string; "aria-label"?: string }[];
  link?: string;
  date?: string;
  icon?: IconName;
}

function pickIcon(title: string): IconName {
  const t = title.toLowerCase();
  if (t.includes("discharge")) return "rocket";
  if (t.includes("student") || t.includes("organization")) return "grid";
  if (t.includes("hrms") || t.includes("arkhr")) return "person";
  if (t.includes("hospital") || t.includes("readmission")) return "sparkle";
  if (t.includes("lead")) return "openLink";
  return "grid";
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  href,
  title,
  hasContent,
  description,
  link,
  date,
  icon,
}) => {
  const badgeIcon = icon ?? pickIcon(title);

  return (
    <Row
      fillWidth
      padding="20"
      gap="16"
      border="neutral-alpha-medium"
      radius="l"
      background="surface"
      vertical="start"
      s={{ direction: "column", gap: "12" }}
    >
      <div className="proj-icon-badge" aria-hidden="true">
        <Icon name={badgeIcon} size="m" onBackground="neutral-strong" />
      </div>
      <Column flex={1} gap="8">
        <Row fillWidth horizontal="between" vertical="center" wrap gap="8">
          <Heading as="h2" textVariant="heading-strong-l" data-exclude-nav>
            {title}
          </Heading>
          {date && (
            <Text textVariant="label-default-xs" onBackground="neutral-weak">
              {date}
            </Text>
          )}
        </Row>
        {description?.trim() && (
          <Text textVariant="body-default-s" onBackground="neutral-weak">
            {description}
          </Text>
        )}
        <Flex gap="16" wrap paddingTop="4">
          {hasContent && (
            <SmartLink suffixIcon="arrowRight" style={{ margin: 0, width: "fit-content" }} href={href}>
              <Text textVariant="label-default-s">Details</Text>
            </SmartLink>
          )}
          {link && (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="tl-link"
            >
              <Icon name="github" size="xs" />
              <span>GitHub</span>
            </a>
          )}
        </Flex>
      </Column>
    </Row>
  );
};
