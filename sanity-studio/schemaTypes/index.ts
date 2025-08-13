// sanity-studio/schemaTypes/index.ts

import {articleType} from './article'
import {authorType} from './author'
import {settingsType} from './settings' // <-- Make sure this import is here

// Make sure settingsType is included in the array
export const schemaTypes = [articleType, authorType, settingsType]