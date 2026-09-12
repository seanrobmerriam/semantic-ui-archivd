import type {
    AnchorHTMLAttributes,
    HTMLAttributes,
    ReactNode,
} from 'react';

import { isExternalUrl } from '@lib/utils.ts';

import {
    cardVariants,
    type CardColor,
    type CardVariant,
} from './card.variants';

import '../../styles/semantic.css';
import './card.css';

type CardElement =
    | 'div'
    | 'article';

interface CommonCardProps {
    /**
     * Card body.
     */
    children?: ReactNode;

    /**
     * Optional image/media area.
     */
    image?: ReactNode;

    /**
     * Card header.
     */
    header?: ReactNode;

    /**
     * Metadata displayed between the header
     * and description.
     */
    meta?: ReactNode;

    /**
     * Additional content displayed beneath
     * the main card content.
     */
    extra?: ReactNode;

    /**
     * Visual treatment.
     */
    variant?: CardVariant;

    /**
     * Semantic UI color accent.
     */
    color?: CardColor;

    /**
     * Expand to full available width.
     */
    fluid?: boolean;

    /**
     * Horizontally center the card.
     */
    centered?: boolean;

    /**
     * Additional CSS classes.
     */
    className?: string;
}

export type StaticCardProps =
    CommonCardProps &
    Omit<
        HTMLAttributes<HTMLElement>,
        keyof CommonCardProps
    > & {
        as?: CardElement;
        href?: never;
    };

export type LinkCardProps =
    CommonCardProps &
    Omit<
        AnchorHTMLAttributes<HTMLAnchorElement>,
        keyof CommonCardProps | 'href' | 'color'
    > & {
        href: string;
        as?: never;
    };

export type CardProps =
    | StaticCardProps
    | LinkCardProps;

interface CardContentsProps {
    image?: ReactNode;
    header?: ReactNode;
    meta?: ReactNode;
    children?: ReactNode;
    extra?: ReactNode;
}

function CardContents({
    image,
    header,
    meta,
    children,
    extra,
}: CardContentsProps) {
    const hasContent =
        header != null ||
        meta != null ||
        children != null;

    return (
        <>
            {image != null && (
                <div className="image">
                    {image}
                </div>
            )}

            {hasContent && (
                <div className="content">
                    {header != null && (
                        <div className="header">
                            {header}
                        </div>
                    )}

                    {meta != null && (
                        <div className="meta">
                            {meta}
                        </div>
                    )}

                    {children != null && (
                        <div className="description">
                            {children}
                        </div>
                    )}
                </div>
            )}

            {extra != null && (
                <div className="extra content">
                    {extra}
                </div>
            )}
        </>
    );
}

export function Card(props: CardProps) {
    if (props.href !== undefined) {
        const {
            href,

            variant = 'default',
            color,

            fluid = false,
            centered = false,

            image,
            header,
            meta,
            children,
            extra,

            target,
            rel,

            className,

            ...anchorProps
        } = props;

        const isExternal = isExternalUrl(href);

        const linkTarget =
            target ??
            (isExternal ? '_blank' : undefined);

        const linkRel =
            rel ??
            (isExternal ? 'noopener noreferrer' : undefined);

        const classes = cardVariants({
            variant,
            color,
            fluid,
            centered,
            linked: true,
            className,
        });

        return (
            <a
                {...anchorProps}
                className={classes}
                href={href}
                target={linkTarget}
                rel={linkRel}
            >
                <CardContents
                    image={image}
                    header={header}
                    meta={meta}
                    extra={extra}
                >
                    {children}
                </CardContents>
            </a>
        );
    }

    const {
        as: Element = 'article',

        variant = 'default',
        color,

        fluid = false,
        centered = false,

        image,
        header,
        meta,
        children,
        extra,

        className,

        ...elementProps
    } = props;

    const classes = cardVariants({
        variant,
        color,
        fluid,
        centered,
        linked: false,
        className,
    });

    return (
        <Element
            {...elementProps}
            className={classes}
        >
            <CardContents
                image={image}
                header={header}
                meta={meta}
                extra={extra}
            >
                {children}
            </CardContents>
        </Element>
    );
}

export default Card;


/* 
@example
Example Usage

<Card
  image={
    <img
      src="/images/avatar.jpg"
      alt="Sean"
    />
  }
  header="Sean Merriam"
  meta="Software Developer"
  extra="Joined in 2026"
>
  Building things with Astro, Rust, and TypeScript.
</Card>

*/
