export function calculateFine(dueDate: Date, returnDate: Date, ratePerDay: number) {
    const millisecondsPerDay = 1000 * 60 * 60 * 24
    const difference = returnDate.getTime() - dueDate.getTime()
    const daysLate = Math.ceil(difference / millisecondsPerDay)

    if (daysLate <= 0) {return 0}

    return daysLate * ratePerDay
}