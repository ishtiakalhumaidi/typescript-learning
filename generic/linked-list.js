"use strict";
class ListNode {
    value;
    next;
    constructor(value) {
        this.value = value;
    }
}
class LinkedList {
    root;
    tail;
    length = 0;
    add(value) {
        const node = new ListNode(value);
        if (!this.root || !this.tail) {
            this.root = node;
            this.tail = node;
        }
        else {
            this.tail.next = node;
            this.tail = node;
            //   let current = this.root;
            //   while (current.next) {
            //     current = current.next;
        }
        //   current.next = node;
        this.length++;
    }
    getNumberOfElements() {
        return this.length;
    }
    print() {
        let current = this.root;
        while (current) {
            console.log(current.value);
            current = current.next;
        }
    }
}
const numberList = new LinkedList();
numberList.add(10);
numberList.add(1);
numberList.add(4);
numberList.add(-3);
console.log(numberList.getNumberOfElements(), "---->");
numberList.print();
const nameList = new LinkedList();
nameList.add("ishtiak");
nameList.add("nadira");
nameList.add("masiat");
nameList.add("nahian");
nameList.add("afif");
console.log(nameList.getNumberOfElements(), "---->");
nameList.print();
