let a = [
  "pap_ier44",
  "townieBOY",
  "panda321",
  "motor_bike5",
  "sandwichmaker833",
  "violinist91",
];
if (a.length == 0) {
  console.log("no one online");
} else if (a.length == 1) {
  console.log(`${a[0]} online`);
} else if (a.length == 2) {
  console.log(`${a[0]} and ${a[1]} online`);
} else if (a.length > 2) {
  console.log(`${a[0]}, ${a[1]} and ${a.length - 2} more online`);
}
