// ! implement linked-list

function Node(data) {
  this.data = data;
  this.next = null;
}

let head = null;

function insertNodeAtBegining(head, data) {
  let newNode = new Node(data);

  if (head === null) {
    return newNode;
  }

  newNode.next = head;

  return newNode;
}

function insertNodeAtEnd(head, data) {
  let tailNode = new Node(data);

  let current = head;

  if (current === null) {
    return tailNode;
  }

  while (current.next !== null) {
    current = current.next;
  }

  current.next = tailNode;

  return head;
}

function insertNodeAtAnyPos(head, data, targetIndex) {
  let node = new Node(data);

  if (head === null) {
    return node;
  }

  let current = head;

  let index = 0;

  while (current !== null && index < targetIndex - 1) {
    current = current.next;
    index++;
  }

  let temp = current.next;
  current.next = node;
  node.next = temp;

  return head;
}

function deleteNodeAtFirst(head) {
  if (head === null) {
    return null;
  }

  if (head.next === null) {
    return null;
  }

  return head.next;
}

function deleteNodeAtEnd(head) {
  let current = head;

  if (head === null) {
    return null;
  }

  if (head.next === null) {
    return null;
  }

  while (current.next.next !== null) {
    current = current.next;
  }

  current.next = null;

  return head;
}

function deleteNodeAtAnyPos(head, targetIndex) {
  if (head === null) {
    return null;
  }

  if (targetIndex < 0) {
    return null;
  }

  let current = head;
  let idx = 0;
  while (current !== null && idx < targetIndex - 1) {
    current = current.next;
    idx++;
  }

  current.next = current.next.next;

  return head;
}

function traverseLinkedList(head) {
  let current = head;

  while (current !== null) {
    console.log(current.data);
    current = current.next;
  }
}

head = insertNodeAtBegining(head, 20);
head = insertNodeAtBegining(head, 10);
head = insertNodeAtEnd(head, 30);
head = insertNodeAtEnd(head, 40);
head = insertNodeAtEnd(head, 50);
head = insertNodeAtEnd(head, 60);
// head = insertNodeAtAnyPos(head, 40, 2);
// head = deleteNodeAtFirst(head);
// head = deleteNodeAtEnd(head);
// head = deleteNodeAtAnyPos(head, 1);
traverseLinkedList(head);

// search in linked-list

function searchInLinkedList(head, targetNode) {
  let current = head;

  let idx = 0;
  while (current !== null) {
    if (current.data === targetNode) {
      return idx;
    }
    current = current.next;
    idx++;
  }
}

// console.log(searchInLinkedList(head,20))

// reverse a linedlist

// function reverseALinkedList(head) {
//   let current = head;
//   let stack = [];

//   while (current !== null) {
//     stack.push(current.data);
//     current = current.next;
//   }

//   let length = stack.length;

//   current = head;

//   while(current !== null){
//     current.data = stack.pop()
//     current = current.next
//   }

//   return head
// }

// let ans = reverseALinkedList(head);
// traverseLinkedList(ans)

function reverseLinkedList(head) {
  let current = head;
  let prev = null;

  while (current !== null) {
    let next = current.next;
    current.next = prev;
    prev = current;
    current = next;
  }

  return prev;
}

// let ans = reverseLinkedList(head)
// traverseLinkedList(ans)

// Find the middle of linked list

function findMiddleOfLinkedList(head) {
  let fast = head;
  let slow = head;

  while (fast !== null && fast.next !== null && fast.next.next !== null) {
    fast = fast.next.next;
    slow = slow.next;
  }

  if (fast.next !== null) {
    return slow.next;
  }

  return slow;
}

// let ans = findMiddleOfLinkedList(head)
// traverseLinkedList(ans)

function detectALoop(head) {
  let fast = head;
  let slow = head;

  while (fast !== null && fast.next !== null) {
    fast = fast.next.next;
    slow = slow.next;

    if (fast === slow) {
      return true;
    }
  }

  return false;
}

// console.log(detectALoop(head))

function palindrome(head) {
  let current = head;
  let str = "";

  while (current !== null) {
    str += current.data;
    current = current.next;
  }

  let copyStr = str;
  let revStr = str.split("").reverse().join("");

  return copyStr === revStr ? true : false;
}

console.log(palindrome(head));
