# AI usage log
## Week 1
- Tool(s):
- What I asked for: How to add new vendor and menu cards
- What I kept, changed or rejected, and why: I kept the basic card and changing the style
- One thing the AI got wrong and how I fixed it: No space between card, so I identify which tags can create space between card

## Week 2
- Tool(s): Gemini
- What I asked for: Debugging component errors and fix the type issues
- What I kept, changed or rejected, and why: change the spelling in state variables
- One thing the AI got wrong and how I fixed it: None

## Week 3
- Tool(s): Gemini
- What I asked for: How to fix cart & checkout page layout
- What I kept, changed or rejected, and why: kept the layout for cart
- One thing the AI got wrong and how I fixed it: The form is not same with what I want, identify which line prob, and ask Ai to correct it

## Week 4
- Tool(s): Gemini
- What I asked for: setting react router, add menu, images and add some line for CSS
- What I kept, changed or rejected, and why: Some of css in the same file with code, I removed it and put in css files.
- One thing the AI got wrong and how I fixed it: Vendor card and menu display vertically. I update the Vendorcard page fix the layout by using grid and update style in css

## Week 5
- Tool(s): Gemini
- What I asked for: Debugging a blank home page screen, and updating the sort feature to save per user (`ce-sort-<uid>`)
- What I kept, changed or rejected, and why: I kept the Firebase auth context, protected route setup, and per-user sorting logic in `HomePage.jsx` and `useLocalStorage.js`. I rejected the new CSS classes suggested by the AI for `Header.jsx` and changed them back to match the course starter CSS
- One thing the AI got wrong and how I fixed it: The AI gave custom CSS class names (`site-header`) that broke the header styling, imported `Outlet` from `react-router-dom` causing a blank page. I fixed it by checking all pages to restore the original classes and updating the import to `react-router`

## Week 6

Tool(s): Microsoft Copilot

What I asked for: Help with Firestore CRUD, realtime listeners, and debugging errors

What I kept, changed or rejected, and why: I kept the Firestore services, realtime data fetching, and order management code.

One thing the AI got wrong and how I fixed it: The AI suggested code that caused errors in HomePage. I checked the data structure and found that menu data had moved to Firestore, so I updated the pages to use the correct hooks and data sources.

## Week 7

Tool(s): Microsoft Copilot

What I asked for: 
Help with role-based access control, Firestore rules, vendor dashboard, and debugging Firebase errors.

What I kept, changed or rejected, and why:  
I kept the vendor application, admin approval, vendor dashboard, and order status features because they matched the project requirements.

One thing the AI got wrong and how I fixed it:  
Some code caused errors. I checked the Firestore structure and updated the components, hooks, and routes to use the correct data.

## Week 8

Tool(s): Microsoft Copilot

What I asked for:
Help with Firestore rules troubleshooting, and debugging application errors.

What I kept, changed or rejected, and why:
I kept the React.memo optimisation for MenuItemCard, useCallback and useMemo in CartProvider, lazy loading for selected pages, unit tests for validation, MenuItemCard and ProtectedRoute, and Firebase Hosting deployment because they improved performance, maintainability and met the lab requirements.

One thing the AI got wrong and how I fixed it:
The AI initially suggested that the permission issue was related to vendor data. After debugging, I found that the issue was related to Firestore rules and deployment. I updated and redeployed the Firestore rules to resolve the problem.