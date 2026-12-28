import { HTMLAttributes, ReactNode } from '../../../../../node_modules/.pnpm/react@19.3.1/node_modules/react';
/**
 * The `FunctionalGroup` component arranges several interactive elements that
 * serve one common concern, such as a sort select paired with its direction
 * button, or an input paired with its apply button. It wraps the `Stack`
 * component with a tight gap so the elements read as a single control.
 *
 * Reach for it whenever removing one element would leave the others without
 * meaning or without a target. For independent controls that merely share a
 * location, use `InputRow`; for form or modal action buttons that must be
 * right-aligned, use `ButtonRow`.
 * @see https://cloudoperators.github.io/juno/?path=/docs/layout-functionalgroup--docs
 * @see {@link FunctionalGroupProps}
 */
export declare const FunctionalGroup: ({ children, className, ...props }: FunctionalGroupProps) => ReactNode;
export interface FunctionalGroupProps extends HTMLAttributes<HTMLElement> {
    /**
     * Add a class to the FunctionalGroup for additional styling.
     * @default ""
     */
    className?: string;
    /**
     * Children to render within the FunctionalGroup.
     */
    children?: ReactNode;
}
//# sourceMappingURL=FunctionalGroup.component.d.ts.map