# This file provides documentation for the uni-load-state component.

## uni-load-state Component

The `uni-load-state` component is designed to manage and display loading states in your application. It can be used to indicate to users that data is being fetched or processed.

### Installation

To use the `uni-load-state` component, ensure that it is included in your project. You can import it in your Vue components as follows:

```javascript
import UniLoadState from '@/components/uni-load-state/uni-load-state.vue';
```

### Usage

You can use the `uni-load-state` component in your templates like this:

```html
<uni-load-state :loading="isLoading" :error="errorMessage" />
```

### Props

- `loading`: Boolean value that indicates whether the loading state should be displayed.
- `error`: String value that contains an error message to be displayed if an error occurs.

### Example

Here is an example of how to implement the `uni-load-state` component in a Vue page:

```html
<template>
  <div>
    <uni-load-state :loading="isLoading" :error="errorMessage" />
    <!-- Other content -->
  </div>
</template>

<script>
export default {
  data() {
    return {
      isLoading: true,
      errorMessage: ''
    };
  },
  mounted() {
    // Simulate a data fetch
    setTimeout(() => {
      this.isLoading = false;
      // Uncomment the next line to simulate an error
      // this.errorMessage = 'Failed to load data';
    }, 2000);
  }
};
</script>
```

### License

This component is licensed under the MIT License. See the LICENSE file for more details.

### Changelog

For updates and changes to the `uni-load-state` component, please refer to the changelog.