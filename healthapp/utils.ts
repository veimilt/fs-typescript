export const isNotNumber = (argument: unknown): boolean =>
  isNaN(Number(argument));

export const parseBmiArguments = (
  args: string[],
): { height: number; weight: number } => {
  if (args.length < 4) throw new Error("Not enough arguments");
  if (args.length > 4) throw new Error("Too many arguments");

  if (!isNotNumber(args[2]) && !isNotNumber(args[3])) {
    return {
      height: Number(args[2]),
      weight: Number(args[3]),
    };
  } else {
    throw new Error("Provided values were not numbers!");
  }
};

export const parseExerciseArguments = (
  args: string[],
): { target: number; dailyHours: number[] } => {
  const cliArgs = args.slice(2);

  if (cliArgs.length < 2) {
    throw new Error("Not enough arguments");
  }

  if (cliArgs.some((arg) => isNotNumber(arg))) {
    throw new Error("Provided values were not numbers!");
  }

  const numbers = cliArgs.map(Number);
  const target = numbers[0];
  const dailyHours = numbers.slice(1);

  return { target, dailyHours };
};
