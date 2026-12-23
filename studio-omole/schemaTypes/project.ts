import { defineArrayMember, defineField, defineType } from 'sanity'

const TEXT_COLOR_OPTIONS = [
  { title: 'Default Dark (#172426)', value: 'default' },
  { title: 'Muted 80% (#172426cc)', value: 'muted-80' },
  { title: 'Muted 70% (#172426b3)', value: 'muted-70' },
  { title: 'Accent Color', value: 'accent' },
  { title: 'Custom Hex Color', value: 'custom' },
]

function createTextColorFields(
  variantFieldName = 'textColorVariant',
  customFieldName = 'customTextColor',
  label = 'Text Color',
  initialValue: 'default' | 'muted-80' | 'muted-70' | 'accent' | 'custom' = 'default',
) {
  return [
    defineField({
      name: variantFieldName,
      title: `${label} Style`,
      type: 'string',
      options: {
        list: TEXT_COLOR_OPTIONS,
        layout: 'radio',
      },
      initialValue,
    }),
    defineField({
      name: customFieldName,
      title: `Custom ${label} Hex`,
      type: 'string',
      description: 'Optional hex color (e.g. #172426cc or #00518A) used when Custom Hex Color is selected.',
      hidden: ({ parent }) => parent?.[variantFieldName] !== 'custom',
      validation: (r) =>
        r.custom((val) => {
          if (!val) return true
          return /^#[0-9A-Fa-f]{3,8}$/.test(val) || 'Enter a valid hex color (e.g. #172426cc)'
        }),
    }),
  ]
}

export const projectType = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'subtitle',
      title: 'Subtitle',
      type: 'string',
      description: 'Short tagline shown below the case study title (e.g. "Travel & Tourism Experience").',
    }),
    defineField({
      name: 'summary',
      title: 'Card Summary',
      type: 'text',
      rows: 4,
      description: 'Short description shown on the home page Projects card.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'accentColor',
      title: 'Accent Color (Hex)',
      type: 'string',
      description: 'Primary hex color for case study headings and highlights (e.g. #008751, #00555A, #F14926, #00518A).',
      initialValue: '#00555A',
    }),
    defineField({
      name: 'secondaryColor',
      title: 'Secondary Accent Color (Hex)',
      type: 'string',
      description: 'Optional hex color for callouts and Design Process connectors (defaults to Accent Color).',
    }),
    defineField({
      name: 'bulletColor',
      title: 'Bullet Dot Color (Hex)',
      type: 'string',
      description: 'Optional hex color for bullet list dots (defaults to Secondary Accent or Accent Color).',
    }),
    defineField({
      name: 'cardImage',
      title: 'Card Mockup Image',
      type: 'image',
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'heroImage',
      title: 'Case Study Hero Image',
      type: 'image',
      options: { hotspot: true },
      description: 'Optional hero mockup on the detail page. Falls back to Card Mockup Image if omitted.',
    }),
    defineField({
      name: 'imagePosition',
      title: 'Card Image Side (Desktop)',
      type: 'string',
      options: {
        list: [
          { title: 'Right', value: 'right' },
          { title: 'Left', value: 'left' },
        ],
        layout: 'radio',
      },
      initialValue: 'right',
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      initialValue: 1,
    }),
    defineField({
      name: 'sections',
      title: 'Case Study Sections',
      type: 'array',
      description: 'Modular sections for this project detail page. Add, omit, or reorder freely.',
      of: [
        defineArrayMember({
          name: 'richTextSection',
          title: 'Rich Text Section',
          type: 'object',
          fields: [
            defineField({ name: 'heading', title: 'Heading', type: 'string', validation: (r) => r.required() }),
            defineField({
              name: 'headingVariant',
              title: 'Heading Color Style',
              type: 'string',
              options: {
                list: [
                  { title: 'Accent Color', value: 'accent' },
                  { title: 'Neutral Dark (#172426)', value: 'neutral' },
                ],
                layout: 'radio',
              },
              initialValue: 'accent',
            }),
            defineField({
              name: 'blockAlign',
              title: 'Section Block Alignment (Desktop)',
              type: 'string',
              options: {
                list: [
                  { title: 'Left', value: 'left' },
                  { title: 'Right Offset', value: 'right' },
                ],
                layout: 'radio',
              },
              initialValue: 'left',
            }),
            defineField({
              name: 'headingAlign',
              title: 'Heading Alignment (Desktop)',
              type: 'string',
              options: {
                list: [
                  { title: 'Left', value: 'left' },
                  { title: 'Right', value: 'right' },
                ],
                layout: 'radio',
              },
              initialValue: 'left',
            }),
            defineField({
              name: 'maxWidth',
              title: 'Max Content Width in px (Optional)',
              type: 'number',
              description: 'Optional desktop max width in pixels (e.g. 871, 747, 709). Leave empty for full container width.',
            }),
            defineField({
              name: 'paragraphs',
              title: 'Paragraphs',
              type: 'array',
              of: [{ type: 'text' }],
              validation: (r) => r.required().min(1),
            }),
            ...createTextColorFields('textColorVariant', 'customTextColor', 'Body Text Color'),
            defineField({
              name: 'emphasisParagraph',
              title: 'Emphasis Paragraph (Dark Neutral, Optional)',
              type: 'text',
              rows: 2,
            }),
            defineField({
              name: 'callout',
              title: 'Highlighted Callout (Optional)',
              type: 'text',
              rows: 2,
            }),
            defineField({
              name: 'sideListTitle',
              title: 'Side List Heading (Optional, Right Column)',
              type: 'string',
            }),
            defineField({
              name: 'sideListItems',
              title: 'Side List Items (Optional, Right Column)',
              type: 'array',
              of: [{ type: 'string' }],
            }),
          ],
          preview: {
            select: { title: 'heading' },
            prepare: ({ title }) => ({ title: title || 'Rich Text', subtitle: 'Rich Text Section' }),
          },
        }),
        defineArrayMember({
          name: 'bulletListSection',
          title: 'Bullet List Section',
          type: 'object',
          fields: [
            defineField({ name: 'heading', title: 'Heading', type: 'string', validation: (r) => r.required() }),
            defineField({
              name: 'headingVariant',
              title: 'Heading Color Style',
              type: 'string',
              options: {
                list: [
                  { title: 'Accent Color', value: 'accent' },
                  { title: 'Neutral Dark (#172426)', value: 'neutral' },
                ],
                layout: 'radio',
              },
              initialValue: 'accent',
            }),
            defineField({
              name: 'textSize',
              title: 'Text Size',
              type: 'string',
              options: {
                list: [
                  { title: 'Default (28px-30px)', value: 'default' },
                  { title: 'Compact (22px)', value: 'compact' },
                ],
                layout: 'radio',
              },
              initialValue: 'default',
            }),
            defineField({ name: 'intro', title: 'Intro Text (Optional)', type: 'text', rows: 3 }),
            defineField({
              name: 'introMaxWidth',
              title: 'Intro Max Width in px (Optional)',
              type: 'number',
            }),
            defineField({ name: 'listLead', title: 'List Lead-in Line (Optional)', type: 'string' }),
            ...createTextColorFields('textColorVariant', 'customTextColor', 'Body Text Color'),
            defineField({
              name: 'items',
              title: 'Bullet Items',
              type: 'array',
              of: [{ type: 'string' }],
            }),
            defineField({
              name: 'chartItems',
              title: 'Survey Questions with Charts (Optional)',
              type: 'array',
              of: [
                defineArrayMember({
                  type: 'object',
                  fields: [
                    defineField({ name: 'question', title: 'Question', type: 'string', validation: (r) => r.required() }),
                    defineField({ name: 'chartImage', title: 'Chart Image', type: 'image', options: { hotspot: true } }),
                  ],
                }),
              ],
            }),
            defineField({ name: 'calloutTitle', title: 'Callout Title (Optional)', type: 'string' }),
            defineField({ name: 'calloutBody', title: 'Callout Body (Optional)', type: 'text', rows: 3 }),
          ],
          preview: {
            select: { title: 'heading' },
            prepare: ({ title }) => ({ title: title || 'Bullet List', subtitle: 'Bullet List Section' }),
          },
        }),
        defineArrayMember({
          name: 'audienceBannerSection',
          title: 'Audience Banner Section',
          type: 'object',
          fields: [
            defineField({ name: 'heading', title: 'Heading', type: 'string', validation: (r) => r.required() }),
            defineField({
              name: 'audiences',
              title: 'Target Audiences',
              type: 'array',
              of: [{ type: 'string' }],
              validation: (r) => r.required().min(1),
            }),
          ],
          preview: {
            select: { title: 'heading' },
            prepare: ({ title }) => ({ title: title || 'Audience Banner', subtitle: 'Audience Banner' }),
          },
        }),
        defineArrayMember({
          name: 'toolsBannerSection',
          title: 'Tools Banner Section',
          type: 'object',
          fields: [
            defineField({ name: 'heading', title: 'Heading', type: 'string', initialValue: 'Tools' }),
            defineField({
              name: 'headingVariant',
              title: 'Heading Color Style',
              type: 'string',
              options: {
                list: [
                  { title: 'Neutral Dark (#172426)', value: 'neutral' },
                  { title: 'Accent Color', value: 'accent' },
                  { title: 'Custom Hex Color', value: 'custom' },
                ],
                layout: 'radio',
              },
              initialValue: 'neutral',
            }),
            defineField({
              name: 'customHeadingColor',
              title: 'Custom Heading Hex Color',
              type: 'string',
              description: 'Optional hex color (e.g. #F14926) used when Heading Color Style is Custom Hex Color.',
              hidden: ({ parent }) => parent?.headingVariant !== 'custom',
              validation: (r) =>
                r.custom((val) => {
                  if (!val) return true;
                  return /^#[0-9A-Fa-f]{3,8}$/.test(val) || 'Enter a valid hex color (e.g. #F14926)';
                }),
            }),
            defineField({
              name: 'tools',
              title: 'Tools',
              type: 'array',
              of: [
                defineArrayMember({
                  type: 'object',
                  fields: [
                    defineField({ name: 'name', title: 'Tool Name', type: 'string', validation: (r) => r.required() }),
                    defineField({ name: 'icon', title: 'Icon (Optional)', type: 'image' }),
                  ],
                }),
              ],
              validation: (r) => r.required().min(1),
            }),
          ],
          preview: {
            select: { title: 'heading' },
            prepare: ({ title }) => ({ title: title || 'Tools', subtitle: 'Tools Banner' }),
          },
        }),
        defineArrayMember({
          name: 'initiativeBannerSection',
          title: 'Initiative Split Banner',
          type: 'object',
          fields: [
            defineField({ name: 'heading', title: 'Heading', type: 'string', validation: (r) => r.required() }),
            defineField({ name: 'watermarkHeading', title: 'Faded Watermark Heading (Optional)', type: 'string' }),
            defineField({ name: 'body', title: 'Body', type: 'text', rows: 3, validation: (r) => r.required() }),
            ...createTextColorFields('textColorVariant', 'customTextColor', 'Body Text Color'),
            defineField({ name: 'image', title: 'Image', type: 'image', options: { hotspot: true } }),
            defineField({ name: 'fullWidth', title: 'Full Width Banner', type: 'boolean', initialValue: false }),
          ],
          preview: {
            select: { title: 'heading' },
            prepare: ({ title }) => ({ title: title || 'Our Initiative', subtitle: 'Initiative Banner' }),
          },
        }),
        defineArrayMember({
          name: 'milestoneCardsSection',
          title: 'Timeline / Milestone Cards',
          type: 'object',
          fields: [
            defineField({ name: 'headingPrefix', title: 'Heading Prefix (Neutral Dark)', type: 'string' }),
            defineField({ name: 'headingAccent', title: 'Heading Accent Word', type: 'string', validation: (r) => r.required() }),
            defineField({
              name: 'cards',
              title: 'Milestone Cards',
              type: 'array',
              of: [
                defineArrayMember({
                  type: 'object',
                  fields: [
                    defineField({ name: 'duration', title: 'Duration (e.g. 1 Week)', type: 'string', validation: (r) => r.required() }),
                    defineField({ name: 'label', title: 'Phase Label (e.g. Research)', type: 'string', validation: (r) => r.required() }),
                  ],
                }),
              ],
              validation: (r) => r.required().min(1),
            }),
          ],
          preview: {
            select: { prefix: 'headingPrefix', accent: 'headingAccent' },
            prepare: ({ prefix, accent }) => ({
              title: [prefix, accent].filter(Boolean).join(' ') || 'Timeline Cards',
              subtitle: 'Milestone Cards',
            }),
          },
        }),
        defineArrayMember({
          name: 'designProcessSection',
          title: 'Design Process Steps',
          type: 'object',
          fields: [
            defineField({ name: 'heading', title: 'Heading', type: 'string', initialValue: 'Design Process' }),
            defineField({
              name: 'headingVariant',
              title: 'Heading Color Style',
              type: 'string',
              options: {
                list: [
                  { title: 'Accent Color', value: 'accent' },
                  { title: 'Neutral Dark (#172426)', value: 'neutral' },
                ],
                layout: 'radio',
              },
              initialValue: 'neutral',
            }),
            defineField({
              name: 'steps',
              title: 'Process Steps',
              type: 'array',
              of: [{ type: 'string' }],
              validation: (r) => r.required().min(1),
            }),
            ...createTextColorFields('textColorVariant', 'customTextColor', 'Step Label Color'),
          ],
          preview: {
            select: { title: 'heading' },
            prepare: ({ title }) => ({ title: title || 'Design Process', subtitle: 'Process Steps' }),
          },
        }),
        defineArrayMember({
          name: 'titledItemsSection',
          title: 'Titled Items List',
          type: 'object',
          fields: [
            defineField({ name: 'heading', title: 'Heading', type: 'string', validation: (r) => r.required() }),
            defineField({
              name: 'headingVariant',
              title: 'Heading Color Style',
              type: 'string',
              options: {
                list: [
                  { title: 'Accent Color', value: 'accent' },
                  { title: 'Neutral Dark (#172426)', value: 'neutral' },
                ],
                layout: 'radio',
              },
              initialValue: 'accent',
            }),
            defineField({ name: 'intro', title: 'Intro Text (Optional)', type: 'text', rows: 2 }),
            ...createTextColorFields('textColorVariant', 'customTextColor', 'Body Text Color'),
            defineField({
              name: 'items',
              title: 'Items',
              type: 'array',
              of: [
                defineArrayMember({
                  type: 'object',
                  fields: [
                    defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
                    defineField({ name: 'description', title: 'Description', type: 'text', rows: 2, validation: (r) => r.required() }),
                  ],
                }),
              ],
              validation: (r) => r.required().min(1),
            }),
          ],
          preview: {
            select: { title: 'heading' },
            prepare: ({ title }) => ({ title: title || 'Titled Items', subtitle: 'Titled Items List' }),
          },
        }),
        defineArrayMember({
          name: 'featureShowcaseSection',
          title: 'Key Features Showcase (With Mockups)',
          type: 'object',
          fields: [
            defineField({ name: 'heading', title: 'Heading', type: 'string', initialValue: 'Key Features' }),
            defineField({
              name: 'layout',
              title: 'Mockup Position (Desktop)',
              type: 'string',
              options: {
                list: [
                  { title: 'Mockup on Right (Text Left)', value: 'right' },
                  { title: 'Mockup on Left (Text Right)', value: 'left' },
                  { title: 'Alternating', value: 'alternating' },
                ],
                layout: 'radio',
              },
              initialValue: 'right',
            }),
            defineField({
              name: 'mockupSize',
              title: 'Mockup Aspect / Height',
              type: 'string',
              options: {
                list: [
                  { title: 'Landscape / Laptop (320px)', value: 'landscape' },
                  { title: 'Portrait / Phone (440px+)', value: 'portrait' },
                ],
                layout: 'radio',
              },
              initialValue: 'landscape',
            }),
            defineField({
              name: 'featureGap',
              title: 'Row Spacing',
              type: 'string',
              options: {
                list: [
                  { title: 'Default (48px)', value: 'default' },
                  { title: 'Relaxed (160px-200px)', value: 'relaxed' },
                ],
                layout: 'radio',
              },
              initialValue: 'default',
            }),
            defineField({
              name: 'descriptionWeight',
              title: 'Description Font Weight',
              type: 'string',
              options: {
                list: [
                  { title: 'Normal (400)', value: 'normal' },
                  { title: 'Semibold (600)', value: 'semibold' },
                ],
                layout: 'radio',
              },
              initialValue: 'normal',
            }),
            defineField({
              name: 'fontFamily',
              title: 'Font Family',
              type: 'string',
              options: {
                list: [
                  { title: 'Theme Default (Outfit)', value: 'inherit' },
                  { title: 'System Sans (Segoe UI)', value: 'system' },
                ],
                layout: 'radio',
              },
              initialValue: 'inherit',
            }),
            ...createTextColorFields('titleColorVariant', 'customTitleColor', 'Feature Title Color'),
            ...createTextColorFields('descriptionColorVariant', 'customDescriptionColor', 'Feature Description Color'),
            defineField({
              name: 'features',
              title: 'Features',
              type: 'array',
              of: [
                defineArrayMember({
                  type: 'object',
                  fields: [
                    defineField({ name: 'title', title: 'Feature Title', type: 'string', validation: (r) => r.required() }),
                    defineField({ name: 'description', title: 'Description', type: 'text', rows: 3, validation: (r) => r.required() }),
                    defineField({ name: 'image', title: 'Mockup Image (Optional)', type: 'image', options: { hotspot: true } }),
                    defineField({
                      name: 'textVerticalAlign',
                      title: 'Text Vertical Alignment (Desktop)',
                      type: 'string',
                      options: {
                        list: [
                          { title: 'Center', value: 'center' },
                          { title: 'Top', value: 'top' },
                        ],
                        layout: 'radio',
                      },
                      initialValue: 'center',
                    }),
                    defineField({
                      name: 'wideMockup',
                      title: 'Wide Mockup Column (e.g. Dual Phones)',
                      type: 'boolean',
                      initialValue: false,
                    }),
                    defineField({
                      name: 'textMaxWidth',
                      title: 'Text Max Width in px (Optional)',
                      type: 'number',
                    }),
                  ],
                }),
              ],
              validation: (r) => r.required().min(1),
            }),
          ],
          preview: {
            select: { title: 'heading' },
            prepare: ({ title }) => ({ title: title || 'Key Features', subtitle: 'Feature Showcase' }),
          },
        }),
        defineArrayMember({
          name: 'visualGallerySection',
          title: 'Visual / Diagram Gallery',
          type: 'object',
          fields: [
            defineField({ name: 'heading', title: 'Heading', type: 'string', validation: (r) => r.required() }),
            defineField({
              name: 'headingVariant',
              title: 'Heading Color Style',
              type: 'string',
              options: {
                list: [
                  { title: 'Accent Color', value: 'accent' },
                  { title: 'Neutral Dark (#172426)', value: 'neutral' },
                ],
                layout: 'radio',
              },
              initialValue: 'accent',
            }),
            defineField({ name: 'intro', title: 'Intro Text (Optional)', type: 'text', rows: 2 }),
            defineField({ name: 'caption', title: 'Footer Caption (Optional)', type: 'text', rows: 2 }),
            ...createTextColorFields('textColorVariant', 'customTextColor', 'Intro & Caption Color'),
            defineField({
              name: 'fullWidth',
              title: 'Full Width (Same Width as Hero)',
              type: 'boolean',
              initialValue: false,
            }),
            defineField({
              name: 'noShadow',
              title: 'Disable Drop Shadow',
              type: 'boolean',
              initialValue: false,
            }),
            defineField({
              name: 'relaxedSpacing',
              title: 'Relaxed Heading-to-Image Spacing',
              type: 'boolean',
              initialValue: false,
            }),
            defineField({
              name: 'layout',
              title: 'Grid Layout',
              type: 'string',
              options: {
                list: [
                  { title: 'Single Full-Width', value: 'single' },
                  { title: '2-Column Grid', value: 'grid-2' },
                  { title: '3-Column Mixed Wireframes', value: 'grid-3' },
                ],
                layout: 'radio',
              },
              initialValue: 'single',
            }),
            defineField({
              name: 'images',
              title: 'Images',
              type: 'array',
              of: [
                defineArrayMember({
                  type: 'object',
                  fields: [
                    defineField({ name: 'image', title: 'Image', type: 'image', options: { hotspot: true }, validation: (r) => r.required() }),
                    defineField({ name: 'caption', title: 'Image Caption (Optional)', type: 'string' }),
                    defineField({
                      name: 'verticalAlign',
                      title: 'Row Vertical Alignment (2-Column Grid)',
                      type: 'string',
                      options: {
                        list: [
                          { title: 'Top', value: 'top' },
                          { title: 'Center', value: 'center' },
                          { title: 'Bottom', value: 'bottom' },
                        ],
                        layout: 'radio',
                      },
                      initialValue: 'top',
                    }),
                  ],
                }),
              ],
              validation: (r) => r.required().min(1),
            }),
          ],
          preview: {
            select: { title: 'heading' },
            prepare: ({ title }) => ({ title: title || 'Visual Gallery', subtitle: 'Visual / Diagram Gallery' }),
          },
        }),
      ],
    }),
    defineField({
      name: 'closingNote',
      title: 'Closing Statement',
      type: 'text',
      rows: 2,
    }),
    ...createTextColorFields('closingNoteColorVariant', 'customClosingNoteColor', 'Closing Statement Color'),
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'subtitle',
      media: 'cardImage',
    },
  },
})
