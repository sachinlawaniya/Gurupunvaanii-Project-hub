// Sanity Schema Helper Functions
const defineType = <T extends Record<string, any>>(schema: T): T => schema;
const defineField = <T extends Record<string, any>>(field: T): T => field;

export default defineType({
  name: 'project',
  title: 'Real Estate Project',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Project Name',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Residential Plots', value: 'Residential Plots' },
          { title: 'Villas', value: 'Villas' },
          { title: 'Industrial Plots', value: 'Industrial Plots' },
          { title: 'Apartments', value: 'Apartments' },
        ],
      },
      validation: (Rule: any) => Rule.required(),
    }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      options: {
        list: [
          { title: 'Ongoing', value: 'ONGOING' },
          { title: 'Upcoming', value: 'UPCOMING' },
          { title: 'Completed', value: 'COMPLETED' },
        ],
      },
      validation: (Rule: any) => Rule.required(),
    }),
    defineField({
      name: 'location',
      title: 'Location',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    }),
    defineField({
      name: 'city',
      title: 'City (Filter Parameter)',
      type: 'string',
      description: 'Enter city name (e.g., Bengaluru, Mysuru, Kolar, Hosur, Hyderabad, etc.) for filtering.',
      placeholder: 'e.g., Bengaluru',
    }),
    defineField({
      name: 'area',
      title: 'Area / Locality (Filter Parameter)',
      type: 'string',
      description: 'Enter area or locality name (e.g., Anekal, Bidadi, Magadi Road, Sarjapur, Whitefield, etc.) for filtering.',
      placeholder: 'e.g., Anekal',
    }),
    defineField({
      name: 'propertyType',
      title: 'Property Type (Filter Parameter)',
      type: 'string',
      options: {
        list: [
          { title: 'Residential Plot', value: 'Residential Plot' },
          { title: 'Luxury Villa', value: 'Luxury Villa' },
          { title: 'Industrial Plot', value: 'Industrial Plot' },
          { title: 'Apartments', value: 'Apartments' },
        ],
      },
    }),
    defineField({
      name: 'tag',
      title: 'Tag (e.g., Residential Plot Development)',
      type: 'string',
    }),
    defineField({
      name: 'totalAcres',
      title: 'Total Acres',
      type: 'string',
    }),
    defineField({
      name: 'totalUnits',
      title: 'Total Units (e.g., 220 Plots)',
      type: 'string',
    }),
    defineField({
      name: 'inventoryUrl',
      title: 'Plot Availability URL (Inventory)',
      type: 'url',
    }),
    defineField({
      name: 'proximityUrl',
      title: 'Nearby Landmarks URL (Proximity)',
      type: 'url',
    }),
    defineField({
      name: 'videoUrl',
      title: '3D Walkthrough Video URL',
      type: 'url',
      description: 'e.g., YouTube embed URL',
    }),
    defineField({
      name: 'constructionVideoUrl',
      title: 'Construction Updates Video URL',
      type: 'url',
    }),
    defineField({
      name: 'constructionImages',
      title: 'Construction Updates Images',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Array of image URLs. If provided, renders as a Gallery Carousel instead of a Video.',
    }),
    defineField({
      name: 'testimonialUrl',
      title: 'Testimonial Video URL',
      type: 'url',
    }),
    defineField({
      name: 'experienceUrl',
      title: 'Experience URL',
      type: 'string',
    }),
    defineField({
      name: 'isFeatured',
      title: 'Is Featured?',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'logoUrl',
      title: 'Logo URL',
      type: 'string',
      description: 'You can paste an image URL directly here (like https://...) or a relative path.',
    }),
    defineField({
      name: 'description',
      title: 'Project Description',
      type: 'text',
      description: 'Detailed description for the project detail page.',
    }),
    defineField({
      name: 'priceStartingFrom',
      title: 'Price Starting From',
      type: 'string',
      description: 'e.g., ₹ 45 Lakhs',
    }),
    defineField({
      name: 'amenities',
      title: 'Amenities',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'List of amenities (e.g., Swimming Pool, Gym, Park)',
    }),
    defineField({
      name: 'galleryUrls',
      title: 'Gallery Image URLs',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Array of image URLs for the project gallery.',
    }),
    defineField({
      name: 'masterPlanUrl',
      title: 'Master Plan Image URL',
      type: 'string',
    }),
    defineField({
      name: 'brochureUrl',
      title: 'Brochure PDF URL',
      type: 'string',
    }),
  ],
})
