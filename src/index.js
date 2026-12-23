import _ from "lodash";

const lastMember = (arr) => {
  const lastMem = _.last(arr);
  console.log(lastMem);
};

export default lastMember;

let a = 5;
a++;
