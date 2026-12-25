# Sanitizer

Load it in a page:

```html
<script src="dist/clean.min.js"></script>
```

```js
clean('<img src=x onerror=alert(1)//>'); // becomes <img src="x">
```
