
---
name: frontend-design
description: Create polished, production-quality frontend interfaces with strong visual design, thoughtful UX, and clean implementation. Use when building, redesigning, styling, or improving websites, web applications, landing pages, dashboards, components, layouts, or responsive interfaces. Apply when working on frontend UI, visual hierarchy, typography, spacing, color systems, accessibility, animations, or design systems.
---

# Frontend Design

Create distinctive, professional frontend experiences that look intentionally designed rather than AI-generated or template-based.

## Core Principles

1. **Design with purpose:** Every layout, color, font, and component should serve a clear purpose.
2. **Prioritize usability:** Interfaces should be intuitive and easy to understand without instructions.
3. **Avoid generic AI aesthetics:** Do not automatically use purple gradients, excessive rounded cards, glassmorphism, random decorative elements, or repetitive dashboard layouts.
4. **Maintain consistency:** Use a coherent design system throughout the application.
5. **Keep it simple:** Prefer clear layouts and meaningful visual elements over unnecessary decoration.
6. **Think like a product designer:** Consider the target audience, user needs, and real-world usage before implementing a design.

## 1. Design Before Coding

Before implementing a page:

- Understand the purpose of the page and its target users.
- Identify the primary user action.
- Review the existing application's design, components, and styling conventions.
- Consider the information hierarchy and content structure.
- Choose a visual direction that fits the product.
- Reuse existing components and patterns where appropriate.

Do not redesign the entire application when the task only requires improving one component.

## 2. Visual Design

### Typography
- Use professional, readable fonts.
- Establish a clear hierarchy between headings, body text, labels, and supporting information.
- Avoid using too many font families or unnecessary font weights.
- Keep line lengths comfortable for reading.
- Use appropriate line heights and letter spacing.

### Colors
- Build a consistent color palette.
- Use color to communicate hierarchy, meaning, and interaction.
- Maintain sufficient contrast between text and backgrounds.
- Use primary colors consistently for important actions.
- Use neutral colors for backgrounds, borders, and secondary elements.
- Avoid introducing unrelated colors without a design reason.

### Spacing and Layout
- Follow a consistent spacing system.
- Use whitespace to separate content and improve readability.
- Align elements carefully.
- Avoid unnecessarily cramped layouts.
- Maintain balanced proportions between sections.
- Use appropriate maximum widths for readable content.

### Components
- Design buttons, inputs, navigation, cards, tables, and dialogs consistently.
- Use appropriate border radii rather than rounding everything.
- Apply shadows only when they improve visual hierarchy.
- Make interactive elements visually recognizable.
- Avoid unnecessary containers around every piece of content.

## 3. User Experience

Every interface should be understandable and predictable.

- Use clear navigation and meaningful labels.
- Provide visible feedback after user actions.
- Include loading, empty, success, and error states where necessary.
- Prevent accidental destructive actions.
- Make forms easy to complete and understand.
- Keep important actions easy to find.
- Avoid unnecessary steps and confusing interactions.

Never create decorative controls that do not perform their advertised actions.

## 4. Responsive Design

Design for different screen sizes, not just desktop.

- Use responsive layouts and flexible sizing.
- Support mobile, tablet, and desktop screens.
- Prevent horizontal overflow.
- Make buttons and interactive elements comfortable to use on touchscreens.
- Adjust navigation appropriately for smaller screens.
- Ensure tables and complex content remain usable on mobile.

Test the layout at multiple viewport sizes.

## 5. Interaction and Motion

Use animation to improve usability, not distract users.

- Keep transitions smooth and purposeful.
- Use hover and focus states for interactive elements.
- Provide subtle feedback for buttons and controls.
- Avoid excessive animation and unnecessary movement.
- Respect `prefers-reduced-motion`.
- Ensure animations do not interfere with accessibility or performance.

## 6. Accessibility

Follow practical accessibility standards.

- Use semantic HTML elements.
- Provide accessible labels for form controls.
- Maintain keyboard navigation.
- Ensure visible focus indicators.
- Use appropriate ARIA attributes when necessary.
- Provide alternative text for meaningful images.
- Do not communicate important information through color alone.
- Maintain sufficient color contrast.

## 7. Code Quality

Write frontend code that is easy to understand, maintain, and extend.

- Follow the existing project's framework and architecture.
- Reuse components instead of duplicating code.
- Keep components focused on a clear responsibility.
- Use meaningful variable and component names.
- Avoid unnecessary abstractions.
- Keep styling organized and consistent.
- Remove unused styles and unnecessary dependencies.
- Avoid hardcoded values when a reusable design token is appropriate.
- Do not modify unrelated functionality while improving the UI.

## 8. Avoid These Common Design Problems

Do not automatically produce:

- Generic AI-generated dashboard designs.
- Excessive gradient backgrounds.
- Too many floating cards and containers.
- Unnecessary glassmorphism.
- Random decorative icons and illustrations.
- Overly rounded buttons and cards everywhere.
- Inconsistent spacing and typography.
- Excessive animations.
- Tiny text and low-contrast elements.
- Repetitive layouts across every page.
- Fake functionality or meaningless buttons.

A professional interface does not need to be visually complicated.

## 9. Final Quality Check

Before considering frontend work complete, verify:

- [ ] The visual hierarchy is clear.
- [ ] Typography and spacing are consistent.
- [ ] Colors are intentional and accessible.
- [ ] Navigation and interactions work correctly.
- [ ] Loading, empty, and error states are handled where needed.
- [ ] The interface works on mobile, tablet, and desktop.
- [ ] There is no unwanted horizontal overflow.
- [ ] Existing application functionality remains intact.
- [ ] The code is clean and maintainable.
- [ ] The final result looks appropriate for a real production application.

## Expected Result

Produce frontend interfaces that feel like carefully designed real-world products: visually distinctive, easy to use, responsive, accessible, consistent, and maintainable.

Prioritize usability and design quality over visual effects.
