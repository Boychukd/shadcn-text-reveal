# Agent Install Prompt

Use this prompt in another project:

```text
Install the text reveal component from this public shadcn GitHub registry:
https://github.com/Boychukd/shadcn-text-reveal

Run:
npx shadcn@latest add Boychukd/shadcn-text-reveal/text-reveal

Then use it on the main headline:

import { TextReveal } from "@/components/ui/text-reveal";

<TextReveal immediate delay={0.08} duration={1.6} lineStagger={0.16}>
  Replace this with the headline text
</TextReveal>
```

