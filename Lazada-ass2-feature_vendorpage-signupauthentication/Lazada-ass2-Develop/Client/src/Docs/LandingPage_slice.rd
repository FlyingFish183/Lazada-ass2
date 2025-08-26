// ====================== Redux Slice Management ======================
//
// 1. Product & Filter Slice
// -----------------------------------------------------------------------------
// - One slice is created to manage both product data and filter state.
// - Any component using useSelector will re-render automatically when either
//   products or filters are updated.
// - A custom selector is created for filters to apply filter logic to products.
//   This keeps reducers simple (reducers only handle setState logic), while
//   filtering logic stays outside the slice to avoid complexity.
//
// -----------------------------------------------------------------------------
// 2. SignIn & SignUp Slices (Guest Access)
// -----------------------------------------------------------------------------
// - Separate slices are created for SignIn and SignUp states.
// - Purpose: Avoid prop drilling (since these modals/forms are not part of the
//   normal UI flow).
// - Behavior:
//     • These components are hidden by default.
//     • When the user triggers an event (e.g., clicking "Sign In" or "Sign Up"),
//       the slice updates its state → the corresponding form/modal is displayed.
// - This keeps authentication-related state isolated and easy to manage without
//   coupling it to product or filter logic.
//
// ===================================================================
// -----------------------------------------------------------------------------
// 3. GuessNotice (Guest Access)
// -----------------------------------------------------------------------------
// - Separate slices are created for GuessNotice
// - Purpose: Avoid prop drilling (since these modals/forms are not part of the
//   normal UI flow).
// - Behavior:
//     • These components are hidden by default.
//     • When the user triggers an event (e.g., clicking to view product detail ),
//       the slice updates its state → the corresponding form/modal is displayed.
// - This keeps authentication-related state isolated and easy to manage without
//   coupling it to product or filter logic.
//
// ===================================================================
