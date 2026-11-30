import { component$, useSignal } from '@qwik.dev/core'
import { createSlotRecipeContext } from 'styled-system/jsx'
import { checkbox } from 'styled-system/recipes'

const { withProvider } = createSlotRecipeContext(checkbox)
const Root = withProvider('div', 'root')

const Counter = component$(() => {
  const n = useSignal(0)
  return (
    <button
      type="button"
      data-testid="count"
      onClick$={() => {
        n.value++
      }}
    >
      count {n.value}
    </button>
  )
})

export const PandaOnly = component$(() => {
  const large = useSignal(false)
  return (
    <>
      <button
        type="button"
        data-testid="toggle"
        onClick$={() => {
          large.value = !large.value
        }}
      >
        toggle
      </button>
      <Root size={large.value ? 'lg' : 'sm'} data-testid="root">
        <Counter />
      </Root>
    </>
  )
})
