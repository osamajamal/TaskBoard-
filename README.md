# TaskBoard - React Native Task Manager

Features

- **Authentication** - Mock JWT-based login system
- **Task Management** - Full CRUD operations (Create, Read, Update, Delete)
- **Filtering** - Filter tasks by status (All, Pending, Completed)
- **Pagination** - Efficient data loading with pagination support
- **Pull-to-Refresh** - Refresh task list with pull gesture
- **Theme Toggle** - Light and Dark mode with persistence
- **Responsive Design** - Works seamlessly on all device sizes
- **Error Handling** - Comprehensive error states with retry functionality
- **Loading States** - Visual feedback for all async operations
- **Form Validation** - Client-side validation for all inputs

---

## Architecture: MVVM (Model-View-ViewModel)

This project follows the **MVVM architectural pattern** for clean separation of concerns:

Tech Stack

| **Language** | TypeScript 5.3 |
| **State Management** | Redux Toolkit 2.0 |
| **Navigation** | React Navigation 6.1 |
| **HTTP Client** | Axios 1.6 |
| **Local Storage** | AsyncStorage 1.21 |
| **Styling** | StyleSheet + react-native-size-matters |
| **Testing** | Jest + React Native Testing Library |

### Run the Application

**iOS:**

```bash
npm run ios
```

**Android:**

```bash
npm run android
```

## Reusable Components

### Form Components\*\*

- `Button` - Configurable button with loading states
- `Input` - Text input with label and error handling
- `TextArea` - Multi-line text input
- `Checkbox` - Checkbox with label

### UI Components

- `Header` - Screen header with back button and actions
- `IconButton` - Icon-based button
- `FloatingActionButton` - FAB for primary actions
- `FilterBar` - Filter toggle buttons
- `TaskCard` - Task list item card
- `LoadingState` - Loading spinner
- `EmptyState` - Empty list message
- `ErrorState` - Error message with retry

### Test Coverage

- Redux slice reducers
  - Async thunks
- Utility functions
- Component rendering

---

## Theming

The app supports **Light and Dark modes**:

- User can toggle theme via icon button
- Theme preference persisted in AsyncStorage
- Smooth transitions between themes
- Colors configured in `src/theme/colors.ts`

---

## Responsive Design

- Uses `react-native-size-matters` for responsive scaling
- `scale()` - Horizontal scaling
- `verticalScale()` - Vertical scaling
- `moderateScale()` - Balanced scaling for fonts
- Works on all device sizes (iPhone SE to iPad Pro)

---

**Creating a Task:**

```
1. User fills form (View)
2. User clicks "Create Task" button
3. View dispatches createTask action
4. ViewModel (tasksSlice) processes action
5. API call made via tasksApi
6. Response updates Redux state
7. View re-renders with new data
```

---

Performance Optimizations

- `React.memo` for expensive components
- `useCallback` for event handlers
- `useMemo` for computed values
- FlatList for efficient list rendering
- Pagination for large datasets
- Optimistic UI updates

---

- Login Screen
- Tasks List (Light & Dark mode)
- Task Detail
- Add/Edit Task
- Empty State
- Error State

---

This project demonstrates:

**Clean Architecture** - MVVM pattern with clear separation of concerns  
 **Component-Based Design** - Small, reusable, testable components  
 **State Management** - Redux Toolkit for predictable state  
 **Type Safety** - Full TypeScript implementation  
 **API Integration** - Axios with interceptors and error handling  
 **Responsive UI** - Works on all device sizes  
**Best Practices** - ESLint, Prettier, Git hooks  
 **Production Ready** - Error handling, loading states, validation

---
