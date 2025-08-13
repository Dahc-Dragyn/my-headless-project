import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: '60zhg3oz',
    dataset: 'production'
  },
  /**
   * Enable auto-updates for studios.
   * Learn more at https://www.sanity.io/docs/cli#auto-updates
   */
  autoUpdates: true,
})
