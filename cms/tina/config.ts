import { defineConfig } from 'tinacms'

// Your tokens are in .tina/config.ts as well as the Tina Cloud dashboard
// NEVER commit this token to version control
const token = process.env.TINA_TOKEN

export default defineConfig({
  branch: 'master',
  // Documentation: https://tina.io/docs/tina-cloud/dashboard/#step-2-connect-your-site
  clientId: process.env.TINA_CLIENT_ID,
  token: token,
  build: {
    outputPath: '../admin-tina',
    publicFolder: 'static',
  },
  media: {
    tina: {
      mediaRoot: 'images',
      publicFolder: 'static',
    },
  },
  schema: {
    collections: [
      {
        name: 'post',
        label: 'Stories',
        path: 'content/stories',
        fields: [
          {
            type: 'string',
            name: 'title',
            label: 'Title',
            isTitle: true,
            required: true,
          },
          {
            type: 'string',
            name: 'permalink',
            label: 'URL Slug',
            required: true,
          },
          {
            type: 'datetime',
            name: 'date',
            label: 'Date',
          },
          {
            type: 'string',
            name: 'categories',
            label: 'Categories',
            list: true,
          },
          {
            type: 'rich-text',
            name: 'body',
            label: 'Body',
            isBody: true,
          },
        ],
      },
      {
        name: 'chapter',
        label: 'Fiction Chapters',
        path: 'content/fiction',
        fields: [
          {
            type: 'string',
            name: 'title',
            label: 'Title',
            isTitle: true,
            required: true,
          },
          {
            type: 'number',
            name: 'chapter_num',
            label: 'Chapter Number',
            required: true,
          },
          {
            type: 'string',
            name: 'novel',
            label: 'Novel',
            options: ['journey-to-west', 'fengshen-yanyi'],
          },
          {
            type: 'rich-text',
            name: 'body',
            label: 'Body',
            isBody: true,
          },
        ],
      },
    ],
  },
})

