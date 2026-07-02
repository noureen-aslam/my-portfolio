"use client";

import React, { HTMLAttributes } from "react";
import clsx from "clsx";

interface CardContainerProps extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const CardContainer: React.FC<CardContainerProps> = ({ children, className, ...props }) => {
  return (
    <div
      className={clsx("relative perspective-[1000px] group/card", className)}
      {...props}
    >
      {children}
    </div>
  );
};

interface CardBodyProps extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const CardBody: React.FC<CardBodyProps> = ({ children, className, ...props }) => {
  return (
    <div
      className={clsx(
        "transform-style-preserve-3d transition-transform duration-300 ease-out group-hover/card:rotate-x-2 group-hover/card:rotate-y-2",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

interface CardItemProps extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  translateZ?: number | string;
  as?: keyof JSX.IntrinsicElements;
}

export const CardItem: React.FC<CardItemProps> = ({
  children,
  className,
  translateZ = 0,
  as: Tag = "div",
  ...props
}) => {
  return (
    <Tag
      className={clsx("transform-style-preserve-3d", className)}
      style={{ transform: `translateZ(${translateZ}px)` }}
      {...props}
    >
      {children}
    </Tag>
  );
};
