### 6. Answer the following questions clearly:

1. What is the difference between **getElementById, getElementsByClassName, and querySelector / querySelectorAll**?
   Ans. getElementById selects one specific element with that id then getElementsByClassName selects all elements with the same class and querySelectorAll can select elements using any CSS style selector.
2. How do you **create and insert a new element into the DOM**?
   Ans.create a new element with document.createElement() and set its content or attributes then insert it into the DOM using methods like appendChild(), prepend() etc.
3. What is **Event Bubbling** and how does it work?
   Ans. When an event happens on a child element, it bubbles up to its parent elements then the grandparent and so on up to the document. If I click a button inside a div, the click event first triggers on the button then the div then its parent then all the way up.
4. What is **Event Delegation** in JavaScript? Why is it useful?
   Ans. Event Delegation is when we attach a single event listener to a parent element to handle events from its children using event.target. It is useful because it reduces multiple listeners works for dynamic elements and improves performance.
5. What is the difference between **preventDefault() and stopPropagation()** methods?
   Ans. preventDefault() stops the browser’s default action like form submission or link navigation.
   stopPropagation() stops the event from bubbling up to parent elements.
