import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'o1t4uh1y',
    dataset: 'production'
  },
  deployment: {
    appId: 'bzfmx4ak2r3oa3xp2vgu89jn',
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/studio/latest-version-of-sanity#k47faf43faf56
     */
    autoUpdates: true,
  },
})
