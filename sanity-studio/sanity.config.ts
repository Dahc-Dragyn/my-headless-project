// sanity-studio/sanity.config.ts
import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure' // Import the structure tool
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'

// Define the structure for our singleton
const singletonActions = new Set(['publish', 'discardChanges', 'restore'])
const singletonTypes = new Set(['settings'])

export default defineConfig({
  name: 'default',
  title: 'My VS Code Project',

  projectId: '51w9re80',
  dataset: 'production',

  plugins: [
    // This is where we configure the desk tool
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            // Our singleton document
            S.listItem()
              .title('Site Settings')
              .id('settings')
              .child(S.document().schemaType('settings').documentId('settings')),

            // A divider
            S.divider(),

            // The rest of our document types
            ...S.documentTypeListItems().filter(
              (listItem) => !singletonTypes.has(listItem.getId()!)
            ),
          ]),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
    // Filter out singleton types from the global create menu
    templates: (templates) =>
      templates.filter(({schemaType}) => !singletonTypes.has(schemaType)),
  },

  document: {
    // Prevent editors from creating new singleton documents
    actions: (input, context) =>
      singletonTypes.has(context.schemaType)
        ? input.filter(({action}) => action && singletonActions.has(action))
        : input,
  },
})