import type { ImgHTMLAttributes } from "react";
import { forwardRef, memo } from "react";
import cn from "classnames";

import getIcon from "./import";
import "./icon.scss";

type IconProps = {
  testId?: string;
  name: string;
  className?: string;
  isActive?: boolean;
} & ImgHTMLAttributes<HTMLImageElement>;

const Icon = forwardRef<HTMLImageElement, IconProps>(
  ({ testId, name, className, isActive, ...props }, ref) => (
    <img
      ref={ref}
      data-testid={testId ?? "icon-img"}
      className={cn("met-icon", className)}
      src={getIcon(name, isActive, false)}
      alt={name}
      {...props}
    />
  )
);

export default memo(Icon);
