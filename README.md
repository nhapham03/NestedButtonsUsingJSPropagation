# Event Propagation Assignment (React + Vite)

## 📌 Overview

This project demonstrates **event propagation (bubbling)** in React. It shows how a click event on a nested element can trigger its parent’s event handler—and how to prevent that using `event.stopPropagation()`.

---

## 🎯 Objective

- Understand how DOM events propagate (bubble) in React
- Use `event.stopPropagation()` to stop event bubbling
- Control which event handler runs in nested components

---

## 🛠️ Technologies Used

- React (Vite)
- JavaScript (JSX)

---

## 📁 Project Structure

```
src/
 ├── App.jsx
 ├── NestedButtons.jsx
 └── main.jsx
```

---

## ▶️ How to Run the Project

1. Clone the repository:

```
git clone https://github.com/nhapham03/NestedButtonsUsingJSPropagation.git
```

2. Navigate into the project:

```
cd event-propagation-assignment
```

3. Install dependencies:

```
npm install
```

4. Start the development server:

```
npm run dev
```

---

## ⚙️ How It Works

- The **outer container** has an `onClick` event
- The **inner button** also has its own `onClick`
- When clicking the inner button:
  - `event.stopPropagation()` prevents the outer handler from firing

---

## 🧪 Test Cases

### ✅ Normal Cases

1. Click outer container → shows "Outer container clicked"
2. Click inner button → shows "Inner button clicked"
3. Click outer again → still works

### ⚠️ Edge Cases

1. Click inner button multiple times → only inner event fires
2. Click quickly between inner and outer → no accidental bubbling
3. Click inside container but outside button → only outer fires

---

## 🎥 Demo

Include your YouTube video link here:

```
https://youtu.be/Aw3-IQ8VEiI
```

---

## 📦 GitHub Repository

Include your repository link here:

```
https://github.com/nhapham03/NestedButtonsUsingJSPropagation
```

---

## ✅ Conclusion

This project successfully demonstrates how event bubbling works in React and how to control it using `event.stopPropagation()` to isolate event behavior in nested components.
