import { TestExecutionContext } from '@algorandfoundation/algorand-typescript-testing'
import { describe, expect, it } from 'vitest'
import { Notekeeper } from './contract.algo'

describe('Notekeeper contract', () => {
  const ctx = new TestExecutionContext()
  it('Logs the returned value when sayHello is called', () => {
    const contract = ctx.contract.create(Notekeeper)

    const result = contract.hello('Sally')

    expect(result).toBe('Hello, Sally')
  })
})
