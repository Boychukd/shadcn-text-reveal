# shadcn-text-reveal

A tiny shadcn-compatible text reveal component for React and Next.js projects.

It reveals copy by measured visual lines, not by a fixed word delay. That keeps large headings feeling intentional across responsive layouts.

## Install

From any shadcn project, run:

```bash
npx shadcn@latest add Boychukd/shadcn-text-reveal/text-reveal
```

Optional demo block:

```bash
npx shadcn@latest add Boychukd/shadcn-text-reveal/text-reveal-demo
```

The component installs to your configured shadcn `@ui` directory and adds `motion` as a dependency.

## Use

```tsx
import { TextReveal } from "@/components/ui/text-reveal";

export function HeroTitle() {
  return (
    <h1 className="text-balance text-6xl font-semibold tracking-tight">
      <TextReveal immediate delay={0.08} duration={1.6} lineStagger={0.16}>
        Your animated headline goes here
      </TextReveal>
    </h1>
  );
}
```

Use `immediate` when the text should animate as soon as the component mounts. Omit it when the text should reveal once it scrolls into view.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `children` | `string` | required | The text to reveal. |
| `className` | `string` | `undefined` | Added to the root span. |
| `delay` | `number` | `0` | Base animation delay in seconds. |
| `duration` | `number` | `1.6` | Reveal duration in seconds. |
| `immediate` | `boolean` | `false` | Animate on mount instead of waiting for viewport entry. |
| `lineStagger` | `number` | `0.1` | Delay added per measured line. |
| `margin` | `string` | `"0px 0px -10% 0px"` | IntersectionObserver margin for viewport reveal. |

## Notes

- Requires React and Tailwind CSS.
- Uses `motion/react`.
- Includes a screen-reader-only copy of the text and hides animated words with `aria-hidden`.
- Respects `prefers-reduced-motion`.
- Works best for headings, subheadings, short paragraphs, and CTA copy.

## For another AI agent

Give the agent this repository URL and ask it to run:

```bash
npx shadcn@latest add Boychukd/shadcn-text-reveal/text-reveal
```

Then import `TextReveal` from the project's shadcn UI alias and wrap the headline or paragraph text.

## Validate

```bash
npm test
```

The test checks that `registry.json` is valid JSON and points to files that exist in this repository.

## License

MIT

