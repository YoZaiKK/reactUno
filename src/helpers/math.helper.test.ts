import { describe, expect, test } from 'vitest'
import { add, multiply, subtract } from './math.helper'

describe('Math Helper', () => {
  describe('Sum', () => {
    test('should add two positive numbers', () => {
      const a = 1
      const b = 0
      const result = add(a, b)
      expect(result).toBe(a + b)
    })
    test('should add a positive number and zero', () => {
      const a = 1
      const b = 0
      const result = add(a, b)
      expect(result).toBe(a)
    })
  })
  describe('Multiply', () => {
    test('should multiply two positive numbers', () => {
      const result = multiply(2, 3)
      expect(result).toBe(6)
    })
    test('should multiply a number by zero', () => {
      const result = multiply(2, 0)
      expect(result).toBe(0)
    })
  })
  describe('Subtract', () => {
    test('should subtract two negative numbers', () => {
      const result = subtract(-2, -3)
      expect(result).toBe(1)
    })
    test('should subtract two positive numbers', () => {
      const result = subtract(2, 3)
      expect(result).toBe(-1)
    })

  })
})