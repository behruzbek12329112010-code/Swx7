// let tasks = [
//   { id: 21, title: "kitob uqish", isCompleted: false },
//   { id: 2, title: "kitob uqish", isCompleted: false },
//   { id: 12, title: "kitob uqish", isCompleted: false },
// ];

// const take = (id) => {
//   const filterTasts = tasks.filter((item) => {
//     if (item.id !== id) {
//       return true;
//     }
//     return false;
//   });
//   tasks = filterTasts;
// };

// take(2);
// console.log(tasks);

// let tasksx = [
//   { id: 21, title: "kitob uqish", isCompleted: false },
//   { id: 2, title: "kitob uqish", isCompleted: false },
//   { id: 12, title: "kitob uqish", isCompleted: false },
// ];
// const make = (id) => {
//   const findtasks = tasksx.find((itemx) => {
//     if (itemx.id === id) {
//       return true;
//     }

//     return false;
//   });
//   console.log(findtasks);
// };

// let taxksx = [
//   { id: 21, title: "kitob uqish", isCompleted: false },
//   { id: 1, title: "kitob uqish", isCompleted: false },
//   { id: 12, title: "kitob uqish", isCompleted: true },
// ];

// const naruto = (id) => {
//   const copletetask = taxksx.map((item) => {
//     if (item.id === id) {
//       return { ...item, isCompleted: true };
//     }
//     return item;
//   });
//   console.log(copletetask);
// };
// naruto(1);

// let taxksx = [
//   { id: 21, title: "kitob uqish", isCompleted: false },
//   { id: 1, title: "kitob uqish", isCompleted: false },
//   { id: 12, title: "kitob uqish", isCompleted: true },
// ];

// const naruto = (id, title) => {
//   const copletetask = taxksx.map((item) => {
//     if (item.id === id) {
//       return { ...item, title: title };
//     }
//     return item;
//   });
//   console.log(copletetask);
// };
// naruto(1, "exxxe");

let taxksx = [
  { id: 21, title: "kitob uqish", isCompleted: false },
  { id: 1, title: "kitob uqish", isCompleted: false },
  { id: 12, title: "itob uqish", isCompleted: true },
];

const mobile = (didit) => {
  const editTaxkxsx = taxksx.filter((value) => {
    if (value.title.includes(didit)) {
      return true;
    }
  });

  console.log(editTaxkxsx);
};

mobile("kitob");
