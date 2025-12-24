import { defineField, defineType } from "sanity";

export const festInfoType = defineType({
  name: 'festInfo',
  title: 'Fest Info',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      type: 'string',
      title: 'Fest Name',
    }),
    defineField({
      name: 'about',
      type: 'text',
      title: 'About Fest',
    }),
    defineField({
      name: 'tagline',
      type: 'string',
      title: 'Tagline',
    }),
    defineField({
      name: 'logo',
      type: 'image',
      title: 'Logo',
    }),
    defineField({
      name: 'heroimg',
      type: 'image',
      title: 'Hero Image',
    }),
    defineField({
      name: 'razorpaytechnical',
      type: 'string',
      title: 'Razorpay Technical Link',
    }),
    defineField({
      name: 'razorpaycultural',
      type: 'string',
      title: 'Razorpay Cultural Link',
    }),
    defineField({
      name: 'razorpaysports',
      type: 'string',
      title: 'Razorpay Sports Link',
    }),
    defineField({
      name: 'razorpaymedia',
      type: 'string',
      title: 'Razorpay Media Link',
    }),
    defineField({
      name: 'insta1',
      type: 'url',
      title: 'Instagram Link 1',
    }),
    defineField({
      name: 'insta2',
      type: 'url',
      title: 'Instagram Link 2',
    }),
  ],
});

export const starType = defineType({
  name: 'star',
  title: 'Star',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      type: 'string',
      title: 'Star Name',
    }),
    defineField({
      name: 'image',
      type: 'image',
      title: 'Star Image',
    }),
  ],
});

export const sponsorType = defineType({
  name: 'sponsor',
  title: 'Sponsor',
  type: 'document',
  fields: [
    defineField({
      name: 'sponsors',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'name',
              type: 'string',
              title: 'Sponsor Name',
            }),
            defineField({
              name: 'image',
              type: 'image',
              title: 'Sponsor Image',
            }),
          ],
        },
      ],
      title: 'sponsor Name',
    }),
  ],
});


export const staffType = defineType({
  name: 'staff',
  title: 'Staff',
  type: 'document',
  fields: [
    defineField({
      name: 'secretaries',
      title: 'Secretaries',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'name', type: 'string', title: 'Name', validation: Rule => Rule.required() },
          { name: 'position', type: 'string', title: 'Position', validation: Rule => Rule.required() },
          { name: 'vertical', type: 'string', title: 'Vertical', options: {
            list: [
              { title: 'Technical', value: 'technical' },
              { title: 'Cultural', value: 'cultural' },
              { title: 'Sports', value: 'sports' },
              { title: 'Media', value: 'media' },
              { title: 'Hospitality', value: 'hospitality' },
              { title: 'Logistics', value: 'logistics' },
              { title: 'Promotion', value: 'promotion' },
          { title: 'Sponsorship', value: 'sponsorship' },
              { title: 'Admin', value: 'admin' }
            ]
          }, validation: Rule => Rule.required() },
          { name: 'imageUrl', type: 'image', title: 'Image URL', options: { hotspot: true }, validation: Rule => Rule.required() }
        ]
      }]
    }),
    defineField({
      name: 'coreTeam',
      title: 'Core Team',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'name', type: 'string', title: 'Name', validation: Rule => Rule.required() },
          { name: 'position', type: 'string', title: 'Position', validation: Rule => Rule.required() },
          { name: 'vertical', type: 'string', title: 'Vertical', options: {
            list: [
              { title: 'Technical', value: 'technical' },
              { title: 'Cultural', value: 'cultural' },
              { title: 'Sports', value: 'sports' },
              { title: 'Media', value: 'media' },
              { title: 'Hospitality', value: 'hospitality' },
              { title: 'Promotion', value: 'promotion' },
          { title: 'Sponsorship', value: 'sponsorship' },
              { title: 'Logistics', value: 'logistics' },
              { title: 'Admin', value: 'admin' }
            ]
          }, validation: Rule => Rule.required() },
          { name: 'imageUrl', type: 'image', title: 'Image URL', options: { hotspot: true }, validation: Rule => Rule.required() }
        ]
      }]
    })
  ]
});
export const verticalType = defineType({
  name: 'vertical',
  title: 'Vertical',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      type: 'string',
      title: 'Vertical Name',
    }),
    defineField({
      name: 'razorpaylink',
      type: 'string',
      title: 'Razorpay Link',
    }),
    defineField({
      name: 'image',
      type: 'image',
      title: 'Vertical Image',
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      title: 'Slug',
      options: {
        source: 'name',
        maxLength: 96,
      },
    }),
    defineField({
      name: 'events',
      type: 'array',
      title: 'Events',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'name',
              type: 'string',
              title: 'Event Name',
            }),
            defineField({
                name: 'rulemarkdown',
                type: 'code',
                title: 'Event Rules Markdown',
                options: {
                  language: 'markdown',
                },
            }),
            defineField({
              name: 'image',
              type: 'image',
              title: 'Event Image',
            }),
          ],
        },
      ],
    }),
  ],
});
