/**
 * @file content.tsx
 */
"use client";

// Component that's called from inside page.js
// All it does is look at each content block,
// and assign it the appropriate React component(s)

// Import depdencies
import { useState, useContext, useEffect } from "react";

// Import components
import { LocaleContext } from "./locale-provider";
import Hero from "@/components/hero";
import DividerText from "@/components/divider-text";
import ImageGrid, { ContentfulImage } from "@/components/image-grid";
import OurHistory, { HistoryMilestone } from "@/components/our-history";
import IconCalloutSection, {
  CalloutItem,
  SocialIcon,
} from "@/components/icon-callout-section";
import DonationTiers, { Tier } from "@/components/donation-tiers";
import ImageSlides, { SlideFields } from "@/components/image-slides";
import ImageCarousel from "@/components/image-carousel";
import CallToAction from "@/components/call-to-action";
import HotlineBlock from "@/components/hotline-block";
import Heading from "@/components/heading";
import QuickStatisticsBlock, {
  StatBlock,
} from "@/components/quick-statistics-block";
import ImageTextBlock from "@/components/image-text-block";
import ActBlueDonateForm from "@/components/act-blue-donate-form";
import MultilingualResourcesBlock from "@/components/multilingual-resources-block";
import BilingualResourcesBlock from "@/components/bilingual-resources-block";
import EventsBlock from "@/components/events";
import ThreeColumnInfo, { ColumnItem } from "@/components/three-column-info";
import FourColumnInfo from "@/components/four-column-info";
import LargeButtonBlock from "@/components/large-button-block";

const BlockByType = ({
  block,
  index,
  englishBlocks,
  spanishBlocks,
  resourceFiles,
}: {
  block: any;
  index: number;
  englishBlocks: any[];
  spanishBlocks: any[];
  resourceFiles?: any[];
}) => {
  // Safety check: if block is undefined, skip it
  if (!block || !block.sys || !block.sys.contentType) {
    return null;
  }

  // Get the content type from the block content properties
  const contentType = block.sys.contentType.sys.id;

  switch (contentType) {
    case "heroBlock":
      return (
        <Hero
          heading={block.fields.heading}
          subheading={block.fields.subHeading}
          buttonLink={block.fields.buttonLink}
          buttonText={block.fields.buttonText}
        />
      );

    case "dividerTextBlock":
      return <DividerText text={block.fields.text} />;

    case "imageGrid":
      if (block.fields) {
        let fields = block.fields;
        let { image1, image2, image3, image4, image5 } = fields;
        let images: Array<ContentfulImage> = [
          image1,
          image2,
          image3,
          image4,
          image5,
        ];

        return (
          <ImageGrid
            images={images}
            textCallout={block.fields.textCallout}
            subtext={block.fields.subtext}
          />
        );
      }
      return null;

    case "ourHistoryBlock":
      if (block.fields) {
        let { year1, text1, year2, text2, year3, text3, year4, text4, year5, text5, year6, text6 } =
          block.fields;
        let milestones: HistoryMilestone[] = [];

        // Add milestones only if both year and text exist
        if (year1 && text1) milestones.push({ year: year1, info: text1 });
        if (year2 && text2) milestones.push({ year: year2, info: text2 });
        if (year3 && text3) milestones.push({ year: year3, info: text3 });
        if (year4 && text4) milestones.push({ year: year4, info: text4 });
        if (year5 && text5) milestones.push({ year: year5, info: text5 });
        if (year6 && text6) milestones.push({ year: year6, info: text6 });

        return (
          <OurHistory
            heading={block.fields.heading}
            subheading={block.fields.subheading}
            milestones={milestones}
          />
        );
      }

    case "donationTiersBlock":
      if (block.fields) {
        let tiers: Tier[] = [
          {
            icon: block.fields.tier1Icon,
            heading: block.fields.tier1Heading,
            subheading: block.fields.tier1Subheading,
          },
          {
            icon: block.fields.tier2Icon,
            heading: block.fields.tier2Heading,
            subheading: block.fields.tier2Subheading,
          },
          {
            icon: block.fields.tier3Icon,
            heading: block.fields.tier3Heading,
            subheading: block.fields.tier3Subheading,
          },
        ];

        return (
          <DonationTiers
            heading={block.fields.heading}
            subheading={block.fields.subHeading}
            tiers={tiers}
            buttonText={block.fields.ctaText}
            buttonLink={block.fields.ctaLink}
          />
        );
      }

    case "iconCalloutSection":
      if (block.fields && block.fields.item) {
        let items: CalloutItem[] = [];

        // Map through each item in Contentful
        block.fields.item.forEach(
          (item: {
            fields: {
              icon: SocialIcon;
              heading: string;
              body: string;
              buttonText?: string;
              buttonLink?: string;
            };
          }) => {
            items.push({
              icon: item.fields.icon,
              heading: item.fields.heading,
              body: item.fields.body,
              buttonText: item.fields.buttonText,
              buttonLink: item.fields.buttonLink,
            });
          }
        );

        return (
          <IconCalloutSection
            heading={block.fields.heading}
            subheading={block.fields.subheading}
            items={items}
            buttonText={block.fields.ctaText}
            buttonLink={block.fields.ctaLink}
          />
        );
      }
      return null;

    case "imageSlidesBlock":
      // Blocks with per-language `slides` assets render as a swipeable carousel
      if (block.fields?.slides?.length) {
        return (
          <ImageCarousel
            heading={block.fields.heading}
            slides={block.fields.slides}
          />
        );
      }

      if (block.fields?.imageSlide) {
        let imageSlides = block.fields.imageSlide; // Create an easy-to-read variable for the imageSlide field
        let slideFields: SlideFields[] = []; // Initialize an empty array to store the slides and their fields

        // Map through each imageSlide in Contentful
        imageSlides.forEach(function (slide: { fields: SlideFields }) {
          let { fields } = slide;

          slideFields.push(fields); // Push the fields object to a new array
        });

        return <ImageSlides slides={slideFields} />;
      }

    case "callToActionBlock":
      return (
        <CallToAction
          heading={block.fields.heading}
          subheading={block.fields.subheading}
          buttonText={block.fields.buttonText}
          buttonLink={block.fields.buttonLink}
          isPhone={block.fields.isPhone}
        />
      );

    case "heading":
      return <Heading heading={block.fields.headingText} />;

    case "quickStatisticsBlock":
      const { statBlocks } = block.fields; // Destructure the array we want

      let blocks: StatBlock[] = []; // Create an empty array to store formatted values

      // Map through blocks and push to new formatted array
      statBlocks.forEach(
        (block: {
          metadata: {};
          sys: {};
          fields: { stat: string; description: string };
        }) => {
          let formattedBlock = {
            stat: block.fields.stat,
            description: block.fields.description,
          };

          blocks.push(formattedBlock);
        }
      );

      return (
        <QuickStatisticsBlock heading={block.fields.heading} blocks={blocks} />
      );

    case "imageAndTextBlock":
      return (
        <ImageTextBlock
          heading={block.fields.heading}
          image={block.fields.image?.fields}
          subtext={block.fields.descriptionRich}
          imageOnLeft={block.fields.imageOnLeft}
          linkHref={block.fields.linkHref}
          linkText={block.fields.linkText}
          vimeoUrl={block.fields.vimeoUrl}
        />
      );

    case "resourcesBlock":
      // Blocks with resourceBlocks entries use the original bilingual layout.
      // Blocks without them use the new multilingual dropdown.
      if (block.fields.resourceBlocks?.length) {
        const englishBlock = englishBlocks[index];
        const spanishBlock = spanishBlocks[index];
        return (
          <BilingualResourcesBlock
            englishHeading={englishBlock.fields.heading}
            englishSubheading={englishBlock.fields.subheading}
            englishResourceBlocks={englishBlock.fields.resourceBlocks}
            spanishHeading={spanishBlock.fields.heading}
            spanishSubheading={spanishBlock.fields.subheading}
            spanishResourceBlocks={spanishBlock.fields.resourceBlocks}
          />
        );
      }
      return (
        <MultilingualResourcesBlock
          heading={block.fields.heading}
          subheading={block.fields.subheading}
          rawAssets={resourceFiles ?? []}
        />
      );

    case "actBlueDonateForm":
      return (
        <ActBlueDonateForm
          heading={block.fields.heading}
          body={block.fields.body}
          vimeoUrl={block.fields.vimeoUrl}
        />
      );

    case "hotlineBlock":
      return (
        <HotlineBlock
          topLine={block.fields.topLine}
          bottomLine={block.fields.bottomLine}
          buttonText={block.fields.buttonText}
          buttonLink={block.fields.buttonLink}
        />
      );

    case "events":
      return (
        <EventsBlock
          title={block.fields.title}
          description={block.fields.description}
          events={block.fields.events}
        />
      );

    case "threeColumnInfoBlock":
      if (block.fields) {
        const column1: ColumnItem = {
          icon: block.fields.column1Icon,
          heading: block.fields.column1Heading,
          body: block.fields.column1Body,
        };
        const column2: ColumnItem = {
          icon: block.fields.column2Icon,
          heading: block.fields.column2Heading,
          body: block.fields.column2Body,
        };
        const column3: ColumnItem = {
          icon: block.fields.column3Icon,
          heading: block.fields.column3Heading,
          body: block.fields.column3Body,
        };

        return (
          <ThreeColumnInfo
            column1={column1}
            column2={column2}
            column3={column3}
          />
        );
      }
      return null;

    case "fourColumnInfoBlock":
      if (block.fields) {
        const column1: ColumnItem = {
          icon: block.fields.column1Icon,
          heading: block.fields.column1Heading,
          body: block.fields.column1Body,
        };
        const column2: ColumnItem = {
          icon: block.fields.column2Icon,
          heading: block.fields.column2Heading,
          body: block.fields.column2Body,
        };
        const column3: ColumnItem = {
          icon: block.fields.column3Icon,
          heading: block.fields.column3Heading,
          body: block.fields.column3Body,
        };
        const column4: ColumnItem = {
          icon: block.fields.column4Icon,
          heading: block.fields.column4Heading,
          body: block.fields.column4Body,
        };

        return (
          <FourColumnInfo
            heading={block.fields.heading}
            column1={column1}
            column2={column2}
            column3={column3}
            column4={column4}
          />
        );
      }
      return null;

    case "largeButtonBlock":
      return (
        <LargeButtonBlock
          buttonText={block.fields.buttonText}
          buttonLink={block.fields.buttonLink}
        />
      );

    default:
      return null;
  }
};

interface ContentProps {
  englishBlocks: any[];
  spanishBlocks: any[];
  resourceFiles?: any[];
}

// Component recieves a single array of block objects
export default function Content({
  englishBlocks = [],
  spanishBlocks = [],
  resourceFiles,
}: ContentProps) {
  const isEnglish = useContext(LocaleContext);
  const [translatedBlocks, setTranslatedBlocks] = useState(englishBlocks);

  useEffect(() => {
    isEnglish?.isEnglish === true
      ? setTranslatedBlocks(englishBlocks)
      : setTranslatedBlocks(spanishBlocks);
  }, [isEnglish?.isEnglish, englishBlocks, spanishBlocks]);

  return (
    translatedBlocks &&
    translatedBlocks.map((block: any, index: number) => {
      return (
        <div key={block?.sys?.id || index} id={block?.sys?.id}>
          <BlockByType
            block={block}
            index={index}
            englishBlocks={englishBlocks}
            spanishBlocks={spanishBlocks}
            resourceFiles={resourceFiles}
          />
        </div>
      );
    })
  );
}
