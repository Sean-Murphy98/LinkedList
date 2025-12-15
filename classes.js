class Node {
  constructor(value = null, next = null) {
    this.value = value;
    this.next = next;
  }
}

export class LinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.size = 0;
  }
  append(value) {
    const newNode = new Node(value);
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      this.tail.next = newNode;
      this.tail = newNode;
    }
    this.size++;
  }
  prepend(value) {
    const newNode = new Node(value);
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      newNode.next = this.head;
      this.head = newNode;
    }
    this.size++;
  }
  toString() {
    if (this.size == 0) {
      return "Empty list!";
    }
    let curNode = this.head;
    let str = `( ${curNode.value} ) -> `;
    while (curNode.next) {
      curNode = curNode.next;
      str += `( ${curNode.value} ) -> `;
    }
    str += "( null )";
    return str;
  }
  size() {
    return this.size;
  }
  head() {
    return this.head;
  }
  tail() {
    return this.tail;
  }
  at(index) {
    if (index + 1 > this.size) {
      throw new Error("Index is outside the length of linked list");
    } else {
      let curNode = this.head;
      for (let i = 0; i < index; i++) {
        curNode = curNode.next;
      }
      return curNode;
    }
  }
  pop() {
    if (this.size === 0) {
      return;
    } else if (this.size === 1) {
      let savedNode = this.head;
      this.head = null;
      this.tail = null;
      return savedNode;
    } else {
      let curNode = this.head;
      while (curNode.next !== this.tail) {
        curNode = curNode.next;
      }
      let savedNode = this.tail;
      curNode.next = null;
      this.tail = curNode;
      return savedNode;
    }
  }
  contains(value) {
    if (this.size === 0) {
      return false;
    } else {
      let curNode = this.head;
      while (curNode) {
        if (curNode.value === value) {
          return true;
        }
        curNode = curNode.next;
      }
      return false;
    }
  }
  find(value) {
    let index = 0;
    if (this.size === 0) {
      return null;
    } else {
      let curNode = this.head;
      while (curNode) {
        if (curNode.value === value) {
          return index;
        }
        curNode = curNode.next;
        index++;
      }
      return null;
    }
  }
}
