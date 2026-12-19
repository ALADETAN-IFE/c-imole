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
            defineField({ name: 'listLead', title: 'List Lead-in Line (Optional)', type: 'string' }),
            ...createTextColorFields('textColorVariant', 'customTextColor', 'Body Text Color'),
            defineField({
              name: 'items',
              title: 'Bullet Items',
              type: 'array',
              of: [{ type: 'string' }],
              validation: (r) => r.required().min(1),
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
            defineField({ name: 'body', title: 'Body', type: 'text', rows: 3, validation: (r) => r.required() }),
            defineField({ name: 'image', title: 'Image', type: 'image', options: { hotspot: true } }),
          ],
          preview: {
            select: { title: 'heading' },
            prepare: ({ title }) => ({ title: title || 'Our Initiative', subtitle: 'Initiative Banner' }),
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
