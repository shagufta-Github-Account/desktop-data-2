import { type SchemaTypeDefinition } from 'sanity'
import landingPage from './landingpage-section/landingPage'
import hero from './landingpage-section/hero'


export const schema: { types: SchemaTypeDefinition[] } = {
  types: [landingPage, hero],
}
