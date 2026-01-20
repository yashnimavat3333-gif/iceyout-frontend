import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'product',
  title: 'Product',
  type: 'document',
  fields: [
    defineField({
      name: 'productName',
      title: 'Product Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'productName',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'mainCategory',
      title: 'Main Category',
      type: 'string',
      options: {
        list: [
          {title: 'Jewellery', value: 'jewellery'},
          {title: 'Watches', value: 'watches'},
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'subCategory',
      title: 'Sub Category',
      type: 'string',
      options: {
        list: [
          {title: 'Rings', value: 'rings'},
          {title: 'Bracelets', value: 'bracelets'},
          {title: 'Chains', value: 'chains'},
          {title: 'Luxury Watch', value: 'luxury watch'},
          {title: 'Plain Watch', value: 'plain watch'},
        ],
      },
    }),
    defineField({
      name: 'images',
      title: 'Images',
      type: 'array',
      of: [{type: 'image'}],
      validation: (Rule) => Rule.min(1),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
    }),
    defineField({
      name: 'price',
      title: 'Price',
      type: 'number',
      validation: (Rule) => Rule.required().min(0),
    }),
    defineField({
      name: 'compareAtPrice',
      title: 'Compare At Price',
      type: 'number',
    }),
    defineField({
      name: 'sku',
      title: 'SKU',
      type: 'string',
    }),
    defineField({
      name: 'stock',
      title: 'Stock',
      type: 'number',
      initialValue: 0,
    }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      options: {
        list: [
          {title: 'Active', value: 'active'},
          {title: 'Out of Stock', value: 'out_of_stock'},
        ],
      },
      initialValue: 'active',
    }),
    defineField({
      name: 'featured',
      title: 'Featured',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'sizeType',
      title: 'Size Type',
      type: 'string',
      options: {
        list: [
          {title: 'Ring', value: 'ring'},
          {title: 'Bracelet', value: 'bracelet'},
          {title: 'None', value: ''},
        ],
      },
    }),
    defineField({
      name: 'enableMaterials',
      title: 'Enable Materials',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'materials',
      title: 'Available Materials',
      type: 'array',
      of: [{type: 'string'}],
      options: {
        list: [
          {title: '925 Sterling Silver', value: '925 Sterling Silver'},
          {title: '10K Gold', value: '10K Gold'},
          {title: '14K Gold', value: '14K Gold'},
          {title: '18K Gold', value: '18K Gold'},
        ],
      },
      hidden: ({document}) => !document?.enableMaterials,
    }),
    defineField({
      name: 'priceSilver925',
      title: 'Price - 925 Sterling Silver',
      type: 'number',
      hidden: ({document}) => !document?.enableMaterials,
    }),
    defineField({
      name: 'price10k',
      title: 'Price - 10K Gold',
      type: 'number',
      hidden: ({document}) => !document?.enableMaterials,
    }),
    defineField({
      name: 'price14k',
      title: 'Price - 14K Gold',
      type: 'number',
      hidden: ({document}) => !document?.enableMaterials,
    }),
    defineField({
      name: 'price18k',
      title: 'Price - 18K Gold',
      type: 'number',
      hidden: ({document}) => !document?.enableMaterials,
    }),
    defineField({
      name: 'enableVariants',
      title: 'Enable Variants',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'watchVariants',
      title: 'Watch Variants',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'variantName',
              title: 'Variant Name',
              type: 'string',
              options: {
                list: [
                  {title: 'Normal', value: 'Normal'},
                  {title: 'Superclone', value: 'Superclone'},
                ],
              },
            },
            {
              name: 'price',
              title: 'Price',
              type: 'number',
            },
          ],
        },
      ],
      hidden: ({document}) => !document?.enableVariants,
    }),
    defineField({
      name: 'enablePersonalizedBox',
      title: 'Enable Personalized Box',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: 'productName',
      media: 'images.0',
    },
  },
})
