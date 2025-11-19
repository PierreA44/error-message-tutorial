const somethingDangerous = () => {
  if (Math.random() > 0.5) {
    throw new Error("Oh dear!");
  }
};

/*
try {
  somethingDangerous();
} catch (error) {
  if (error instanceof Error) {
    console.log(error.message);
  } else {
    trow error;
  }
}
*/

try {
  somethingDangerous();
} catch (error) {
  console.log((error as Error).message);
}
