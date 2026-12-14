"use client";

import { MapPin, MessageCircle } from "lucide-react";
import { Card } from "@astryxdesign/core/Card";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Button } from "@astryxdesign/core/Button";
import { Icon } from "@astryxdesign/core/Icon";
import DarkScope from "./dark-scope";
import { site } from "@/lib/site";
import { trackWhatsAppClick } from "@/lib/tracking";

interface ContactCtaProps {
  title: string;
  text: string;
  whatsappHref: string;
  whatsappLabel?: string;
  source: "assistance_page" | "about_page";
  showMap?: boolean;
}

/** Faixa escura de chamada para ação (WhatsApp + como chegar). */
export default function ContactCta({
  title,
  text,
  whatsappHref,
  whatsappLabel = "Falar no WhatsApp",
  source,
  showMap = true,
}: ContactCtaProps) {
  return (
    <DarkScope>
      <Card className="reveal">
        <HStack gap={6} hAlign="between" vAlign="center" wrap="wrap" padding={4} className="md:p-8">
          <VStack gap={2} maxWidth={620}>
            <Heading level={2} type="display-3" textWrap="balance">
              {title}
            </Heading>
            <Text color="secondary" textWrap="pretty">
              {text}
            </Text>
          </VStack>
          <HStack gap={2} wrap="wrap">
            <Button
              label={whatsappLabel}
              variant="primary"
              size="lg"
              icon={<Icon icon={MessageCircle} />}
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick({ source })}
              className="bg-success text-on-success"
            />
            {showMap && (
              <Button
                label="Como chegar"
                size="lg"
                icon={<Icon icon={MapPin} />}
                href={site.maps}
                target="_blank"
                rel="noopener noreferrer"
              />
            )}
          </HStack>
        </HStack>
      </Card>
    </DarkScope>
  );
}
