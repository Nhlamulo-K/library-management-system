import { calculateFine } from "./fine-calculator.js";

describe('calculateFine', () => {
    const dueDate = new Date('2026-11-10T10:00:00')

    it('should return 0 when a book is returned on time', () => {
        const returnDate = new Date('2026-11-10T10:00:00')

        expect(calculateFine(dueDate, returnDate, 5)).toBe(0)
    })

    it('should calculate the fine when a book is returned late', () => {
        const returnDate = new Date('2026-11-13T10:00:00')

        expect(calculateFine(dueDate, returnDate, 5)).toBe(15) 
    })

    it('should return 0 when a book is returned before the due date', () => {
        const returnDate = new Date('2026-11-08T10:00:00')

        expect(calculateFine(dueDate, returnDate, 5)).toBe(0)
    })
})