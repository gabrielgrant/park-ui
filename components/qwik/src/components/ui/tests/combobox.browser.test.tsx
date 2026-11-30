import { page, userEvent } from '@vitest/browser/context'
import { expect, it } from 'vitest'
import { render } from 'vitest-browser-qwik'
import { FilterableCombobox } from './combobox.fixtures'

// KNOWN PANDA FORK BUG: the fixture passes a new collection to Root on every
// keystroke, and on the Panda 2 fork any prop change re-mounts a withProvider
// root's subtree (see recipe-context-remount.browser.test.tsx), so the content
// re-mounts under the pointer and the item is never stable enough to click.
// Filtering itself works (the polls below pass). Drop it.fails when fixed.
it.fails('filters while typing and picks an item', async () => {
  const screen = await render(<FilterableCombobox />)
  const root = screen.container as HTMLElement

  await screen.getByTestId('input').click()
  await userEvent.keyboard('sol')

  await expect.poll(() => root.querySelector('[data-testid="item-solid"]')).toBeTruthy()
  await expect.poll(() => root.querySelector('[data-testid="item-react"]')).toBeFalsy()

  await page.getByTestId('item-solid').click()

  await expect.element(page.getByTestId('input')).toHaveValue('Solid')
  await expect
    .poll(() => root.querySelector('[data-testid="content"]')?.getAttribute('data-state'))
    .toBe('closed')
})

it('shows the empty state when nothing matches', async () => {
  const screen = await render(<FilterableCombobox />)
  const root = screen.container as HTMLElement
  const empty = () => root.querySelector('[data-testid="empty"]')

  await screen.getByTestId('input').click()
  await userEvent.keyboard('zzz')

  await expect.poll(() => empty()?.hasAttribute('hidden')).toBe(false)
  expect(empty()?.getAttribute('class')).toContain('combobox__empty')
})
