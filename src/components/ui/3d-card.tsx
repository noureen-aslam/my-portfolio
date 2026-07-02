"use client";

import React from "react";
import clsx from "clsx";

export function CardContainer({
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={clsx("group/card perspective-[1000px]", className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardBody({
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={clsx(
        "relative h-full transform-gpu rounded-3xl transition-all duration-500 group-hover/card:scale-[1.02]",
        className
      )}
      style={{
        transformStyle: "preserve-3d",
      }}
      {...props}
    >
      {children}
    </div>
  );
}

type CardItemProps<T extends React.ElementType> = {
  as?: T;
  translateZ?: number | string;
  children: React.ReactNode;
  className?: string;
} & Omit<React.ComponentPropsWithoutRef<T>, "as" | "children" | "className">;

export function CardItem<T extends React.ElementType = "div">({
  as,
  translateZ = 0,
  className,
  children,
  style,
  ...props
}: CardItemProps<T>) {
  const Component = as || "div";

  return (
    <Component
      className={clsx(className)}
      style={{
        transform: `translateZ(${translateZ}px)`,
        transformStyle: "preserve-3d",
        ...(style as React.CSSProperties),
      }}
      {...props}
    >
      {children}
    </Component>
  );
}