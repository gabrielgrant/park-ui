import { defineConfig, definePlugin } from '@pandacss/dev'
import { plugin, preset } from '@park-ui/preset'

// TEMPORARY (Panda fork claude/v2-qwik-jsx): ComponentProps<typeof styledX>
// resolves to `never` for qwik because Qwik's PropsOf cannot read props off
// Panda's StyledComponent call signature. Read them from the signature
// directly until the fork's generated types do this themselves.
const qwikStyledComponentProps = definePlugin({
  name: 'park-ui:qwik-styled-component-props',
  hooks: {
    'codegen:prepare': ({ artifacts }) =>
      artifacts.map((artifact) => ({
        ...artifact,
        files: artifact.files.map((file) =>
          file.path === 'types/jsx.d.ts' && file.code
            ? {
                ...file,
                code: file.code.replace(
                  ': PropsOf<T>',
                  ': T extends StyledComponent<any, any> ? Parameters<T>[0] : PropsOf<T>',
                ),
              }
            : file,
        ),
      })),
  },
})

export default defineConfig({
  presets: [preset],
  preflight: true,
  include: ['./src/**/*.{ts,tsx}', './dev/**/*.{ts,tsx}'],
  jsxFramework: 'qwik',
  plugins: [plugin, qwikStyledComponentProps],
  globalCss: {
    extend: {
      html: {
        colorPalette: 'neutral',
      },
    },
  },
  staticCss: {
    recipes: '*',
  },
})
