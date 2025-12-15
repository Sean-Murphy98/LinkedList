import { LinkedList } from "./classes.js";

const list = new LinkedList();

list.prepend("cow");
list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");
list.prepend("chicken");

console.log(list.toString());
console.log(list.size);
console.log(list.head);
console.log(list.at(3));
console.log(list.toString());
console.log(list.pop());
console.log(list.toString());
console.log(list.contains("cat"));
console.log(list.contains("elephant"));
console.log(list.find("hamster"));
console.log(list.find("lion"));
