import { expect, it } from 'vitest'
import { render } from 'vitest-browser-qwik'
import { PandaOnly } from './recipe-context-remount.fixtures'

const byTestId = (id: string) => document.querySelector(`[data-testid="${id}"]`)

// KNOWN PANDA FORK BUG (gabrielgrant/panda claude/v2-qwik-jsx): changing ANY
// prop (variant or not, e.g. a data-* attribute or a combobox collection) on a
// createSlotRecipeContext withProvider root replaces the root element and
// re-mounts its whole subtree, so every descendant's state resets. No Ark code
// is involved here. It works on the Panda 1 qwikv2 fork. When the fork is
// fixed this test starts passing and it.fails reports it: drop the modifier.
it.fails('a variant change on the root keeps its subtree mounted', async () => {
  const screen = await render(<PandaOnly />)
  const rootBefore = byTestId('root')
  await screen.getByTestId('count').click()
  await expect.poll(() => byTestId('count')?.textContent).toBe('count 1')
  await screen.getByTestId('toggle').click()
  await expect.poll(() => byTestId('root')?.getAttribute('class') ?? '').toContain('size_lg')
  expect({
    count: byTestId('count')?.textContent,
    sameRoot: rootBefore === byTestId('root'),
  }).toEqual({
    count: 'count 1',
    sameRoot: true,
  })
})
