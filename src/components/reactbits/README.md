# LogoLoop Component

The LogoLoop component from React Bits has been successfully integrated into your project.

## Usage

```tsx
import LogoLoop from './components/reactbits/LogoLoop';

// Example with React icons
const techLogos = [
  { node: <SiReact />, title: "React", href: "https://react.dev" },
  { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" },
  { node: <SiTypescript />, title: "TypeScript", href: "https://www.typescriptlang.org" },
  { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
];

// Example with image sources
const imageLogos = [
  { src: "/logos/company1.png", alt: "Company 1", href: "https://company1.com" },
  { src: "/logos/company2.png", alt: "Company 2", href: "https://company2.com" },
  { src: "/logos/company3.png", alt: "Company 3", href: "https://company3.com" },
];

function MyComponent() {
  return (
    <div style={{ height: '200px', position: 'relative', overflow: 'hidden'}}>
      {/* Basic horizontal loop */}
      <LogoLoop
        logos={techLogos}
        speed={120}
        direction="left"
        logoHeight={48}
        gap={40}
        hoverSpeed={0}
        scaleOnHover
        fadeOut
        fadeOutColor="#ffffff"
        ariaLabel="Technology partners"
      />
      
      {/* Vertical loop with deceleration on hover */}
      <LogoLoop
        logos={techLogos}
        speed={80}
        direction="up"
        logoHeight={48}
        gap={40}
        hoverSpeed={20}
        fadeOut
      />
    </div>
  );
}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| logos | LogoItem[] | required | Array of logo items to display. Each item can be either a React node or an image src. |
| speed | number | 120 | Animation speed in pixels per second. Positive values move based on direction, negative values reverse direction. |
| direction | 'left' \| 'right' \| 'up' \| 'down' | 'left' | Direction of the logo animation loop. Supports horizontal (left/right) and vertical (up/down) scrolling. |
| width | number \| string | '100%' | Width of the logo loop container. |
| logoHeight | number | 28 | Height of the logos in pixels. |
| gap | number | 32 | Gap between logos in pixels. |
| hoverSpeed | number \| undefined | 0 | Speed when hovering over the component. Set to 0 to pause, or a lower value for deceleration effect. |
| fadeOut | boolean | false | Whether to apply fade-out effect at the edges of the container. |
| fadeOutColor | string \| undefined | Color used for the fade-out effect. Only applies when fadeOut is true. |
| scaleOnHover | boolean | false | Whether to scale logos on hover. |
| renderItem | (item: LogoItem, key: React.Key) => React.ReactNode \| undefined | Custom render function for each logo item. Allows full control over item rendering for animations, tooltips, etc. |
| ariaLabel | string | 'Partner logos' | Accessibility label for the logo loop component. |
| className | string \| undefined | Additional CSS class names to apply to the root element. |
| style | React.CSSProperties \| undefined | Inline styles to apply to the root element. |

## Features

- **Smooth animation**: Uses requestAnimationFrame for smooth performance
- **Responsive**: Automatically adjusts to container size
- **Hover effects**: Pause or slow down on hover
- **Direction control**: Support for horizontal and vertical scrolling
- **Fade effects**: Optional fade-out at edges
- **Scale on hover**: Optional scaling effect
- **Accessibility**: Proper ARIA labels and semantic HTML
- **Reduced motion support**: Respects prefers-reduced-motion

## Files

- `src/components/reactbits/LogoLoop.tsx` - Main component
- `src/components/reactbits/LogoLoop.css` - Component styles