import { describe, expect, it } from 'vitest'
import { canvasInk, onCanvasTokens, oklchHex } from './canvasInk'

describe('canvasInk', () => {
  it('uses light text on a dark background and dark text on a light one', () => {
    expect(canvasInk(['#425267']).ink).toBe('light')
    expect(canvasInk(['#fde8d7']).ink).toBe('dark')
  })
  it('flags a gradient that runs from light to dark', () => {
    expect(canvasInk(['#e8eefc', '#fbe9f3']).worst).toBeGreaterThan(4.5)
    expect(canvasInk(['#ffffff', '#1e293b']).worst).toBeLessThan(4.5)
  })
  it('raises text roles until they read on a mid-tone background', () => {
    const green = onCanvasTokens(['#5b9a48'])
    expect(green.ink).toBe('dark')
    expect(green.alphas.muted).toBeGreaterThan(0.6) // the design alpha alone fails on this green
    expect(green.alphas.label).toBeGreaterThanOrEqual(green.alphas.muted)
  })
  it('keeps the design alphas where they already read', () => {
    expect(onCanvasTokens(['#fafafa']).alphas.muted).toBe(0.6)
  })
})

describe('brand top bar (deep primary step)', () => {
  it.each([25, 50, 85, 150, 260, 280, 310])('hue %i takes white ink and keeps every text role at its design alpha', (h) => {
    const { ink, alphas } = onCanvasTokens([oklchHex(0.35, 0.14, h)])
    expect(ink).toBe('light')
    expect(alphas.label).toBe(0.7)
    expect(alphas.muted).toBeLessThanOrEqual(0.7)
  })
})

describe('brand gradient (deep primary into a neighbour hue)', () => {
  it.each([25, 50, 85, 150, 260, 280, 310])('hue %i reads with white ink on both stops', (h) => {
    const stops = [oklchHex(0.4, 0.15, h), oklchHex(0.27, 0.12, h + 35)]
    expect(canvasInk(stops)).toMatchObject({ ink: 'light' })
    expect(canvasInk(stops).worst).toBeGreaterThan(7)
  })
})
