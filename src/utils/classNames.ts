export const combineClasses = (...classes: (string | false | null | undefined)[]) => classes.filter(Boolean).join(' ')
